import { useEffect, useState } from 'react'
import { Check, Search, X } from 'lucide-react'
import Avatar from '../../../components/ui/Avatar'
import QueryState from '../../../components/ui/QueryState'
import useApi from '../../../hooks/useApi'
import { getContacts, startConversation } from '../../../services/messages'
import { getInitials } from '../../../utils/format'

export default function NewMessageModal({ onClose, onCreated }) {
  const { data: contacts, loading, error, reload } = useApi(getContacts)

  const [query, setQuery] = useState('')
  const [contactId, setContactId] = useState(null)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const filtered = (contacts ?? []).filter((c) =>
    `${c.name} ${c.email}`.toLowerCase().includes(query.toLowerCase())
  )

  const canSend = contactId !== null && text.trim().length > 0 && !sending

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canSend) return

    setSending(true)
    setSendError('')

    try {
      const conversation = await startConversation(contactId, { text: text.trim() })
      onCreated(conversation)
    } catch (err) {
      setSendError(
        err.code
          ? `${err.message} (${err.code})`
          : err.message || 'Failed to send the message',
      )
      setSending(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-md flex-col rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">New Message</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-5 text-sm font-medium text-slate-700">To</p>

        <div className="relative mt-1.5">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search registered users"
            className="h-11 w-full rounded-xl border border-line pl-10 pr-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-primary"
          />
        </div>

        <div className="mt-2 max-h-52 min-h-24 overflow-y-auto rounded-xl border border-line p-1">
          <QueryState loading={loading} error={error} onRetry={reload} className="h-24">
            {filtered.map((contact) => (
              <button
                type="button"
                key={contact.id}
                onClick={() => setContactId(contact.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-primary-soft/60 ${
                  contactId === contact.id ? 'bg-surface' : ''
                }`}
              >
                <Avatar
                  size="sm"
                  initials={getInitials(contact.name)}
                  status={contact.online ? 'online' : 'offline'}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-slate-900">{contact.name}</span>
                  <span className="block truncate text-xs text-slate-500">{contact.email}</span>
                </span>
                {contactId === contact.id && <Check size={16} className="text-primary" />}
              </button>
            ))}

            {filtered.length === 0 && (
              <p className="px-2 py-6 text-center text-sm text-slate-500">No users found</p>
            )}
          </QueryState>
        </div>

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Message
          <textarea
            rows={4}
            maxLength={5000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message..."
            className="mt-1.5 w-full resize-none rounded-xl border border-line px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-primary"
          />
        </label>

        {sendError && <p className="mt-2 text-sm text-danger">{sendError}</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-line px-4 py-2 text-sm text-slate-600 hover:bg-surface"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSend}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {sending ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  )
}