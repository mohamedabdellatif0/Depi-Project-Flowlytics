import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { auth, db } from '../firebase'

function getCurrentUser() {
  if (!auth.currentUser) throw new Error('You must be logged in.')
  return auth.currentUser
}

function formatDate(value) {
  if (!value) return new Date().toISOString()
  return value.toDate ? value.toDate().toISOString() : new Date(value).toISOString()
}

function getConversationId(uid1, uid2) {
  return [uid1, uid2].sort().join('_')
}

function addErrorContext(context, error) {
  const contextualError = new Error(`${context}: ${error.message}`, { cause: error })
  if (error.code) contextualError.code = error.code
  return contextualError
}

export async function getContacts() {
  const user = getCurrentUser()
  const snapshot = await getDocs(collection(db, 'userDirectory'))

  return snapshot.docs
    .filter((contact) => contact.id !== user.uid)
    .map((contact) => ({
      id: contact.id,
      name: contact.data().displayName,
      email: contact.data().email,
      online: false,
    }))
    .sort((left, right) => left.name.localeCompare(right.name))
}

export async function getConversations() {
  const user = getCurrentUser()
  const conversationsQuery = query(
    collection(db, 'conversations'),
    where('participants', 'array-contains', user.uid),
  )
  let snapshot
  try {
    snapshot = await getDocs(conversationsQuery)
  } catch (error) {
    throw addErrorContext('Loading conversations was denied', error)
  }

  let conversations
  try {
    conversations = await Promise.all(
      snapshot.docs.map(async (conversationDocument) => {
        const data = conversationDocument.data()
        const otherUid = data.participants.find((uid) => uid !== user.uid)
        const contactSnapshot = await getDoc(doc(db, 'userDirectory', otherUid))
        const contact = contactSnapshot.exists() ? contactSnapshot.data() : {}

        return {
          id: conversationDocument.id,
          name: contact.displayName || 'Unknown User',
          email: contact.email || '',
          online: false,
          unread: data.unreadCounts?.[user.uid] || 0,
          lastMessage: {
            text: data.lastMessage?.text || '',
            createdAt: formatDate(data.lastMessage?.createdAt),
          },
        }
      }),
    )
  } catch (error) {
    throw addErrorContext('Reading a conversation contact was denied', error)
  }

  return conversations.sort(
    (left, right) =>
      new Date(right.lastMessage.createdAt) - new Date(left.lastMessage.createdAt),
  )
}

export async function getMessages(conversationId) {
  const user = getCurrentUser()
  let conversationSnapshot
  try {
    conversationSnapshot = await getDoc(doc(db, 'conversations', conversationId))
  } catch (error) {
    throw addErrorContext('Reading this conversation was denied', error)
  }

  if (
    !conversationSnapshot.exists()
    || !conversationSnapshot.data().participants.includes(user.uid)
  ) {
    throw new Error('Conversation not found or access denied.')
  }

  const messagesQuery = query(
    collection(db, 'conversations', conversationId, 'messages'),
    orderBy('createdAt', 'asc'),
  )
  let snapshot
  try {
    snapshot = await getDocs(messagesQuery)
  } catch (error) {
    throw addErrorContext('Loading this conversation messages was denied', error)
  }

  return snapshot.docs.map((messageDocument) => {
    const data = messageDocument.data()
    return {
      id: messageDocument.id,
      isMine: data.senderId === user.uid,
      text: data.text || (
        data.attachments?.length
          ? 'Attachment unavailable in text-only chat.'
          : ''
      ),
      createdAt: formatDate(data.createdAt),
    }
  })
}

export async function sendMessage(conversationId, { text }) {
  const user = getCurrentUser()
  const messageText = text.trim()
  if (!messageText) {
    throw new Error('Write a message before sending.')
  }
  if (messageText.length > 5000) {
    throw new Error('Messages must be 5,000 characters or fewer.')
  }

  const conversationRef = doc(db, 'conversations', conversationId)
  let conversationSnapshot
  try {
    conversationSnapshot = await getDoc(conversationRef)
  } catch (error) {
    throw addErrorContext('Checking the conversation before sending was denied', error)
  }
  const conversation = conversationSnapshot.data()

  if (
    !conversationSnapshot.exists()
    || !conversation.participants.includes(user.uid)
  ) {
    throw new Error('Conversation not found or access denied.')
  }

  const otherUid = conversation.participants.find((uid) => uid !== user.uid)
  const messageRef = doc(collection(db, 'conversations', conversationId, 'messages'))
  const batch = writeBatch(db)
  const previewText = messageText

  batch.set(messageRef, {
    senderId: user.uid,
    text: messageText,
    previewText,
    attachments: [],
    readBy: [user.uid],
    createdAt: serverTimestamp(),
  })
  batch.update(conversationRef, {
    lastMessage: {
      text: previewText,
      senderId: user.uid,
      createdAt: serverTimestamp(),
      messageId: messageRef.id,
    },
    updatedAt: serverTimestamp(),
    [`unreadCounts.${otherUid}`]: increment(1),
  })

  try {
    await batch.commit()
  } catch (error) {
    throw addErrorContext('Saving the message and conversation preview was denied', error)
  }

  return {
    id: messageRef.id,
    isMine: true,
    text: messageText,
    createdAt: new Date().toISOString(),
  }
}

export async function startConversation(contactId, { text }) {
  const user = getCurrentUser()
  if (contactId === user.uid) throw new Error('You cannot message yourself.')

  let contactSnapshot
  try {
    contactSnapshot = await getDoc(doc(db, 'userDirectory', contactId))
  } catch (error) {
    throw addErrorContext('Reading the selected contact was denied', error)
  }
  if (!contactSnapshot.exists()) throw new Error('This user is no longer available.')

  const conversations = await getConversations()
  const existing = conversations.find((conversation) =>
    conversation.id === getConversationId(user.uid, contactId),
  )
  const conversationId = existing?.id || getConversationId(user.uid, contactId)

  if (!existing) {
    const participants = [user.uid, contactId].sort()
    try {
      await setDoc(doc(db, 'conversations', conversationId), {
        participants,
        unreadCounts: {
          [participants[0]]: 0,
          [participants[1]]: 0,
        },
        lastMessage: {
          text: '',
          senderId: user.uid,
          createdAt: serverTimestamp(),
          messageId: '',
        },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    } catch (error) {
      throw addErrorContext('Creating the conversation was denied', error)
    }
  }

  const message = await sendMessage(conversationId, { text })
  const contact = contactSnapshot.data()

  return {
    id: conversationId,
    name: contact.displayName || 'Unknown User',
    email: contact.email || '',
    online: false,
    unread: 0,
    lastMessage: {
      text: message.text,
      createdAt: message.createdAt,
    },
  }
}

export async function markConversationAsRead(conversationId) {
  const user = getCurrentUser()
  const conversationRef = doc(db, 'conversations', conversationId)
  const snapshot = await getDoc(conversationRef)

  if (!snapshot.exists() || !snapshot.data().participants.includes(user.uid)) {
    throw new Error('Conversation not found or access denied.')
  }

  await updateDoc(conversationRef, {
    [`unreadCounts.${user.uid}`]: 0,
  })
}

export async function getUnreadCount() {
  const conversations = await getConversations()
  return {
    count: conversations.reduce((sum, conversation) => sum + conversation.unread, 0),
  }
}
