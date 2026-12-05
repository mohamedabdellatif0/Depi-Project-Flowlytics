import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, Moon, Sun, X, Mail, Phone, Briefcase, User } from 'lucide-react'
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
  const [showProfileModal, setShowProfileModal] = useState(false)
  const user = useCurrentUser()
  const { data: notifications, loading, error } = useApi(getNotifications)

  const initials = getInitials(user?.name)

  return (
    <>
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

                <DropdownItem
                  onClick={() => {
                    close()
                    setShowProfileModal(true)
                  }}
                >
                  My Profile
                </DropdownItem>

                <DropdownItem
                  onClick={() => {
                    close()
                    navigate('/settings')
                  }}
                >
                  Account Settings
                </DropdownItem>

                <DropdownItem
                  onClick={() => {
                    close()
                    navigate('/help')
                  }}
                >
                  Help & Support
                </DropdownItem>

                <button
                  type="button"
                  onClick={() => {
                    close()
                    navigate('/logout')
                  }}
                  className="flex w-full items-center px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-[#fdf2f2] hover:text-red-600"
                >
                  Sign out
                </button>
              </>
            )}
          </Dropdown>
        </div>
      </header>

      {/* Profile Modal in the center of the screen */}
      {showProfileModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setShowProfileModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
              <h2 className="text-lg font-semibold text-slate-900">My Profile</h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-600 text-2xl font-bold text-white shadow-sm">
                {initials}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {user?.name || 'User Name'}
              </h3>
              <p className="text-sm text-slate-500">
                {user?.role || user?.jobTitle || 'Team Member'}
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-line bg-slate-50/70 p-4 text-sm">
              <div className="flex items-center gap-3 text-slate-700">
                <User size={16} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-slate-400">Full Name</p>
                  <p className="font-medium text-slate-800">{user?.name || '—'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Mail size={16} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-slate-400">Email Address</p>
                  <p className="font-medium text-slate-800">{user?.email || '—'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Phone size={16} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-slate-400">Phone Number</p>
                  <p className="font-medium text-slate-800">{user?.phone || '—'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Briefcase size={16} className="shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-slate-400">Job Title</p>
                  <p className="font-medium text-slate-800">
                    {user?.jobTitle || user?.role || '—'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowProfileModal(false)}
                className="rounded-xl border border-line px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowProfileModal(false)
                  navigate('/settings')
                }}
                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}