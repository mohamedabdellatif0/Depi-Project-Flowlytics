import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, Moon, Sun } from 'lucide-react'
import Dropdown, { DropdownItem, DropdownTitle } from '../ui/Dropdown'
import useApi from '../../hooks/useApi'
import useCurrentUser from '../../hooks/useCurrentUser'
import { getNotifications } from '../../services/api'
import { getInitials, timeAgo } from '../../utils/format'

const iconBtn =
  'flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-slate-700 transition-colors hover:border-primary-soft hover:bg-primary-soft hover:text-primary'

export default function Header({ title, subtitle }) {
  const navigate = useNavigate()
  const [dark, setDark] = useState(false)
  const user = useCurrentUser()
  const { data: notifications, loading, error } = useApi(getNotifications)

  const initials = getInitials(user?.name)

  return (
    <header className="mb-6 flex h-[5.375rem] items-center justify-between rounded-2xl border border-line px-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-600">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        <button className={iconBtn} aria-label="Search">
          <Search size={18} />
        </button>

        <Dropdown
          width="w-80"
          trigger={
            <button className={iconBtn} aria-label="Notifications">
              <Bell size={18} />
            </button>
          }
        >
          {(close) => (
            <>
              <DropdownTitle>Notifications</DropdownTitle>

              {loading && <p className="px-3 py-2 text-sm text-slate-500">Loading...</p>}
              {error && <p className="px-3 py-2 text-sm text-danger">{error}</p>}
              {notifications?.length === 0 && (
                <p className="px-3 py-2 text-sm text-slate-500">No notifications</p>
              )}

              {notifications?.map(({ id, text, createdAt }) => (
                <DropdownItem key={id} onClick={close}>
                  {text} · {timeAgo(createdAt)}
                </DropdownItem>
              ))}

              <DropdownItem onClick={close}>View all notifications</DropdownItem>
            </>
          )}
        </Dropdown>

        <button className={iconBtn} onClick={() => setDark(!dark)} aria-label="Toggle theme">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <Dropdown
          width="w-60"
          trigger={
            <button
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-600 text-sm font-semibold text-white"
              aria-label="Profile menu"
            >
              {initials}
            </button>
          }
        >
          {(close) => (
            <>
              <div className="mb-1 flex items-center gap-3 border-b border-line px-3 pb-3 pt-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-600 text-xs font-semibold text-white">
                  {initials}
                </span>
                <span className="text-sm text-slate-600">{user?.name}</span>
              </div>
              <DropdownItem onClick={close}>My Profile</DropdownItem>
              <DropdownItem onClick={close}>Account Settings</DropdownItem>
              <DropdownItem
                onClick={() => {
                  close()
                  navigate('/help')
                }}
              >
                Help & Support
              </DropdownItem>
              <DropdownItem
                onClick={() => {
                  close()
                  navigate('/login')
                }}
              >
                Sign out
              </DropdownItem>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  )
}