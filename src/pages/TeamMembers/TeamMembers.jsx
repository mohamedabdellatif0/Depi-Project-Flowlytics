import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import QueryState from '../../components/ui/QueryState'
import useAuth from '../../contexts/useAuth'
import {
  createTeamMember,
  deleteTeamMember,
  subscribeToTeamMemberEmails,
  subscribeToTeamMembers,
  updateTeamMember,
} from '../../services/teamMembers'

export default function TeamMembers() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [members, setMembers] = useState([])
  const [memberEmails, setMemberEmails] = useState({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [saving, setSaving] = useState(false)
  const [subscriptionAttempt, setSubscriptionAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [menuId, setMenuId] = useState(null)
  const [selected, setSelected] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', department: '', role: '' })
  const [filters, setFilters] = useState({ department: 'All' })
  const [applied, setApplied] = useState(null)

  const isOwner = user.role === 'owner'

  useEffect(() => {
    let active = true

    const handleError = (error) => {
      if (!active) return
      setLoadError(error.message || 'Unable to load team members.')
      setLoading(false)
    }

    const unsubscribeMembers = subscribeToTeamMembers(
      user.workspaceId,
      (nextMembers) => {
        if (!active) return
        setMembers(nextMembers)
        setLoading(false)
      },
      handleError,
    )
    const unsubscribeEmails = isOwner
      ? subscribeToTeamMemberEmails(
          user.workspaceId,
          (emails) => {
            if (active) setMemberEmails(emails)
          },
          handleError,
        )
      : () => {}

    return () => {
      active = false
      unsubscribeMembers()
      unsubscribeEmails()
    }
  }, [user.workspaceId, isOwner, subscriptionAttempt])

  // ضمان تغطية الصفحة بالكامل بدون أي فراغات بيضاء في الدارك مود
  useEffect(() => {
    document.documentElement.classList.add('bg-white', 'dark:bg-slate-950')
    document.body.classList.add('bg-white', 'dark:bg-slate-950', 'm-0', 'p-0')
    const root = document.getElementById('root')
    if (root) {
      root.classList.add('min-h-screen', 'bg-white', 'dark:bg-slate-950')
    }
  }, [])

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const searchableFields = [m.name, m.role, m.department]
      if (isOwner && memberEmails[m.id]) searchableFields.push(memberEmails[m.id])
      const matchSearch = searchableFields.some((value) =>
        value.toLowerCase().includes(search.trim().toLowerCase()),
      )
      if (!matchSearch) return false
      if (!applied) return true
      return applied.department === 'All' || m.department === applied.department
    })
  }, [members, memberEmails, search, applied, isOwner])

  const handleAdd = async (event) => {
    event.preventDefault()
    setSaving(true)
    setActionError('')
    try {
      await createTeamMember(user.workspaceId, user, form)
      setForm({ name: '', email: '', department: '', role: '' })
      setModal(null)
    } catch (error) {
      setActionError(error.message || 'Unable to add this team member.')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveEdit = async (event) => {
    event.preventDefault()
    if (!selected) return

    setSaving(true)
    setActionError('')
    try {
      await updateTeamMember(user.workspaceId, selected.id, form)
      setSelected(null)
      setIsEditing(false)
    } catch (error) {
      setActionError(error.message || 'Unable to update this team member.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (member) => {
    setSaving(true)
    setActionError('')
    try {
      await deleteTeamMember(user.workspaceId, member.id)
      setMenuId(null)
      if (selected?.id === member.id) setSelected(null)
    } catch (error) {
      setActionError(error.message || 'Unable to remove this directory entry.')
    } finally {
      setSaving(false)
    }
  }

  const openProfile = (member, edit = false) => {
    setSelected({
      ...member,
      email: isOwner ? memberEmails[member.id] || '' : '',
    })
    setForm({
      name: member.name,
      email: isOwner ? memberEmails[member.id] || '' : '',
      department: member.department,
      role: member.role,
    })
    setIsEditing(edit && isOwner)
    setMenuId(null)
  }

  const handleSendMessage = (member) => {
    setMenuId(null)
    setSelected(null)
    navigate('/messages', {
      state: {
        recipient: {
          ...member,
          email: isOwner ? memberEmails[member.id] || '' : '',
        },
      },
    })
  }

  const retryMembers = () => {
    setLoading(true)
    setLoadError('')
    setSubscriptionAttempt((attempt) => attempt + 1)
  }

  const inputClass =
    'w-full h-10 px-3 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white focus:outline-none focus:border-sky-600'

  return (
    <div className="min-h-screen w-full flex flex-col bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      <Header title="Team Members" subtitle="Manage your team and roles" />

      <main className="flex-1 w-full bg-white dark:bg-slate-950 p-6 transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          {actionError && (
            <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {actionError}
            </p>
          )}

          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div className="relative w-full sm:w-80">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="text"
                placeholder="Search members..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pl-10 pr-4 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="flex items-center gap-3 relative">
              <button
                onClick={() => setModal(modal === 'filter' ? null : 'filter')}
                className="h-11 px-4 whitespace-nowrap inline-flex items-center gap-2 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
              >
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M4 7h16M4 17h16" />
                  <circle cx="9" cy="7" r="2.5" className="fill-white dark:fill-slate-900" />
                  <circle cx="15" cy="17" r="2.5" className="fill-white dark:fill-slate-900" />
                </svg>
                Filter
              </button>

              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setActionError('')
                    setForm({ name: '', email: '', department: '', role: '' })
                    setModal('add')
                  }}
                  className="h-11 px-4 whitespace-nowrap inline-flex items-center gap-2 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                  </svg>
                  Add Team Member
                </button>
              )}

              {/* Filter Popover */}
              {modal === 'filter' && (
                <div className="absolute right-0 top-12 w-96 max-w-[calc(100vw-3rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 z-40">
                  <h3 className="text-lg font-semibold mb-5">Filter</h3>
                  <label className="mb-5 block">
                    <span className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                      Department
                    </span>
                    <select
                      value={filters.department}
                      onChange={(event) =>
                        setFilters({ department: event.target.value })
                      }
                      className={inputClass}
                    >
                      {['All', 'Design', 'Product', 'Engineering'].map((department) => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setApplied(null)
                        setModal(null)
                      }}
                      className="w-1/3 h-10 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setApplied(filters)
                        setModal(null)
                      }}
                      className="w-2/3 h-10 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <QueryState
            loading={loading}
            error={loadError}
            onRetry={retryMembers}
            className="min-h-48"
          >
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 py-16 text-center text-sm text-slate-500">
                {members.length === 0
                  ? 'No team members yet. Add a directory entry to get started.'
                  : 'No team members match your search or filters.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((m) => (
                  <div
                    key={m.id}
                    className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-slate-700 text-white font-semibold text-sm flex items-center justify-center shrink-0">
                          {m.initials}
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold">{m.name}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.role}</p>
                        </div>
                      </div>

                      <div className="relative">
                        <button
                          onClick={() => setMenuId(menuId === m.id ? null : m.id)}
                          className="w-8 h-8 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="6" cy="12" r="1.5" />
                            <circle cx="12" cy="12" r="1.5" />
                            <circle cx="18" cy="12" r="1.5" />
                          </svg>
                        </button>

                        {menuId === m.id && (
                          <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-2 z-30 text-sm">
                            <div className="px-4 py-1.5 text-xs font-medium text-slate-400">Team member actions</div>
                            <button
                              onClick={() => openProfile(m, false)}
                              className="w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                            >
                              View profile
                            </button>
                            <button
                              onClick={() => handleSendMessage(m)}
                              className="w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                            >
                              Send message
                            </button>
                            {isOwner && (
                              <>
                                <button
                                  onClick={() => openProfile(m, true)}
                                  className="w-full text-left px-4 py-2 hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                                >
                                  Edit member
                                </button>
                                <button
                                  onClick={() => handleDelete(m)}
                                  disabled={saving}
                                  className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 cursor-pointer disabled:opacity-50 transition-colors"
                                >
                                  Remove from directory
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2 mb-4 text-xs text-slate-500 dark:text-slate-400">
                      <p>{m.department}</p>
                      {isOwner && memberEmails[m.id] && (
                        <p className="truncate">{memberEmails[m.id]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </QueryState>
        </div>
      </main>

      {/* Add Team Member Modal */}
      {modal === 'add' && (
        <div onClick={() => !saving && setModal(null)} className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl"
          >
            <h2 className="text-lg font-semibold">Add Team Member</h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Add a contact to your workspace directory. This does not create a login.
            </p>
            <form onSubmit={handleAdd} className="space-y-4">
              {actionError && (
                <p role="alert" className="text-sm text-red-600">
                  {actionError}
                </p>
              )}
              <div>
                <label className="block text-xs font-medium mb-1.5">Full name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Work email</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Department</label>
                <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={inputClass}>
                  <option value="">Select department</option>
                  <option value="Design">Design</option>
                  <option value="Product">Product</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputClass}>
                  <option value="">Select role</option>
                  <option value="Product Designer">Product Designer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setModal(null)}
                  className="h-10 px-5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer disabled:opacity-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Profile Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-fit bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl"
          >
            {!isEditing ? (
              <>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold">{selected.name}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {selected.role} · {selected.department} Department
                    </p>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-sm cursor-pointer">
                    ✕
                  </button>
                </div>
                <div className="space-y-4 mt-5 text-sm">
                  {isOwner && (
                    <div>
                      <p className="text-slate-500 text-xs">Email</p>
                      <p className="font-medium mt-0.5">{selected.email}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-slate-500 text-xs">Department</p>
                    <p className="font-medium mt-0.5">{selected.department}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Role</p>
                    <p className="font-medium mt-0.5">{selected.role}</p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => handleSendMessage(selected)}
                    className="h-9 px-4 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer transition-colors"
                  >
                    Message
                  </button>
                  {isOwner && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="h-9 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                    >
                      Edit Member
                    </button>
                  )}
                </div>
              </>
            ) : (
              <form onSubmit={handleSaveEdit} className="space-y-4">
                {actionError && (
                  <p role="alert" className="text-sm text-red-600">
                    {actionError}
                  </p>
                )}
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold">Edit Member</h2>
                  <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 text-sm cursor-pointer">
                    ✕
                  </button>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Full name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Email</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={inputClass}>
                    <option value="Design">Design</option>
                    <option value="Product">Product</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Role</label>
                  <input type="text" required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputClass} />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setIsEditing(false)}
                    className="h-9 px-4 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/50 dark:hover:text-sky-300 cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="h-9 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}