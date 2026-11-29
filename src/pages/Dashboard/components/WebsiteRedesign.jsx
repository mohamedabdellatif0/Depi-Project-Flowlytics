import { useState, useEffect } from "react";

const INITIAL_MEMBERS = [
  {
    id: 1,
    initials: "MC",
    name: "Mark Chen",
    role: "Product Manager",
    activeWork: 12,
    overdue: 5,
    status: "On Track",
    tone: "red",
    avatarBg: "#334155",
  },
  {
    id: 2,
    initials: "ED",
    name: "Emily Davis",
    role: "UX Researcher",
    activeWork: 10,
    overdue: 2,
    status: "Under Pressure",
    tone: "green",
    avatarBg: "#c2410c",
  },
  {
    id: 3,
    initials: "JS",
    name: "John Smith",
    role: "Frontend Developer",
    activeWork: 15,
    overdue: 4,
    status: "Sustained",
    tone: "green",
    avatarBg: "#0f766e",
  },
  {
    id: 4,
    initials: "LJ",
    name: "Linda Johnson",
    role: "Backend Developer",
    activeWork: 9,
    overdue: 1,
    status: "Overloaded",
    tone: "red",
    avatarBg: "#2563eb",
  },
  {
    id: 5,
    initials: "MB",
    name: "Michael Brown",
    role: "QA Specialist",
    activeWork: 20,
    overdue: 6,
    status: "Balanced",
    tone: "green",
    avatarBg: "#334155",
  },
];

const EXTRA_MEMBERS = [
  {
    id: 6,
    initials: "SA",
    name: "Sarah Ahmed",
    role: "UI Designer",
    activeWork: 8,
    overdue: 0,
    status: "On Track",
    tone: "green",
    avatarBg: "#0284c7",
  },
  {
    id: 7,
    initials: "DK",
    name: "David Kim",
    role: "DevOps Engineer",
    activeWork: 14,
    overdue: 3,
    status: "Under Pressure",
    tone: "green",
    avatarBg: "#4f46e5",
  },
];

function StatusBadge({ status, tone }) {
  const isRed = tone === "red";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ${
        isRed
          ? "bg-rose-50 text-rose-600"
          : "bg-emerald-50 text-emerald-600"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isRed ? "bg-rose-600" : "bg-emerald-500"
        }`}
      />
      {status}
    </span>
  );
}

export default function WebsiteRedesign({ onRowAction }) {
  const [seeAllOpen, setSeeAllOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMember, setSelectedMember] = useState(null);

  const allMembers = [...INITIAL_MEMBERS, ...EXTRA_MEMBERS];

  const filteredMembers = allMembers.filter((m) => {
    const matchesStatus = statusFilter === "All" || m.status === statusFilter;
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSeeAllOpen(false);
        setSelectedMember(null);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  const uniqueStatuses = ["All", ...new Set(allMembers.map((m) => m.status))];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-slate-900">Website Redesign</h3>
        <button
          type="button"
          onClick={() => setSeeAllOpen(true)}
          className="rounded-lg px-2 py-1 text-sm font-semibold text-[#1b64ab] transition-colors hover:bg-[#dce8f7]"
        >
          See All
        </button>
      </div>

      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="rounded-xl bg-slate-100/80 text-sm font-medium text-slate-500">
              <th className="rounded-l-xl px-4 py-3.5">Name</th>
              <th className="px-4 py-3.5 text-center">Active work</th>
              <th className="px-4 py-3.5 text-center">Overdue</th>
              <th className="px-4 py-3.5 text-center">Status</th>
              <th className="rounded-r-xl px-4 py-3.5 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {INITIAL_MEMBERS.map((member) => (
              <tr
                key={member.id}
                className="transition-colors hover:bg-slate-50/80"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                      style={{ backgroundColor: member.avatarBg }}
                    >
                      {member.initials}
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-slate-900">
                        {member.name}
                      </div>
                      <div className="text-sm text-slate-500">{member.role}</div>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4 text-center text-[15px] font-medium text-slate-700">
                  {member.activeWork}
                </td>

                <td className="px-4 py-4 text-center text-[15px] font-medium text-slate-700">
                  {member.overdue}
                </td>

                <td className="px-4 py-4 text-center">
                  <StatusBadge status={member.status} tone={member.tone} />
                </td>

                <td className="px-4 py-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMember(member);
                      if (onRowAction) onRowAction(member);
                    }}
                    aria-label={`Actions for ${member.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]"
                  >
                    •••
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     
      {seeAllOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
          onClick={() => setSeeAllOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Website Redesign — All Contributors
                </h4>
                <p className="text-xs text-slate-500">
                  Showing {filteredMembers.length} of {allMembers.length} team members
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSeeAllOpen(false)}
                className="rounded-lg px-2.5 py-1 text-sm text-slate-500 transition-colors hover:bg-[#dce8f7] hover:text-[#1b64ab]"
              >
                ✕
              </button>
            </div>

           
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or role..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#1b64ab] sm:max-w-xs"
              />

              <div className="flex flex-wrap gap-1.5">
                {uniqueStatuses.map((st) => {
                  const active = statusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#dce8f7] font-semibold text-[#1b64ab]"
                          : "bg-slate-100 text-slate-600 hover:bg-[#dce8f7]/60 hover:text-[#1b64ab]"
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            
            <div className="mt-4 max-h-96 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-slate-100">
              {filteredMembers.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  No matching team members found.
                </div>
              ) : (
                filteredMembers.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold text-white"
                        style={{ backgroundColor: m.avatarBg }}
                      >
                        {m.initials}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {m.name}
                        </div>
                        <div className="text-xs text-slate-500">{m.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <div className="text-[11px] text-slate-400">Active</div>
                        <div className="font-semibold text-slate-800">{m.activeWork}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-[11px] text-slate-400">Overdue</div>
                        <div className="font-semibold text-slate-800">{m.overdue}</div>
                      </div>
                      <StatusBadge status={m.status} tone={m.tone} />
                    </div>
                  </div>
                ))
              )}
            </div>

            
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSeeAllOpen(false)}
                className="rounded-xl bg-[#1b64ab] px-4 py-2 text-sm font-medium text-white hover:opacity-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900">
                {selectedMember.name}
              </h4>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-[#dce8f7] hover:text-[#1b64ab]"
              >
                ✕
              </button>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">{selectedMember.role}</p>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
                <span className="text-slate-600">Active work</span>
                <span className="font-semibold text-slate-900">
                  {selectedMember.activeWork}
                </span>
              </div>
              <div className="flex justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
                <span className="text-slate-600">Overdue</span>
                <span className="font-semibold text-slate-900">
                  {selectedMember.overdue}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
                <span className="text-slate-600">Status</span>
                <StatusBadge status={selectedMember.status} tone={selectedMember.tone} />
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="rounded-xl bg-[#1b64ab] px-4 py-2 text-xs font-medium text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}