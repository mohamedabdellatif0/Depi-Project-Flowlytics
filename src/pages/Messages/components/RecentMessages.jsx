import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import Avatar from '../../../components/ui/Avatar'
import QueryState from '../../../components/ui/QueryState'
import { getInitials, timeAgo } from '../../../utils/format'

export default function RecentMessages({
  conversations,
  selectedId,
  onSelect,
  loading,
  error,
  onRetry,
  onNewMessage,
}) {
  const [query, setQuery] = useState('')

  const filtered = conversations.filter((c) =>
    `${c.name} ${c.lastMessage.text}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section className="flex min-h-0 flex-col rounded-2xl border border-line p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-medium text-slate-900">Recent Messages</h2>
        <button
          onClick={onNewMessage}
          className="flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus size={16} />
          New
        </button>
      </div>

      <div className="relative mt-6">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search messages"
          className="h-12 w-full rounded-xl border border-line pl-11 pr-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-primary"
        />
      </div>

      <div className="-mx-2 mt-4 min-h-0 flex-1 overflow-y-auto">
        <QueryState loading={loading} error={error} onRetry={onRetry} className="mx-2 h-48">
          <ul>
            {filtered.map(({ id, name, online, unread, lastMessage }) => (
              <li key={id}>
                <button
                  onClick={() => onSelect(id)}
                  className={`flex w-full items-stretch gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-primary-soft/60 ${
                    selectedId === id ? 'bg-surface' : ''
                  }`}
                >
                  <div className="flex items-center">
                    <Avatar
                      initials={getInitials(name)}
                      status={online ? 'online' : 'offline'}
                    />
                  </div>

                  <div className="min-w-0 flex-1 self-center">
                    <p className="truncate text-base text-slate-900">{name}</p>
                    <p className="mt-0.5 truncate text-sm text-slate-500">
                      {lastMessage.text}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end justify-between py-0.5">
                    <span className="text-xs text-slate-500">
                      {timeAgo(lastMessage.createdAt)}
                    </span>
                    {unread > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-white">
                        {unread}
                      </span>
                    )}
                  </div>
                </button>
              </li>
            ))}

            {filtered.length === 0 && (
              <li className="px-2 py-6 text-center text-sm text-slate-500">
                {conversations.length === 0 ? 'No conversations yet' : 'No messages found'}
              </li>
            )}
          </ul>
        </QueryState>
      </div>
    </section>
  )
}