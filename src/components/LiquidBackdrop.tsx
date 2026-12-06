import { useEffect, useRef } from 'react'
import { media } from '../data/portfolio'
import { createLiquidRenderer, type Lens } from '../graphics/liquidRenderer'

const selector = '[data-widget], [data-glass-lens], [data-menu-lens]'

/** One viewport-sized wallpaper supplies every visible glass surface on every route. */
export function LiquidBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const surface = hostRef.current
    if (!surface) return
    const root = document.documentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const contrast = matchMedia('(forced-colors: active)')
    const tracked = new Set<HTMLElement>()
    const visible = new Set<HTMLElement>()
    const images = new Map<boolean, HTMLImageElement>()
    let renderer: ReturnType<typeof createLiquidRenderer> = null
    let frame = 0,
      last = 0,
      elapsed = 0,
      disposed = false,
      dirty = true
    let pointerX = 0,
      pointerY = 0,
      driftX = 0,
      driftY = 0
    let scrollPhase = 0
    let fallback = false

    function schedule() {
      if (!disposed && !document.hidden && !contrast.matches && !frame)
        frame = requestAnimationFrame(render)
    }
    function invalidate() {
      dirty = true
      schedule()
    }
    function loadPicture() {
      const light = root.dataset.theme === 'light'
      if (images.has(light)) return
      const img = new Image()
      img.decoding = 'async'
      images.set(light, img)
      img.onload = invalidate
      img.src = media(light ? 'folds-light.webp' : 'folds-dark.webp')
    }
    function measure(width: number, height: number) {
      const lenses: Lens[] = [],
        front: Lens[] = []
      for (const el of visible) {
        const box = el.getBoundingClientRect()
        if (
          !box.width ||
          !box.height ||
          box.bottom <= 0 ||
          box.right <= 0 ||
          box.left >= width ||
          box.top >= height
        )
          continue
        const { left: x, top: y, width: w, height: h } = box
        const radius = Math.min(
          parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
          w / 2,
          h / 2,
        )
        const topLayer = el.matches('dialog, .nav-shell, [data-menu-lens]')
        const list = topLayer ? front : lenses
        list.push({ x, y, width: w, height: h, radius })
      }
      return lenses.concat(front)
    }
    const intersections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting && tracked.has(el)) visible.add(el)
          else visible.delete(el)
        }
        invalidate()
      },
      { rootMargin: '48px' },
    )
    const resize = new ResizeObserver(invalidate)
    function sync() {
      const current = new Set(document.querySelectorAll<HTMLElement>(selector))
      for (const el of tracked)
        if (!current.has(el)) {
          intersections.unobserve(el)
          resize.unobserve(el)
          tracked.delete(el)
          visible.delete(el)
        }
      for (const el of current)
        if (!tracked.has(el)) {
          tracked.add(el)
          intersections.observe(el)
          resize.observe(el)
        }
      invalidate()
    }
    // React can insert dialogs, search results and menu panels after the first render.
    const tree = new MutationObserver((records) => {
      if (
        records.some(
          (r) =>
            r.type === 'attributes' ||
            [...r.addedNodes, ...r.removedNodes].some(
              (n) =>
                n instanceof Element &&
                (n.matches(selector) || n.querySelector(selector)),
            ),
        )
      )
        sync()
    })
    tree.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-menu-lens', 'open'],
    })
    const settings = new MutationObserver(() => {
      loadPicture()
      last = 0
      invalidate()
    })
    settings.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-paused'],
    })
    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
    }
    function onVisibility() {
      if (document.hidden || contrast.matches) stop()
      else invalidate()
    }
    function contextLost(event: Event) {
      event.preventDefault()
      renderer?.dispose()
      renderer = null
      fallback = true
      invalidate()
    }
    function render(now: number) {
      frame = 0
      if (!surface || disposed || document.hidden || contrast.matches) return
      const motion = root.dataset.paused !== 'true' && !reduced.matches
      const delta = last ? now - last : 0
      const minInterval = surface.dataset.renderer === '2d' ? 48 : 32
      if (motion && !dirty && delta > 0 && delta < minInterval) {
        schedule()
        return
      }
      const light = root.dataset.theme === 'light'
      const art = images.get(light)
      if (!art?.complete || !art.naturalWidth) return
      if (!renderer) {
        renderer = createLiquidRenderer(surface, fallback)
        if (!renderer) return
        renderer.canvas.addEventListener('webglcontextlost', contextLost)
      }
      const width = surface.clientWidth,
        height = surface.clientHeight
      if (!width || !height) return
      if (motion) {
        elapsed += Math.min(delta, 60) / 1000
        driftX += (pointerX - driftX) * 0.09
        driftY += (pointerY - driftY) * 0.09
        scrollPhase += (scrollY / height - scrollPhase) * 0.12
      }
      const ratio = Math.min(
        devicePixelRatio || 1,
        1.4,
        Math.sqrt(1100000 / (width * height)),
      )
      const panX =
        0.9 * Math.sin(elapsed * 0.38 + scrollPhase * 0.83 - 0.63) +
        driftX * 0.09
      const panY =
        0.83 * Math.sin(elapsed * 0.31 + scrollPhase * 0.54 + 0.45) +
        driftY * 0.07
      renderer.draw({
        width,
        height,
        ratio,
        art,
        lenses: measure(width, height),
        light,
        panX,
        panY,
      })
      if (!surface.dataset.ready) surface.dataset.ready = 'true'
      dirty = false
      last = motion ? now : 0
      if (motion) schedule()
    }
    function move(e: PointerEvent) {
      if (reduced.matches || root.dataset.paused === 'true') return
      pointerX = (e.clientX / innerWidth) * 2 - 1
      pointerY = (e.clientY / innerHeight) * 2 - 1
    }
    function leave() {
      pointerX = pointerY = 0
    }
    loadPicture()
    resize.observe(surface)
    resize.observe(document.body)
    sync()
    window.addEventListener('scroll', invalidate, { passive: true })
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('animationend', invalidate)
    document.addEventListener('transitionend', invalidate)
    document.addEventListener('visibilitychange', onVisibility)
    contrast.addEventListener('change', onVisibility)
    reduced.addEventListener('change', invalidate)
    return () => {
      disposed = true
      stop()
      tree.disconnect()
      intersections.disconnect()
      resize.disconnect()
      settings.disconnect()
      images.forEach((img) => (img.onload = null))
      renderer?.canvas.removeEventListener('webglcontextlost', contextLost)
      renderer?.dispose()
      window.removeEventListener('scroll', invalidate)
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('animationend', invalidate)
      document.removeEventListener('transitionend', invalidate)
      document.removeEventListener('visibilitychange', onVisibility)
      contrast.removeEventListener('change', onVisibility)
      reduced.removeEventListener('change', invalidate)
    }
  }, [])
  return <div className="liquid-scene" ref={hostRef} aria-hidden="true" />
}
