
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  HeartPulse,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
} from 'lucide-react'

import Container from './Container'
import Button from '../ui/Button'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Find Doctors', path: '/doctors' },
  { name: 'Services', path: '/#services' },
  { name: 'About', path: '/#about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'text-blue-600'
        : 'text-slate-600 hover:text-blue-600'
    }`

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl"
    >
      <Container>
        <div className="flex h-[76px] items-center justify-between">

          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <div className="rounded-2xl bg-blue-600 p-2.5 text-white shadow-lg shadow-blue-200 transition group-hover:rotate-6 group-hover:scale-105">
              <HeartPulse size={26} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Smart<span className="text-blue-600">Clinic</span>
              </h1>
              <p className="text-[10px] font-bold tracking-[0.18em] text-slate-400">
                HEALTHCARE REIMAGINED
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/doctors" className={linkClass}>
              Find Doctors
            </NavLink>

            <a
              href="/#services"
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
            >
              Services
            </a>

            <a
              href="/#about"
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
            >
              About
            </a>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/login"
              className="text-sm font-bold text-slate-700 transition hover:text-blue-600"
            >
              Login
            </Link>

            <Link to="/register">
              <Button className="rounded-xl">
                Get Started
                <ArrowRight size={17} />
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-50 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-slate-100 lg:hidden"
            >
              <nav className="flex flex-col gap-1 py-4">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }
                >
                  Home
                </NavLink>

                <NavLink
                  to="/doctors"
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }
                >
                  Find Doctors
                </NavLink>

                <a
                  href="/#services"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Services
                </a>

                <a
                  href="/#about"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  About
                </a>

                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                  <Link to="/login" onClick={() => setMenuOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>

                  <Link to="/register" onClick={() => setMenuOpen(false)}>
                    <Button className="w-full">
                      Register
                    </Button>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  )
}
