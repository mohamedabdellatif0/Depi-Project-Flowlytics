import { useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import AuthContext from './authContext'
import {
  createOwnerAccount,
  ensureOwnerWorkspace,
  loadWorkspaceUser,
  signInWithEmail,
  signOutUser,
} from '../services/firebaseAuth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true)
      setError('')

      if (!firebaseUser) {
        if (active) {
          setUser(null)
          setLoading(false)
        }
        return
      }

      try {
        await ensureOwnerWorkspace(firebaseUser)
        const workspaceUser = await loadWorkspaceUser(firebaseUser)
        if (active && auth.currentUser?.uid === firebaseUser.uid) {
          setUser(workspaceUser)
        }
      } catch (authError) {
        if (active && auth.currentUser?.uid === firebaseUser.uid) {
          setUser(null)
          setError(authError.message || 'Unable to load your account.')
        }
      } finally {
        if (active && auth.currentUser?.uid === firebaseUser.uid) {
          setLoading(false)
        }
      }
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      error,
      async signIn(email, password, rememberMe) {
        setError('')
        try {
          const firebaseUser = await signInWithEmail(email, password, rememberMe)
          setUser(await loadWorkspaceUser(firebaseUser))
        } catch (authError) {
          setError(authError.message || 'Unable to sign in.')
          throw authError
        }
      },
      async signUp(email, password, displayName) {
        setError('')
        try {
          const firebaseUser = await createOwnerAccount(email, password, displayName)
          setUser(await loadWorkspaceUser(firebaseUser))
        } catch (authError) {
          setError(authError.message || 'Unable to create your account.')
          throw authError
        }
      },
      signOut: signOutUser,
    }),
    [user, loading, error],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
