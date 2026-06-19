import { Link } from 'react-router-dom'

interface NavbarProps {
  menuOpen: boolean
  setMenuOpen: (value: boolean) => void
  links: { label: string; href: string }[]
}

export default function Navbar({ menuOpen, setMenuOpen, links }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-sky-600 text-base font-black text-white shadow-lg shadow-cyan-500/20">
            A
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-white">Asia</p>
            <p className="text-xs text-slate-400">Travel Agency</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="relative transition hover:text-cyan-300 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-cyan-300 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+15551234567" className="text-sm font-semibold text-slate-300 hover:text-cyan-300">
        
          </a>
          <Link
            to="/enquiry"
            className="rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
          >
            Plan Your Trip
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 p-2 text-slate-200 md:hidden"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0f172a] p-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-cyan-300"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/enquiry"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-2xl bg-cyan-500 px-4 py-3 text-center text-sm font-semibold text-slate-950"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
