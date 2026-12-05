import { useCallback, useEffect, useRef, useState } from 'react'
import { Smile, Send } from 'lucide-react'
import Avatar from '../../../components/ui/Avatar'
import MoreMenu from '../../../components/ui/MoreMenu'
import QueryState from '../../../components/ui/QueryState'
import useApi from '../../../hooks/useApi'
import useCurrentUser from '../../../hooks/useCurrentUser'
import { getMessages, sendMessage } from '../../../services/messages'
import { clockTime, getInitials } from '../../../utils/format'

const actions = [
  'View conversation',
  'Mark as unread',
  'Mute conversation',
  'Archive conversation',
]

const emojis = [
  '😀', '😂', '😍', '😊', '😉', '😎', '🤔', '😅',
  '👍', '👏', '🙏', '💪', '🙌', '👋', '👀', '💡',
  '🎉', '🔥', '❤️', '⭐', '✅', '🚀', '😢', '😡',
]

export default function ChatWindow({ conversation, onSent }) {
  const fetchMessages = useCallback(() => getMessages(conversation.id), [conversation.id])
  const { data: messages, setData, loading, error, reload } = useApi(fetchMessages)

  const [text, setText] = useState('')
  const [emojiOpen, setEmojiOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const emojiRef = useRef(null)

  const currentUser = useCurrentUser()
  const myName = currentUser?.name ?? 'You'
  const initials = getInitials(conversation.name)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) setEmojiOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const addEmoji = (emoji) => {
    setText((t) => t + emoji)
    inputRef.current?.focus()
  }

  const send = async () => {
    const value = text.trim()
    if (!value || sending) return

    setSending(true)
    setSendError('')

    try {
      const message = await sendMessage(conversation.id, { text: value })
      setData((list) => [...(list ?? []), message])
      onSent(conversation.id, message)

      setText('')
      setEmojiOpen(false)
    } catch (err) {
      setSendError(
        err.code
          ? `${err.message} (${err.code})`
          : err.message || 'Failed to send the message',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="flex min-h-0 flex-col gap-6">
      <div className="flex items-center justify-between rounded-2xl border border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar
            initials={initials}
            size="lg"
            status={conversation.online ? 'online' : 'offline'}
          />
          <div>
            <p className="text-sm font-medium text-slate-900">{conversation.name}</p>
            <p className="text-sm text-slate-500">
              {conversation.online ? 'Active now' : 'Offline'}
            </p>
          </div>
        </div>
        <MoreMenu title="Conversation actions" items={actions} width="w-60" />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl bg-chat-bg p-6">
        <QueryState loading={loading} error={error} onRetry={reload} className="h-full min-h-40">
          <div className="space-y-8">
            {messages?.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-sm font-medium text-slate-700">No messages yet</p>
                <p className="mt-1 text-sm text-slate-500">
                  Say hi to {conversation.name} 👋
                </p>
              </div>
            )}

            {messages?.map(({ id, isMine, text, createdAt }) =>
              isMine ? (
                <div key={id} className="flex justify-end">
                  <div className="flex max-w-[70%] flex-col items-end">
                    <p className="mb-1.5 text-xs text-slate-500">
                      {myName} • {clockTime(createdAt)}
                    </p>
                    <div className="rounded-xl bg-primary px-4 py-3 text-sm text-white">
                      {text}
                    </div>
                  </div>
                </div>
              ) : (
                <div key={id} className="flex items-start gap-3">
                  <Avatar initials={initials} size="sm" />
                  <div className="max-w-[70%]">
                    <p className="mb-1.5 text-xs text-slate-500">
                      {conversation.name} • {clockTime(createdAt)}
                    </p>
                    <div className="rounded-xl bg-bubble-in px-4 py-3 text-sm text-slate-800">
                      {text}
                    </div>
                  </div>
                </div>
              )
            )}
            <div ref={bottomRef} />
          </div>
        </QueryState>
      </div>

      <div>
        <div className="flex items-center gap-6">
          <div className="flex h-14 flex-1 items-center gap-3 rounded-xl border border-line px-4">
            <input
              ref={inputRef}
              type="text"
              value={text}
              maxLength={5000}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />

            <div ref={emojiRef} className="relative">
              <button
                onClick={() => setEmojiOpen((o) => !o)}
                className="text-slate-500 hover:text-primary"
                aria-label="Emoji"
              >
                <Smile size={18} />
              </button>

              {emojiOpen && (
                <div className="absolute bottom-full right-0 z-50 mb-3 grid w-64 grid-cols-8 gap-1 rounded-2xl border border-line bg-white p-2 shadow-lg">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addEmoji(emoji)}
                      className="rounded-lg p-1 text-lg hover:bg-primary-soft"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={send}
            disabled={sending || !text.trim()}
            className="flex h-11 w-[4.5rem] shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_3px_8px_rgba(34,114,184,0.35)] transition-opacity hover:opacity-90 disabled:opacity-60"
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>

        {sendError && <p className="mt-2 text-sm text-danger">{sendError}</p>}
      </div>
    </section>
  )
}