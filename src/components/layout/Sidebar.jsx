import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutGrid,
  ClipboardList,
  Folder,
  BarChart3,
  CalendarDays,
  Users,
  MessageCircle,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react'
import logo from '../../assets/logo.svg'
import useUnreadCount from '../../hooks/useUnreadCount'

const menuItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/tasks', label: 'Tasks', icon: ClipboardList },
  { to: '/projects', label: 'Projects', icon: Folder },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/team-members', label: 'Team Members', icon: Users },
  { to: '/messages', label: 'Messages', icon: MessageCircle },
]

const generalItems = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help & Support', icon: HelpCircle },
]

const linkClass = ({ isActive }) =>
  `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
    isActive
      ? 'border-r-[3px] border-primary bg-primary-soft font-semibold text-primary'
      : 'text-slate-600 hover:bg-primary-soft hover:text-primary'
  }`

export default function Sidebar() {
  const navigate = useNavigate()
  const unread = useUnreadCount()

  return (
    <aside className="sidebar-scale sticky top-[1.5rem] flex h-[calc(100vh-3rem)] w-64 shrink-0 flex-col gap-5">
      <div className="flex h-[5.375rem] items-center justify-center overflow-hidden rounded-2xl border border-line">
        <img
          src={logo}
          alt="Flowlytics"
          className="h-full w-full scale-150 object-contain"
        />
      </div>

      <nav className="overflow-y-auto rounded-2xl border border-line p-4">
        <p className="mb-2 px-1 text-xs text-slate-500">Menu</p>
        <div className="flex flex-col gap-1">
          {menuItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              <Icon size={18} />
              <span>{label}</span>
              {to === '/messages' && unread > 0 && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-white">
                  {unread > 99 ? '99+' : unread}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <p className="mb-2 mt-5 px-1 text-xs text-slate-500">General</p>
        <div className="flex flex-col gap-1">
          {generalItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => navigate('/logout')}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm text-danger transition-colors hover:bg-primary-soft"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <div className="mt-auto rounded-2xl bg-surface p-4">
        <h5 className="text-base font-semibold text-slate-900">Need help?</h5>
        <p className="mb-3 mt-1 text-xs text-slate-500">
          Browse guides or contact our support team
        </p>
        <button
          type="button"
          onClick={() => navigate('/help')}
          className="w-full cursor-pointer rounded-lg bg-primary py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Get Support
        </button>
      </div>
    </aside>
  )
}