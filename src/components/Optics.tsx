import { useEffect } from 'react'
export function Optics() {
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    let dispose = () => {}
    function configure() {
      dispose()
      if (query.matches) return
      const figure = document.querySelector<HTMLElement>('.model-stage')
      let visible = true,
        velocity = 0,
        position = 0,
        last = scrollY,
        frame = 0
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting
      })
      if (figure) io.observe(figure)
      function spring() {
        velocity -= position * 0.052
        velocity *= 0.81
        position += velocity
        figure?.style.setProperty('--wave', position.toFixed(2) + 'px')
        if (visible && Math.abs(position) + Math.abs(velocity) > 0.12)
          frame = requestAnimationFrame(spring)
        else {
          frame = 0
          position = velocity = 0
          figure?.style.setProperty('--wave', '0px')
        }
      }
      function scroll() {
        const y = scrollY,
          delta = y - last
        last = y
        if (!visible || !figure) return
        velocity += Math.max(-2.7, Math.min(2.7, delta * 0.05))
        if (!frame) frame = requestAnimationFrame(spring)
      }
      let target: HTMLElement | null = null,
        raf = 0,
        x = 0,
        y = 0
      function reset() {
        if (target) {
          for (const prop of ['--mx', '--my', '--dx', '--dy'])
            target.style.removeProperty(prop)
          target = null
        }
      }
      function reflect() {
        raf = 0
        if (!target) return
        const r = target.getBoundingClientRect(),
          px = (x - r.left) / r.width,
          py = (y - r.top) / r.height
        target.style.setProperty('--mx', px * 100 + '%')
        target.style.setProperty('--my', py * 100 + '%')
        target.style.setProperty('--dx', (px - 0.5) * 5 + 'px')
        target.style.setProperty('--dy', (py - 0.5) * 4 + 'px')
      }
      function move(e: PointerEvent) {
        const next = (e.target as Element)?.closest<HTMLElement>('[data-optic]')
        if (next !== target) reset()
        if (!next) return
        target = next
        x = e.clientX
        y = e.clientY
        if (!raf) raf = requestAnimationFrame(reflect)
      }
      function down(e: PointerEvent) {
        const el = (e.target as Element).closest<HTMLElement>('[data-ripple]')
        if (!el) return
        const rect = el.getBoundingClientRect(),
          ripple = document.createElement('span')
        ripple.className = 'ripple'
        ripple.setAttribute('aria-hidden', 'true')
        ripple.style.left = e.clientX - rect.left + 'px'
        ripple.style.top = e.clientY - rect.top + 'px'
        el.appendChild(ripple)
        ripple.addEventListener('animationend', () => ripple.remove(), {
          once: true,
        })
      }
      const reveals = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('seen')
              reveals.unobserve(e.target)
            }
          }),
        { threshold: 0.04 },
      )
      document
        .querySelectorAll('[data-reveal]')
        .forEach((el) => reveals.observe(el))
      document.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerdown', down, { passive: true })
      document.addEventListener('pointercancel', reset)
      document.addEventListener('pointerleave', reset)
      window.addEventListener('scroll', scroll, { passive: true })
      dispose = () => {
        cancelAnimationFrame(frame)
        cancelAnimationFrame(raf)
        reset()
        io.disconnect()
        reveals.disconnect()
        document.removeEventListener('pointermove', move)
        document.removeEventListener('pointerdown', down)
        document.removeEventListener('pointercancel', reset)
        document.removeEventListener('pointerleave', reset)
        window.removeEventListener('scroll', scroll)
        figure?.style.removeProperty('--wave')
      }
    }
    configure()
    query.addEventListener('change', configure)
    return () => {
      dispose()
      query.removeEventListener('change', configure)
    }
  }, [])
  return null
}
