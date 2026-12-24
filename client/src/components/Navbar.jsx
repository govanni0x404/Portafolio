import { useEffect, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#inicio"
          onClick={close}
          className="font-semibold text-slate-900 dark:text-white"
        >
          Govanni Fuentes
        </a>
        <ul className="hidden gap-6 text-sm font-medium text-slate-600 sm:flex dark:text-slate-300">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="-my-2 -mr-2 rounded-lg p-2 text-2xl text-slate-700 hover:text-indigo-600 sm:hidden dark:text-slate-200 dark:hover:text-indigo-400"
        >
          {open ? <HiXMark aria-hidden="true" /> : <HiBars3 aria-hidden="true" />}
        </button>
      </nav>
      <ul
        id="menu-celular"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-6 py-2 text-base font-medium text-slate-700 shadow-lg sm:hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={close}
              className="block py-3 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
