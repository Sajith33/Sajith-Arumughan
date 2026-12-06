import { useEffect, useRef } from 'react'
import { media } from '../data/portfolio'
import { createLiquidRenderer, type Lens } from '../graphics/liquidRenderer'

/** Keep the refracting shapes aligned to the actual accessible HTML controls. */
export function LiquidBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = hostRef.current
    const hero = host?.closest<HTMLElement>('.hero')
    if (!host || !hero) return
    const surface = host,
      section = hero
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const controls = [
      ...section.querySelectorAll<HTMLElement>('[data-glass-lens]'),
    ]
    const navigation = document.querySelector<HTMLElement>('.nav-shell')
    if (navigation) controls.push(navigation)
    let renderer: ReturnType<typeof createLiquidRenderer> = null
    let geometryDirty = true,
      visible = false,
      disposed = false
    let width = 1,
      height = 1,
      top = 0,
      left = 0,
      frameId = 0,
      lastTime = 0,
      elapsed = 0
    let pointerX = 0,
      pointerY = 0,
      driftX = 0,
      driftY = 0
    let lenses: Lens[] = []
    const pictures = new Map<boolean, HTMLImageElement>()

    function loadPicture() {
      const light = document.documentElement.dataset.theme === 'light'
      if (pictures.has(light)) return
      const image = new Image()
      image.decoding = 'async'
      pictures.set(light, image)
      image.onload = schedule
      image.src = media(light ? 'folds-light.webp' : 'folds-dark.webp')
    }
    function measure() {
      const box = surface.getBoundingClientRect()
      width = box.width
      height = box.height
      top = box.top
      left = box.left
      lenses = controls.flatMap((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom <= top || r.top >= top + height || r.width === 0) return []
        return [
          {
            x: r.left - left,
            y: r.top - top,
            width: r.width,
            height: r.height,
            radius: Math.min(
              parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
              r.width / 2,
              r.height / 2,
            ),
          },
        ]
      })
      geometryDirty = false
    }
    function schedule() {
      if (!disposed && visible && !document.hidden && !frameId)
        frameId = requestAnimationFrame(render)
    }
    function invalidate() {
      geometryDirty = true
      schedule()
    }
    function stop() {
      cancelAnimationFrame(frameId)
      frameId = 0
      lastTime = 0
    }
    function visibility() {
      if (document.hidden || !visible) stop()
      else invalidate()
    }
    function useFallback() {
      renderer?.dispose()
      renderer = createLiquidRenderer(surface, true)
      invalidate()
    }
    function contextLost(e: Event) {
      e.preventDefault()
      useFallback()
    }
    function render(now: number) {
      frameId = 0
      if (disposed || !visible || document.hidden) return
      const motion = section.dataset.paused !== 'true' && !reduced.matches
      const dt = lastTime ? now - lastTime : 0
      if (motion && dt > 0 && dt < 32 && !geometryDirty) {
        schedule()
        return
      }
      const light = document.documentElement.dataset.theme === 'light'
      const art = pictures.get(light)
      if (!art?.complete || !art.naturalWidth) return
      if (!renderer) {
        renderer = createLiquidRenderer(surface)
        if (!renderer) return
        renderer.canvas.addEventListener('webglcontextlost', contextLost)
      }
      if (geometryDirty) measure()
      if (width <= 0 || height <= 0) return
      if (motion) {
        elapsed += Math.min(dt, 60) / 1000
        driftX += (pointerX - driftX) * 0.08
        driftY += (pointerY - driftY) * 0.08
      }
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        1.4,
        Math.sqrt(1100000 / (width * height)),
      )
      const panX = 0.9 * Math.sin(elapsed * 0.38 - 0.63) + driftX * 0.09
      const panY =
        0.83 * Math.sin(elapsed * 0.31 + 0.45) +
        driftY * 0.07 +
        (motion ? Math.min(1, Math.max(0, -top / height)) * 0.09 : 0)
      renderer.draw({ width, height, ratio, art, lenses, light, panX, panY })
      surface.dataset.ready = 'true'
      lastTime = motion ? now : 0
      if (motion) schedule()
    }
    function move(e: PointerEvent) {
      if (reduced.matches || section.dataset.paused === 'true') return
      pointerX = Math.max(-1, Math.min(1, ((e.clientX - left) / width) * 2 - 1))
      pointerY = Math.max(-1, Math.min(1, ((e.clientY - top) / height) * 2 - 1))
    }
    function leave() {
      pointerX = pointerY = 0
    }
    const resize = new ResizeObserver(invalidate)
    resize.observe(surface)
    controls.forEach((el) => resize.observe(el))
    const intersection = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visibility()
    })
    intersection.observe(surface)
    const state = new MutationObserver(() => {
      loadPicture()
      lastTime = 0
      invalidate()
    })
    state.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    state.observe(section, {
      attributes: true,
      attributeFilter: ['data-paused'],
    })
    loadPicture()
    section.addEventListener('pointermove', move, { passive: true })
    section.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', invalidate, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    reduced.addEventListener('change', invalidate)
    return () => {
      disposed = true
      stop()
      renderer?.canvas.removeEventListener('webglcontextlost', contextLost)
      renderer?.dispose()
      pictures.forEach((i) => (i.onload = null))
      state.disconnect()
      resize.disconnect()
      intersection.disconnect()
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', invalidate)
      document.removeEventListener('visibilitychange', visibility)
      reduced.removeEventListener('change', invalidate)
    }
  }, [])
  return <div className="liquid-scene" ref={hostRef} aria-hidden="true" />
}
