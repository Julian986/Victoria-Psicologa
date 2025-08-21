import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  // Bloquear scroll de fondo cuando el menú está abierto
  useEffect(() => {
    const originalOverflow = document.documentElement.style.overflow
    if (open) {
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.documentElement.style.overflow = originalOverflow || ''
    }
    return () => {
      document.documentElement.style.overflow = originalOverflow || ''
    }
  }, [open])

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <a
            href="#inicio"
            className="font-semibold text-slate-800 text-lg tracking-tight"
          >
            Lic. Victoria <span className="text-primary-600">Nazra</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-slate-700">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-primary-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-300 text-slate-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="w-6 h-6"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && createPortal(
        <div className="fixed inset-0 z-[9999] bg-white animate-fadeIn" role="dialog" aria-modal="true">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-dvh flex flex-col">
            <div className="h-16 flex items-center justify-between border-b border-slate-200">
              <a
                href="#inicio"
                className="font-semibold text-slate-800 text-lg tracking-tight"
                onClick={() => setOpen(false)}
              >
                Lic. Victoria <span className="text-primary-600">Nazra</span>
              </a>
              <button
                aria-label="Cerrar menú"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-300 text-slate-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="py-2 flex-1 overflow-y-auto">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg text-slate-700 hover:text-primary-600 transition-colors border-b border-slate-200 last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>,
        document.body
      )}
    </header>
  )
}


