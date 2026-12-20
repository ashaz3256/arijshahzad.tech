import { useSyncExternalStore, type MouseEvent } from 'react'

// Two pages, no router library: "/" is the 3D house, "/quick" is the plain page.

const subscribe = (cb: () => void) => {
  window.addEventListener('popstate', cb)
  return () => window.removeEventListener('popstate', cb)
}

export const usePath = () =>
  useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => '/quick',
  )

export function navigate(path: string) {
  if (window.location.pathname === path) return
  window.history.pushState(null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

/** onClick for a normal link: switch page without a reload, but leave new-tab clicks alone. */
export const linkTo = (path: string) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  e.preventDefault()
  navigate(path)
}

export const isQuick = (path: string) => path.startsWith('/quick')
