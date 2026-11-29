import React, { useState, useMemo, useEffect } from 'react';
import Header from "../../components/layout/Header";

const initialMembers = [
  {
    id: 1,
    initials: 'MC',
    name: 'Mark Chen',
    role: 'Product Manager',
    department: 'Product',
    email: 'mark.chen@company.com',
    phone: '+1 (555) 234-5678',
    efficiency: 92,
    completed: 24,
    inProgress: 5,
    workload: 75,
    status: 'On Track',
    experience: 'Senior',
    skills: 'Product Strategy',
  },
  {
    id: 2,
    initials: 'SJ',
    name: 'Sarah Jenkins',
    role: 'Senior UI/UX Designer',
    department: 'Design',
    email: 'sarah.j@company.com',
    phone: '+1 (555) 891-3421',
    efficiency: 96,
    completed: 31,
    inProgress: 3,
    workload: 65,
    status: 'On Track',
    experience: 'Senior',
    skills: 'UI/UX',
  },
  {
    id: 3,
    initials: 'ER',
    name: 'Elena Rodriguez',
    role: 'Frontend Developer',
    department: 'Engineering',
    email: 'elena.r@company.com',
    phone: '+1 (555) 456-7890',
    efficiency: 84,
    completed: 18,
    inProgress: 9,
    workload: 90,
    status: 'Busy',
    experience: 'Mid-Level',
    skills: 'Frontend',
  },
  {
    id: 4,
    initials: 'DK',
    name: 'David Kim',
    role: 'Backend Architect',
    department: 'Engineering',
    email: 'david.kim@company.com',
    phone: '+1 (555) 672-1904',
    efficiency: 78,
    completed: 14,
    inProgress: 11,
    workload: 95,
    status: 'Busy',
    experience: 'Senior',
    skills: 'Backend',
  },
  {
    id: 5,
    initials: 'AF',
    name: 'Amira Farouk',
    role: 'Product Designer',
    department: 'Design',
    email: 'amira.f@company.com',
    phone: '+1 (555) 319-8842',
    efficiency: 88,
    completed: 21,
    inProgress: 6,
    workload: 70,
    status: 'On Track',
    experience: 'Mid-Level',
    skills: 'UI/UX',
  },
  {
    id: 6,
    initials: 'LT',
    name: 'Liam Thorne',
    role: 'Full Stack Engineer',
    department: 'Engineering',
    email: 'liam.t@company.com',
    phone: '+1 (555) 904-2217',
    efficiency: 64,
    completed: 11,
    inProgress: 7,
    workload: 60,
    status: 'On Track',
    experience: 'Junior',
    skills: 'Frontend',
  },
  {
    id: 7,
    initials: 'NB',
    name: 'Nadia Benali',
    role: 'Associate Product Manager',
    department: 'Product',
    email: 'nadia.b@company.com',
    phone: '+1 (555) 743-6510',
    efficiency: 81,
    completed: 16,
    inProgress: 4,
    workload: 55,
    status: 'On Track',
    experience: 'Junior',
    skills: 'Product Strategy',
  },
  {
    id: 8,
    initials: 'MV',
    name: 'Marcus Vance',
    role: 'Design Systems Lead',
    department: 'Design',
    email: 'marcus.v@company.com',
    phone: '+1 (555) 528-9931',
    efficiency: 94,
    completed: 29,
    inProgress: 5,
    workload: 80,
    status: 'Busy',
    experience: 'Senior',
    skills: 'UI/UX',
  },
  {
    id: 9,
    initials: 'CH',
    name: 'Chloe Harper',
    role: 'QA & Release Engineer',
    department: 'Engineering',
    email: 'chloe.h@company.com',
    phone: '+1 (555) 118-4029',
    efficiency: 73,
    completed: 19,
    inProgress: 8,
    workload: 72,
    status: 'On Track',
    experience: 'Mid-Level',
    skills: 'Frontend',
  },
];

export default function TeamMembers() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'add' | 'filter' | null
  const [menuId, setMenuId] = useState(null);
  const [selected, setSelected] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', department: '', role: '' });
  const [filters, setFilters] = useState({
    department: 'All',
    experience: 'All',
    skills: 'All',
    status: 'All Statuses',
    workload: 100,
  });
  const [applied, setApplied] = useState(null);

  // ضمان تغطية الصفحة بالكامل بدون أي فراغات بيضاء في الدارك مود
  useEffect(() => {
    document.documentElement.classList.add('bg-white', 'dark:bg-slate-950');
    document.body.classList.add('bg-white', 'dark:bg-slate-950', 'm-0', 'p-0');
    const root = document.getElementById('root');
    if (root) {
      root.classList.add('min-h-screen', 'bg-white', 'dark:bg-slate-950');
    }
  }, []);

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchSearch = [m.name, m.role, m.email, m.department].some((v) =>
        v.toLowerCase().includes(search.toLowerCase())
      );
      if (!matchSearch) return false;
      if (!applied) return true;
      if (applied.department !== 'All' && m.department !== applied.department) return false;
      if (applied.experience !== 'All' && m.experience !== applied.experience) return false;
      if (applied.skills !== 'All' && m.skills !== applied.skills) return false;
      if (applied.status !== 'All Statuses' && m.status !== applied.status) return false;
      return m.workload <= applied.workload;
    });
  }, [members, search, applied]);

  const handleAdd = (e) => {
    e.preventDefault();
    const initials =
      form.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'TM';

    const randomEfficiency = Math.floor(Math.random() * (95 - 70 + 1)) + 70;
    const randomCompleted = Math.floor(Math.random() * 20) + 5;
    const randomInProgress = Math.floor(Math.random() * 8) + 2;

    setMembers([
      {
        id: Date.now(),
        initials,
        name: form.name,
        email: form.email,
        role: form.role || 'Product Designer',
        department: form.department || 'Design',
        phone: `+1 (555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
        efficiency: randomEfficiency,
        completed: randomCompleted,
        inProgress: randomInProgress,
        workload: 65,
        status: 'On Track',
        experience: 'Mid-Level',
        skills: 'UI/UX',
      },
      ...members,
    ]);
    setForm({ name: '', email: '', department: '', role: '' });
    setModal(null);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const initials = form.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    setMembers(members.map((m) => (m.id === selected.id ? { ...m, ...form, initials } : m)));
    setSelected({ ...selected, ...form, initials });
    setIsEditing(false);
  };

  const openProfile = (member, edit = false) => {
    setSelected(member);
    setForm({ name: member.name, email: member.email, department: member.department, role: member.role });
    setIsEditing(edit);
    setMenuId(null);
  };

  const inputClass =
    'w-full h-10 px-3 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white focus:outline-none focus:border-sky-600';

  return (
    <div className="min-h-screen w-full flex flex-col bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      <Header title="Team Members" subtitle="Manage your team and roles" />

      <main className="flex-1 w-full bg-white dark:bg-slate-950 p-6 transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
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
                className="h-11 px-4 whitespace-nowrap inline-flex items-center gap-2 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M4 7h16M4 17h16" />
                  <circle cx="9" cy="7" r="2.5" className="fill-white dark:fill-slate-900" />
                  <circle cx="15" cy="17" r="2.5" className="fill-white dark:fill-slate-900" />
                </svg>
                Filter
              </button>

              <button
                onClick={() => {
                  setForm({ name: '', email: '', department: '', role: '' });
                  setModal('add');
                }}
                className="h-11 px-4 whitespace-nowrap inline-flex items-center gap-2 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                </svg>
                Add Team Member
              </button>

              {/* Filter Popover */}
              {modal === 'filter' && (
                <div className="absolute right-0 top-12 w-96 max-w-[calc(100vw-3rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 z-40">
                  <h3 className="text-lg font-semibold mb-5">Filter</h3>
                  <div className="grid grid-cols-2 gap-4 mb-5">
                    {[
                      { label: 'Department', key: 'department', opts: ['All', 'Design', 'Product', 'Engineering'] },
                      { label: 'Experience', key: 'experience', opts: ['All', 'Junior', 'Mid-Level', 'Senior'] },
                      { label: 'Skills', key: 'skills', opts: ['All', 'UI/UX', 'Frontend', 'Backend', 'Product Strategy'] },
                      { label: 'Status', key: 'status', opts: ['All Statuses', 'On Track', 'Busy'] },
                    ].map(({ label, key, opts }) => (
                      <div key={key}>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">{label}</label>
                        <select
                          value={filters[key]}
                          onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}
                          className={inputClass}
                        >
                          {opts.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl p-4 mb-6">
                    <label className="block text-xs font-medium mb-3">Workload</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={filters.workload}
                      onChange={(e) => setFilters({ ...filters, workload: +e.target.value })}
                      className="w-full accent-sky-700 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-500 mt-2">
                      <span>0%</span>
                      <span>Current: {filters.workload}%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setApplied(null);
                        setModal(null);
                      }}
                      className="w-1/3 h-10 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setApplied(filters);
                        setModal(null);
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

          {/* Cards Grid */}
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
                      className="w-8 h-8 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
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
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          View profile
                        </button>
                        <button
                          onClick={() => setMenuId(null)}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          Send message
                        </button>
                        <button
                          onClick={() => openProfile(m, true)}
                          className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          Edit member
                        </button>
                        <button
                          onClick={() => {
                            setMembers(members.filter((x) => x.id !== m.id));
                            setMenuId(null);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 cursor-pointer"
                        >
                          Remove from team
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    <span className="truncate">{m.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                      />
                    </svg>
                    <span>{m.phone}</span>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-3.5">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-500 dark:text-slate-400">Efficiency</span>
                    <span className="font-semibold">{m.efficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
                    <div className="h-full bg-sky-700 rounded-full" style={{ width: `${m.efficiency}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Completed: {m.completed}</span>
                    <span>In Progress: {m.inProgress}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Add Team Member Modal */}
      {modal === 'add' && (
        <div onClick={() => setModal(null)} className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl"
          >
            <h2 className="text-lg font-semibold">Add Team Member</h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">Invite a teammate to collaborate in Flowlytics.</p>
            <form onSubmit={handleAdd} className="space-y-4">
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
                  onClick={() => setModal(null)}
                  className="h-10 px-5 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Profile Drawer */}
      {selected && (
        <div onClick={() => setSelected(null)} className="fixed inset-0 bg-black/50 flex justify-end p-4 z-50">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm h-fit bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl"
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
                  <div>
                    <p className="text-slate-500 text-xs">Email</p>
                    <p className="font-medium mt-0.5">{selected.email}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Department</p>
                    <p className="font-medium mt-0.5">{selected.department}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Role</p>
                    <p className="font-medium mt-0.5">{selected.role}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Workload</p>
                    <p className="font-medium mt-0.5">
                      {selected.workload}% · {selected.inProgress} active tasks · {selected.status}
                    </p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setSelected(null)}
                    className="h-9 px-4 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                  >
                    Message
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="h-9 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                  >
                    Edit Member
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold">Edit Member</h2>
                  <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 text-sm cursor-pointer">
                    ✕
                  </button>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Full name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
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
                  <input type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={inputClass} />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="h-9 px-4 text-sm font-medium border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-9 px-5 text-sm font-medium bg-sky-700 hover:bg-sky-800 text-white rounded-lg cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}