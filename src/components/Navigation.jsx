import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = [
  { name: 'Lab', href: '#lab', index: '01' },
  { name: 'Field notes', href: '#notes', index: '02' },
  { name: 'Evolution', href: '#evolution', index: '03' },
  { name: 'Thread', href: '#thread', index: '04' },
  { name: 'Contact', href: '#contact', index: '05' },
]

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  // The section under the reading line is the "selected object" in the toolbar.
  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((el) => io.observe(el))
    const onTop = () => window.scrollY < 200 && setActive('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || isOpen ? 'bg-rahu-void/85 backdrop-blur-md border-b border-rahu-border' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 text-veil hover:text-varuna transition-colors duration-200">
          <span className="w-2 h-2 rounded-full border border-varuna" aria-hidden="true" />
          <span className="font-medium tracking-tight">Rohit Kaundal</span>
          <span className="hidden lg:inline label !text-saturn-dim">/ builder</span>
        </a>

        {/* Editor toolbar: one segment per section, the current one selected. */}
        <ul className="hidden md:flex items-stretch border border-rahu-border bg-rahu-void/40">
          {navItems.map((item, i) => {
            const on = active === item.href
            return (
              <li key={item.name} className={`relative ${i ? 'border-l border-rahu-border' : ''}`}>
                <a
                  href={item.href}
                  aria-current={on ? 'location' : undefined}
                  className={`group flex items-baseline gap-1.5 px-2.5 lg:px-4 py-1.5 text-sm transition-colors duration-200 ${
                    on ? 'bg-varuna/10 text-veil' : 'text-saturn hover:text-veil hover:bg-rahu-hover'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.625rem] transition-colors duration-200 ${
                      on ? 'text-varuna' : 'text-saturn-dim group-hover:text-varuna'
                    }`}
                  >
                    {item.index}
                  </span>
                  {item.name}
                </a>
                {/* Selection handles, as on a selected object in an editor. */}
                {on && (
                  <span aria-hidden="true" className="pointer-events-none absolute -inset-px">
                    <span className="absolute -top-px -left-px w-1.5 h-1.5 border-t border-l border-varuna" />
                    <span className="absolute -top-px -right-px w-1.5 h-1.5 border-t border-r border-varuna" />
                    <span className="absolute -bottom-px -left-px w-1.5 h-1.5 border-b border-l border-varuna" />
                    <span className="absolute -bottom-px -right-px w-1.5 h-1.5 border-b border-r border-varuna" />
                  </span>
                )}
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="md:hidden text-saturn hover:text-varuna transition-colors duration-200"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-6 pb-6 pt-2">
          <p className="font-mono text-[0.625rem] text-saturn-dim tracking-[0.14em] mb-2" aria-hidden="true">SCENE</p>
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active === item.href ? 'location' : undefined}
                  className={`flex items-baseline gap-3 py-2 text-lg transition-colors duration-200 ${
                    active === item.href ? 'text-veil' : 'text-saturn hover:text-veil'
                  }`}
                >
                  <span className="font-mono text-xs text-saturn-dim" aria-hidden="true">
                    {i === navItems.length - 1 ? '└─' : '├─'}
                  </span>
                  <span className="font-mono text-xs text-varuna/70">{item.index}</span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navigation
