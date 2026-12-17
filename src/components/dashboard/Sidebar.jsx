
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  UserRound,
  Settings,
  LogOut,
  HeartPulse,
  X,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

const menuItems = [
  {
    label: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Appointments',
    path: '/appointments',
    icon: CalendarDays,
  },
  {
    label: 'Patients',
    path: '/dashboard/patients',
    icon: Users,
  },
  {
    label: 'Doctors',
    path: '/dashboard/doctors',
    icon: Stethoscope,
  },
  {
    label: 'My Profile',
    path: '/dashboard/profile',
    icon: UserRound,
  },
  {
    label: 'Settings',
    path: '/dashboard/settings',
    icon: Settings,
  },
]

export default function Sidebar({
  open = false,
  onClose,
}) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-72 flex-col
          border-r border-slate-200 bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <HeartPulse size={25} />
            </div>

            <span className="text-xl font-extrabold text-slate-900">
              Smart<span className="text-blue-600">Clinic</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                    }`
                  }
                >
                  <Icon size={20} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </div>

        {/* Bottom profile */}
        <div className="border-t border-slate-100 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
              SC
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                Clinic User
              </p>
              <p className="text-xs text-slate-500">
                Demo Account
              </p>
            </div>
          </div>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
