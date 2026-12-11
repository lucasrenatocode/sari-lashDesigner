import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/header.css'

const LINKS = [
  { id: 'tecnicas', label: 'Técnicas' },
  { id: 'manutencao', label: 'Manutenção' },
  { id: 'faq', label: 'FAQ' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const ids = [...LINKS.map((l) => l.id), 'ficha']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [isHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`)
  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled || open || !isHome ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="brand" aria-label="Sari Duarte Lash — início" onClick={close}>
          <span className="brand__mark">
            <img src="/logo-sd.png" alt="" width="44" height="37" />
          </span>
          <span className="brand__name">
            Sari Duarte
            <small>Lash</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.id} href={href(l.id)} className={active === l.id ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="header__cta" href={href('ficha')}>
          Agendar horário
        </a>

        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Menu móvel">
          {LINKS.map((l) => (
            <a key={l.id} href={href(l.id)} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href={href('ficha')} onClick={close} className="mobile-menu__cta">
            Agendar horário
          </a>
        </nav>
      </div>
    </header>
  )
}
