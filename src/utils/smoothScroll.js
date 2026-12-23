import Lenis from 'lenis'

/*
 * One shared Lenis instance for the whole site.
 * Other components scroll through these helpers so they work the same
 * way whether smooth scrolling is on or off (reduced motion).
 */
let lenis = null

export function startSmoothScroll() {
  if (lenis) return lenis

  lenis = new Lenis({
    autoRaf: true,
    duration: 1.1,
    // easeOutExpo: quick start, soft landing
    easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    // let the donate form and mobile menu keep their own native scroll
    allowNestedScroll: true,
  })

  return lenis
}

export function stopSmoothScroll() {
  lenis?.destroy()
  lenis = null
}

/** Scroll to a number (px) or an element. Falls back to native scrolling. */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true })
    return
  }

  const behavior = immediate ? 'instant' : 'smooth'
  if (typeof target === 'number') window.scrollTo({ top: target, behavior })
  else target?.scrollIntoView({ behavior })
}

/** Freeze page scroll while a modal or drawer is open. */
export function setScrollLocked(locked) {
  document.body.style.overflow = locked ? 'hidden' : ''
  if (locked) lenis?.stop()
  else lenis?.start()
}
