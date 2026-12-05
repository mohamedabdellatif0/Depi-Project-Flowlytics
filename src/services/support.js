import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { auth, db } from '../firebase'

export async function createSupportRequest(subject, message) {
  const user = auth.currentUser
  if (!user) throw new Error('Please log in before sending a support request.')

  const trimmedSubject = subject.trim()
  const trimmedMessage = message.trim()

  if (!trimmedSubject || !trimmedMessage) {
    throw new Error('Please complete all fields.')
  }
  if (trimmedSubject.length > 100 || trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
    throw new Error('Use a subject up to 100 characters and a message between 10 and 2,000 characters.')
  }

  const ticket = {
    userId: user.uid,
    userName: user.displayName || '',
    userEmail: user.email || '',
    subject: trimmedSubject,
    message: trimmedMessage,
    status: 'Open',
    createdAt: serverTimestamp(),
  }

  const result = await addDoc(
    collection(db, 'users', user.uid, 'supportTickets'),
    ticket,
  )

  return { id: result.id, ...ticket }
}
