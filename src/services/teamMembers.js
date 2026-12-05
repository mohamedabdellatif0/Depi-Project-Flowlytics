import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase'

function directoryCollection(workspaceId) {
  if (!workspaceId) throw new Error('A workspace is required to access team members.')
  return collection(db, 'workspaces', workspaceId, 'teamDirectory')
}

function privateDirectoryCollection(workspaceId) {
  if (!workspaceId) throw new Error('A workspace is required to access team member details.')
  return collection(db, 'workspaces', workspaceId, 'teamDirectoryPrivate')
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function subscribeToTeamMembers(workspaceId, onMembers, onError) {
  return onSnapshot(
    query(directoryCollection(workspaceId), orderBy('name')),
    (snapshot) => {
      onMembers(snapshot.docs.map((member) => ({
        ...member.data(),
        id: member.id,
      })))
    },
    onError,
  )
}

export function subscribeToTeamMemberEmails(workspaceId, onEmails, onError) {
  return onSnapshot(
    privateDirectoryCollection(workspaceId),
    (snapshot) => {
      onEmails(Object.fromEntries(
        snapshot.docs.map((member) => [member.id, member.data().email]),
      ))
    },
    onError,
  )
}

export async function createTeamMember(workspaceId, user, input) {
  const name = input.name.trim()
  const email = input.email.trim().toLowerCase()
  if (!name || !email) throw new Error('A name and email are required.')

  const memberRef = doc(directoryCollection(workspaceId))
  const privateRef = doc(privateDirectoryCollection(workspaceId), memberRef.id)
  const timestamp = serverTimestamp()
  const batch = writeBatch(db)

  batch.set(memberRef, {
    name,
    initials: getInitials(name),
    department: input.department || 'Design',
    role: input.role || 'Product Designer',
    createdBy: user.uid,
    createdAt: timestamp,
    updatedAt: timestamp,
  })
  batch.set(privateRef, {
    email,
    createdBy: user.uid,
    createdAt: timestamp,
    updatedAt: timestamp,
  })

  await batch.commit()
  return memberRef.id
}

export async function updateTeamMember(workspaceId, memberId, input) {
  const name = input.name.trim()
  const email = input.email.trim().toLowerCase()
  if (!name || !email) throw new Error('A name and email are required.')

  const batch = writeBatch(db)
  batch.update(doc(directoryCollection(workspaceId), memberId), {
    name,
    initials: getInitials(name),
    department: input.department,
    role: input.role,
    updatedAt: serverTimestamp(),
  })
  batch.update(doc(privateDirectoryCollection(workspaceId), memberId), {
    email,
    updatedAt: serverTimestamp(),
  })

  await batch.commit()
}

export async function deleteTeamMember(workspaceId, memberId) {
  const batch = writeBatch(db)
  batch.delete(doc(directoryCollection(workspaceId), memberId))
  batch.delete(doc(privateDirectoryCollection(workspaceId), memberId))
  await batch.commit()
}
