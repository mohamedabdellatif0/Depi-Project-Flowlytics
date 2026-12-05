import useAuth from '../contexts/useAuth'

export default function useCurrentUser() {
  const { user } = useAuth()
  return user ? { ...user, id: user.uid, name: user.displayName } : null
}