import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, usePath } from '../router'
import AmbienceToggle from './AmbienceToggle'

// The two worlds are pages; the rest are sections of the home page.
const navItems = [
  { name: 'Security', to: '/security', index: 'W1', page: true },
  { name: 'Games', to: '/games', index: 'W2', page: true },
  { name: 'Building', to: '/#building', index: '02' },
  { name: 'Log', to: '/#log', index: '03' },
  { name: 'About', to: '/#about', index: '04' },
  { name: 'Contact', to: '/#contact', index: '05' },
]

const Navigation = () => {
  const path = usePath()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [section, setSection] = useState('')
  const fire = path === '/games'

  // On the home page, the section under the reading line is the "selected object".
  useEffect(() => {
    setSection('')
    if (path !== '/') return undefined
    const ids = navItems.filter((i) => !i.page).map((i) => i.to.split('#')[1])
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onTop = () => window.scrollY < 200 && setSection('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [path])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (item) => (item.page ? path === item.to : path === '/' && section === item.to.split('#')[1])

  const accent = fire ? 'text-ember' : 'text-varuna'
  const border = fire ? 'border-ash-border' : 'border-rahu-border'

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || isOpen
          ? `${fire ? 'bg-ash-void/85' : 'bg-rahu-void/85'} backdrop-blur-md border-b ${border}`
          : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link to="/" className={`flex items-center gap-3 text-veil transition-colors duration-200 ${fire ? 'hover:text-ember' : 'hover:text-varuna'}`}>
          <span className={`w-2 h-2 rounded-full border ${fire ? 'border-ember' : 'border-varuna'}`} aria-hidden="true" />
          <span className="font-medium tracking-tight whitespace-nowrap">Rohit Kaundal</span>
          <span className="hidden xl:inline label !text-saturn-dim">/ independent builder</span>
        </Link>

        <div className="flex items-center gap-3 lg:gap-4">
          {/* Editor toolbar: one segment per destination, the current one selected. */}
          <ul className={`hidden md:flex items-stretch border ${border} ${fire ? 'bg-ash-void/40' : 'bg-rahu-void/40'}`}>
            {navItems.map((item, i) => {
              const on = isActive(item)
              const pageTone = item.to === '/games' ? 'text-ember' : 'text-varuna'
              return (
                <li key={item.name} className={`relative ${i ? `border-l ${border}` : ''}`}>
                  <Link
                    to={item.to}
                    aria-current={on ? (item.page ? 'page' : 'location') : undefined}
                    className={`group flex items-baseline gap-1.5 px-2 lg:px-4 py-1.5 text-sm transition-colors duration-200 ${
                      on
                        ? `${item.to === '/games' ? 'bg-ember/10' : 'bg-varuna/10'} text-veil`
                        : `text-saturn hover:text-veil ${fire ? 'hover:bg-ash-raise' : 'hover:bg-rahu-hover'}`
                    }`}
                  >
                    <span
                      className={`font-mono text-[0.625rem] transition-colors duration-200 ${
                        on || item.page ? pageTone : `text-saturn-dim ${fire ? 'group-hover:text-ember' : 'group-hover:text-varuna'}`
                      } ${!on && item.page ? 'opacity-70' : ''}`}
                    >
                      {item.index}
                    </span>
                    {item.name}
                  </Link>
                  {/* Selection handles, as on a selected object in an editor. */}
                  {on && (
                    <span aria-hidden="true" className={`pointer-events-none absolute -inset-px ${item.to === '/games' ? 'text-ember' : 'text-varuna'}`}>
                      <span className="absolute -top-px -left-px w-1.5 h-1.5 border-t border-l border-current" />
                      <span className="absolute -top-px -right-px w-1.5 h-1.5 border-t border-r border-current" />
                      <span className="absolute -bottom-px -left-px w-1.5 h-1.5 border-b border-l border-current" />
                      <span className="absolute -bottom-px -right-px w-1.5 h-1.5 border-b border-r border-current" />
                    </span>
                  )}
                </li>
              )
            })}
          </ul>

          <AmbienceToggle />

          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className={`md:hidden text-saturn transition-colors duration-200 ${fire ? 'hover:text-ember' : 'hover:text-varuna'}`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-6 pb-6 pt-2">
          <p className="font-mono text-[0.625rem] text-saturn-dim tracking-[0.14em] mb-2" aria-hidden="true">SCENE</p>
          <ul className="space-y-1">
            <li>
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className={`flex items-baseline gap-3 py-2 text-lg transition-colors duration-200 ${path === '/' ? 'text-veil' : 'text-saturn hover:text-veil'}`}
              >
                <span className="font-mono text-xs text-saturn-dim" aria-hidden="true">├─</span>
                <span className={`font-mono text-xs ${accent} opacity-70`}>00</span>
                Home
              </Link>
            </li>
            {navItems.map((item, i) => (
              <li key={item.name}>
                <Link
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(item) ? (item.page ? 'page' : 'location') : undefined}
                  className={`flex items-baseline gap-3 py-2 text-lg transition-colors duration-200 ${
                    isActive(item) ? 'text-veil' : 'text-saturn hover:text-veil'
                  }`}
                >
                  <span className="font-mono text-xs text-saturn-dim" aria-hidden="true">
                    {i === navItems.length - 1 ? '└─' : '├─'}
                  </span>
                  <span className={`font-mono text-xs ${item.to === '/games' ? 'text-ember' : 'text-varuna'} opacity-70`}>{item.index}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navigation
