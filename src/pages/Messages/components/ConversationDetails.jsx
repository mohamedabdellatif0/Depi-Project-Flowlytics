import { useEffect } from 'react'
import { X } from 'lucide-react'
import Avatar from '../../../components/ui/Avatar'
import { getInitials } from '../../../utils/format'

export default function ConversationDetails({ conversation, messageCount, onClose }) {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onEsc)
    return () => document.removeEventListener('keydown', onEsc)
  }, [onClose])

  const rows = [
    ['Email', conversation.email ?? '—'],
    ['Status', conversation.online ? 'Active now' : 'Offline'],
    ['Messages', messageCount],
    ['Notifications', conversation.muted ? 'Muted' : 'On'],
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-medium text-slate-900">Conversation details</h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-primary"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-5 flex items-center gap-3">
          <Avatar
            initials={getInitials(conversation.name)}
            size="lg"
            status={conversation.online ? 'online' : 'offline'}
          />
          <p className="text-base font-medium text-slate-900">{conversation.name}</p>
        </div>

        <dl className="divide-y divide-line text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between py-2.5">
              <dt className="text-slate-500">{label}</dt>
              <dd className="text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}