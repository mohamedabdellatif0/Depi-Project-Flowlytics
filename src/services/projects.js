import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase'

function projectsCollection(workspaceId) {
  if (!workspaceId) throw new Error('A workspace is required to access projects.')
  return collection(db, 'workspaces', workspaceId, 'projects')
}

function getDirectoryAssignees(assigneeIds = [], teamMembers = [], existingAssignees = []) {
  if (!Array.isArray(assigneeIds) || assigneeIds.length > 8) {
    throw new Error('A project can have up to 8 assigned team members.')
  }

  const uniqueIds = new Set()
  return assigneeIds.map((memberId) => {
    if (typeof memberId !== 'string' || uniqueIds.has(memberId)) {
      throw new Error('Project assignees must be unique team directory entries.')
    }
    uniqueIds.add(memberId)

    const member = teamMembers.find((teamMember) => teamMember.id === memberId)
    if (member) {
      return {
        directoryId: member.id,
        name: member.name,
        initials: member.initials,
        color: 'bg-primary',
      }
    }

    const existing = existingAssignees.find(
      (assignee) => assignee.directoryId === memberId,
    )
    if (existing) return existing

    throw new Error('A selected team member is no longer available.')
  })
}

export function subscribeToProjects(workspaceId, onProjects, onError) {
  const projectsQuery = query(
    projectsCollection(workspaceId),
    orderBy('createdAt', 'desc'),
  )

  return onSnapshot(
    projectsQuery,
    (snapshot) => {
      onProjects(snapshot.docs.map((projectDocument) => ({
        ...projectDocument.data(),
        id: projectDocument.id,
      })))
    },
    onError,
  )
}

export async function createProject(workspaceId, user, input, teamMembers = []) {
  const owner = user.displayName || user.email
  const initials = owner
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const project = {
    name: input.name.trim(),
    description: input.description.trim(),
    owner,
    ownerUid: user.uid,
    assignees: [
      { uid: user.uid, name: owner, initials, color: 'bg-primary' },
      ...getDirectoryAssignees(input.assigneeIds, teamMembers),
    ],
    status: input.status,
    priority: input.priority || 'Medium',
    progress: Number(input.progress),
    startDate: input.startDate,
    dueDate: input.dueDate,
    archived: false,
    createdBy: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }

  const document = await addDoc(projectsCollection(workspaceId), project)
  return document.id
}

export function updateProject(workspaceId, project, teamMembers = []) {
  const creatorAssignee = project.assignees?.find(
    (assignee) => assignee.uid === project.ownerUid,
  )

  return updateDoc(doc(db, 'workspaces', workspaceId, 'projects', project.id), {
    description: project.description.trim(),
    status: project.status,
    progress: Number(project.progress),
    startDate: project.startDate,
    dueDate: project.dueDate,
    assignees: [
      creatorAssignee || {
        uid: project.ownerUid,
        name: project.owner,
        initials: project.owner
          .split(/\s+/)
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        color: 'bg-primary',
      },
      ...getDirectoryAssignees(
        project.assigneeIds,
        teamMembers,
        project.assignees ?? [],
      ),
    ],
    updatedAt: serverTimestamp(),
  })
}

export function deleteProject(workspaceId, projectId) {
  return deleteDoc(doc(db, 'workspaces', workspaceId, 'projects', projectId))
}
