import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../contexts/useAuth'

export default function RequireAuth() {
  const { user, loading, error } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading your workspace...
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <p className="max-w-lg text-center text-sm text-red-700" role="alert">
          {error}
        </p>
      </div>
    )
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />
}
