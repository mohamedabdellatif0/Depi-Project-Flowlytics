import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, updateDoc, writeBatch } from 'firebase/firestore'
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { auth, db, storage } from '../firebase'

function getCurrentUser() {
  if (!auth.currentUser) throw new Error('You must be logged in.')
  return auth.currentUser
}

function getUserDocument(user) {
  return doc(db, 'users', user.uid)
}

export async function getSettingsProfile() {
  const user = getCurrentUser()
  const snapshot = await getDoc(getUserDocument(user))
  const profile = snapshot.exists() ? snapshot.data() : {}

  return {
    name: profile.displayName || user.displayName || '',
    email: user.email || '',
    phone: profile.phone || '',
    job: profile.jobTitle || '',
    photo: profile.photoPath || user.photoURL || null,
  }
}

export async function saveSettingsProfile(profile) {
  const user = getCurrentUser()
  const name = profile.name.trim()

  if (!name) throw new Error('Full name is required.')

  const batch = writeBatch(db)
  batch.update(getUserDocument(user), {
    displayName: name,
    phone: profile.phone.trim(),
    jobTitle: profile.job.trim(),
    photoPath: profile.photo || '',
    updatedAt: serverTimestamp(),
  })
  batch.update(doc(db, 'userDirectory', user.uid), {
    displayName: name,
    updatedAt: serverTimestamp(),
  })
  await batch.commit()

  await updateProfile(user, {
    displayName: name,
    photoURL: profile.photo || null,
  })
}

export async function uploadProfilePhoto(file) {
  const user = getCurrentUser()

  if (!file.type.startsWith('image/')) {
    throw new Error('Please select a valid image.')
  }
  if (file.size > 1024 * 1024) {
    throw new Error('Image size must be less than 1 MB.')
  }

  const photoRef = ref(storage, `profilePhotos/${user.uid}/profile`)
  await uploadBytes(photoRef, file, { contentType: file.type })
  return getDownloadURL(photoRef)
}

export async function getSettingsPreferences() {
  const user = getCurrentUser()
  const snapshot = await getDoc(getUserDocument(user))
  return snapshot.exists() ? snapshot.data().preferences || null : null
}

export async function saveSettingsPreferences(preferences) {
  const user = getCurrentUser()

  await updateDoc(getUserDocument(user), {
    preferences,
    updatedAt: serverTimestamp(),
  })
}

export async function changeUserPassword(currentPassword, newPassword) {
  const user = getCurrentUser()

  if (!user.email) throw new Error('Your account does not have an email address.')
  if (newPassword.length < 8) {
    throw new Error('New password must be at least 8 characters.')
  }

  const credential = EmailAuthProvider.credential(user.email, currentPassword)
  await reauthenticateWithCredential(user, credential)
  await updatePassword(user, newPassword)
}

export async function removeProfilePhoto() {
  const user = getCurrentUser()
  try {
    await deleteObject(ref(storage, `profilePhotos/${user.uid}/profile`))
  } catch (error) {
    if (error.code !== 'storage/object-not-found') throw error
  }
}
