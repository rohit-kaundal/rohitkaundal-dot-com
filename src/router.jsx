import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

/*
 * A minimal client-side router: three pages do not need a routing library.
 *
 *   usePath()      the current pathname
 *   <Link to="…">  an internal link. "/games", "/#contact" and "#log" all work:
 *                  a path changes the page, a hash scrolls to that section once
 *                  the page has rendered.
 *
 * Deep links (/security, /games) are served index.html by the rewrite in
 * vercel.json.
 */

const PAGES = {
  '/': {
    title: 'Rohit Kaundal · Independent Technology Builder',
  },
  '/security': {
    title: 'Security lab · Rohit Kaundal',
  },
  '/games': {
    title: 'Games · Rohit Kaundal',
  },
}

const RouterContext = createContext({ path: '/', navigate: () => {} })

const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'

const scrollToHash = (hash, smooth) => {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }
  // The target may be on a page that is still loading: retry for a moment.
  const id = decodeURIComponent(hash.slice(1))
  let tries = 0
  const attempt = () => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
    else if (tries++ < 40) setTimeout(attempt, 50)
  }
  requestAnimationFrame(attempt)
}

export const RouterProvider = ({ children }) => {
  const [path, setPath] = useState(() => normalise(window.location.pathname))
  const pathRef = useRef(path)

  useEffect(() => {
    const onPop = () => {
      const next = normalise(window.location.pathname)
      // A plain #anchor click on the same page: the browser already scrolled.
      if (next === pathRef.current) return
      pathRef.current = next
      setPath(next)
      scrollToHash(window.location.hash, false)
    }
    window.addEventListener('popstate', onPop)
    // A deep link with a hash (/security#vertias) lands on its section.
    if (window.location.hash) scrollToHash(window.location.hash, false)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title = (PAGES[path] || PAGES['/']).title
  }, [path])

  const navigate = useCallback(
    (to) => {
      const url = new URL(to, window.location.href)
      const next = normalise(url.pathname)
      const samePage = next === path
      window.history.pushState({}, '', next + url.hash)
      pathRef.current = next
      if (!samePage) setPath(next)
      scrollToHash(url.hash, samePage)
    },
    [path],
  )

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export const usePath = () => useContext(RouterContext).path

export const Link = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useContext(RouterContext)
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
