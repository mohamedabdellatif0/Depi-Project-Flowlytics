import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { auth, db } from '../firebase'

const workspaceInitializations = new Map()

function getDisplayName(user, preferredName) {
  return preferredName?.trim() || user.displayName || user.email?.split('@')[0] || 'Workspace owner'
}

export async function ensureOwnerWorkspace(user, preferredName) {
  const pending = workspaceInitializations.get(user.uid)
  if (pending) return pending

  const initialization = (async () => {
    const userRef = doc(db, 'users', user.uid)
    const profileSnapshot = await getDoc(userRef)
    if (profileSnapshot.exists()) {
      const profile = profileSnapshot.data()
      await setDoc(doc(db, 'userDirectory', user.uid), {
        displayName: profile.displayName || getDisplayName(user, preferredName),
        email: user.email ?? profile.email ?? '',
        updatedAt: serverTimestamp(),
      })
      return profile
    }

    const displayName = getDisplayName(user, preferredName)
    const workspaceId = user.uid
    const batch = writeBatch(db)

    batch.set(doc(db, 'workspaces', workspaceId), {
      name: `${displayName}'s Workspace`,
      ownerUid: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    batch.set(doc(db, 'workspaces', workspaceId, 'members', user.uid), {
      uid: user.uid,
      role: 'owner',
      displayName,
      email: user.email ?? '',
      createdAt: serverTimestamp(),
    })
    batch.set(userRef, {
      displayName,
      email: user.email ?? '',
      workspaceId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    batch.set(doc(db, 'userDirectory', user.uid), {
      displayName,
      email: user.email ?? '',
      updatedAt: serverTimestamp(),
    })

    await batch.commit()
    return { displayName, email: user.email ?? '', workspaceId }
  })()

  workspaceInitializations.set(user.uid, initialization)
  try {
    return await initialization
  } finally {
    workspaceInitializations.delete(user.uid)
  }
}

export async function loadWorkspaceUser(user) {
  const profileSnapshot = await getDoc(doc(db, 'users', user.uid))
  if (!profileSnapshot.exists()) {
    throw new Error('Your account profile is missing. Sign out and sign in again to set up your workspace.')
  }

  const profile = profileSnapshot.data()
  if (typeof profile.workspaceId !== 'string' || !profile.workspaceId) {
    throw new Error('Your account is not linked to a workspace.')
  }

  const membershipSnapshot = await getDoc(
    doc(db, 'workspaces', profile.workspaceId, 'members', user.uid),
  )
  if (!membershipSnapshot.exists()) {
    throw new Error('Your account is not a member of its workspace.')
  }

  return {
    uid: user.uid,
    email: user.email ?? '',
    displayName: profile.displayName || user.displayName || '',
    workspaceId: profile.workspaceId,
    role: membershipSnapshot.data().role,
  }
}

export async function signInWithEmail(email, password, rememberMe) {
  await setPersistence(
    auth,
    rememberMe ? browserLocalPersistence : browserSessionPersistence,
  )
  const credential = await signInWithEmailAndPassword(auth, email, password)
  await ensureOwnerWorkspace(credential.user)
  return credential.user
}

export async function createOwnerAccount(email, password, displayName) {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(credential.user, { displayName })
  await ensureOwnerWorkspace(credential.user, displayName)
  await updateDoc(doc(db, 'users', credential.user.uid), {
    displayName,
    updatedAt: serverTimestamp(),
  })
  return credential.user
}

export function signOutUser() {
  return signOut(auth)
}
