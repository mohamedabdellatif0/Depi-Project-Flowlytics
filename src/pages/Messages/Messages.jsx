import { useEffect, useState } from 'react'
import { MessageSquarePlus } from 'lucide-react'
import Header from '../../components/layout/Header'
import { publishUnreadCount } from '../../hooks/useUnreadCount'
import useApi from '../../hooks/useApi'
import {
  getConversations,
  markConversationAsRead,
} from '../../services/messages'
import RecentMessages from './components/RecentMessages'
import ChatWindow from './components/ChatWindow'
import NewMessageModal from './components/NewMessageModal'

export default function Messages() {
  const { data, setData, loading, error, reload } = useApi(getConversations)
  const [selectedId, setSelectedId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [chatVersion, setChatVersion] = useState(0)

  const conversations = data ?? []
  const selected = conversations.find((c) => c.id === selectedId) ?? conversations[0]

  useEffect(() => {
    if (data) publishUnreadCount(data.reduce((sum, c) => sum + c.unread, 0))
  }, [data])
  

  const handleSelect = async (id) => {
    setSelectedId(id)
    setData((list) => list.map((c) => (c.id === id ? { ...c, unread: 0 } : c)))

    try {
      await markConversationAsRead(id)
    } catch (error) {
      console.error('Failed to mark conversation as read:', error)
    }
  }

  const handleCreated = (conversation) => {
    setData((list) => [{ ...conversation, unread: 0 }, ...(list ?? []).filter((c) => c.id !== conversation.id)])
    setSelectedId(conversation.id)
    setChatVersion((v) => v + 1)
    setModalOpen(false)
  }

  const handleSent = (conversationId, message) => {
    setData((list) => {
      const target = list.find((c) => c.id === conversationId)
      const updated = {
        ...target,
        lastMessage: {
          text: message.text,
          createdAt: message.createdAt,
        },
      }
      return [updated, ...list.filter((c) => c.id !== conversationId)]
    })
  }

  return (
    <div className="flex h-[calc(100vh-3rem)] flex-col">
      <Header title="Messages" subtitle="Message registered Flowlytics users" />

      <div className="grid min-h-0 flex-1 gap-6 lg:grid-cols-[1fr_1.85fr]">
        <RecentMessages
          conversations={conversations}
          selectedId={selected?.id}
          onSelect={handleSelect}
          onNewMessage={() => setModalOpen(true)}
          loading={loading}
          error={error}
          onRetry={reload}
        />

        {loading ? (
          <div className="animate-pulse rounded-2xl bg-surface" />
        ) : selected ? (
          <ChatWindow key={`${selected.id}-${chatVersion}`} conversation={selected} onSent={handleSent} />
        ) : (
          <section className="flex flex-col items-center justify-center rounded-2xl border border-line px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
              <MessageSquarePlus size={28} />
            </span>
            <h3 className="mt-4 text-lg font-medium text-slate-900">No messages yet</h3>
            <p className="mt-1 text-sm text-slate-500">
              Start a conversation with a registered user
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
              New message
            </button>
          </section>
        )}
      </div>

      {modalOpen && (
        <NewMessageModal onClose={() => setModalOpen(false)} onCreated={handleCreated} />
      )}
    </div>
  )
}