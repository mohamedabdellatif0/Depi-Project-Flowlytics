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

const taskStatuses = ['To Do', 'In Progress', 'Completed']
const taskPriorities = ['High', 'Medium', 'Low']

function tasksCollection(workspaceId) {
  if (!workspaceId) throw new Error('A workspace is required to access tasks.')
  return collection(db, 'workspaces', workspaceId, 'tasks')
}

function getTaskFields(task) {
  const title = task.title.trim()
  const assignee = task.assignee.trim()
  const projectId = task.projectId?.trim()
  const progress = Number(task.progress)

  if (!title || !assignee || !projectId) {
    throw new Error('A task title, assignee, and project are required.')
  }
  if (!taskStatuses.includes(task.status)) {
    throw new Error('Select a valid task status.')
  }
  if (!taskPriorities.includes(task.priority)) {
    throw new Error('Select a valid task priority.')
  }
  if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
    throw new Error('Task progress must be between 0 and 100.')
  }

  return {
    title,
    description: task.description.trim(),
    assignee,
    projectId,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate || '',
    progress: task.status === 'Completed' ? 100 : progress,
  }
}

export function subscribeToTasks(workspaceId, onTasks, onError) {
  return onSnapshot(
    query(tasksCollection(workspaceId), orderBy('createdAt', 'desc')),
    (snapshot) => {
      const tasks = snapshot.docs.map((taskDocument) => ({
        ...taskDocument.data(),
        id: taskDocument.id,
      }))
      onTasks(tasks)
    },
    onError,
  )
}

export async function addTask(workspaceId, user, task) {
  if (!user?.uid) throw new Error('Sign in to create a task.')

  const taskDocument = await addDoc(tasksCollection(workspaceId), {
    ...getTaskFields(task),
    createdBy: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return taskDocument.id
}

export function updateTask(workspaceId, taskId, task) {
  return updateDoc(doc(db, 'workspaces', workspaceId, 'tasks', taskId), {
    ...getTaskFields(task),
    updatedAt: serverTimestamp(),
  })
}

export function deleteTask(workspaceId, taskId) {
  if (!workspaceId) throw new Error('A workspace is required to delete a task.')
  return deleteDoc(doc(db, 'workspaces', workspaceId, 'tasks', taskId))
}
