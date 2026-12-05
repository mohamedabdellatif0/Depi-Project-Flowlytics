const MAX_PROJECT_TEAM_MEMBERS = 8

export default function TeamMemberPicker({
  teamMembers = [],
  selectedMemberIds = [],
  onChange,
  onRetry,
  loading = false,
  error = '',
}) {
  const availableIds = new Set(teamMembers.map((member) => member.id))
  const unavailableIds = selectedMemberIds.filter((id) => !availableIds.has(id))
  const atLimit = selectedMemberIds.length >= MAX_PROJECT_TEAM_MEMBERS

  const toggleMember = (memberId, selected) => {
    if (selected) {
      if (selectedMemberIds.length < MAX_PROJECT_TEAM_MEMBERS) {
        onChange([...selectedMemberIds, memberId])
      }
      return
    }

    onChange(selectedMemberIds.filter((id) => id !== memberId))
  }

  return (
    <fieldset className="mt-5">
      <legend className="mb-2 block text-sm font-medium text-slate-600">
        Assign team members ({selectedMemberIds.length}/{MAX_PROJECT_TEAM_MEMBERS})
      </legend>

      {loading ? (
        <p className="text-sm text-slate-500">Loading team directory...</p>
      ) : error ? (
        <div className="flex items-center gap-3">
          <p role="alert" className="text-sm text-red-600">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="text-sm font-medium text-primary underline"
            >
              Retry
            </button>
          )}
        </div>
      ) : teamMembers.length === 0 && unavailableIds.length === 0 ? (
        <p className="text-sm text-slate-500">
          No directory members yet. Add people from the Team Members page.
        </p>
      ) : (
        <div className="max-h-44 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3">
          {teamMembers.map((member) => {
            const checked = selectedMemberIds.includes(member.id)
            return (
              <label key={member.id} className="flex items-center gap-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={!checked && atLimit}
                  onChange={(event) => toggleMember(member.id, event.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{member.name}</span>
                  <span className="block truncate text-xs text-slate-500">{member.role}</span>
                </span>
              </label>
            )
          })}
          {unavailableIds.map((id) => (
            <label key={id} className="flex items-center gap-3 text-sm text-slate-500">
              <input
                type="checkbox"
                checked
                onChange={() => toggleMember(id, false)}
                className="h-4 w-4 accent-primary"
              />
              <span>Previously assigned member (no longer in directory)</span>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  )
}
