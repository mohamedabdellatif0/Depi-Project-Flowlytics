import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import logoIcon from '../../assets/flowlytics-logo 2.png'
import useAuth from '../../contexts/useAuth'

const REDIRECT_AFTER = 5

export default function Logout() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(REDIRECT_AFTER)

  useEffect(() => {
    let active = true
    signOut()
      .then(() => {
        if (active) setDone(true)
      })
      .catch((signOutError) => {
        if (active) setError(signOutError.message || 'Unable to sign out.')
      })
    return () => {
      active = false
    }
  }, [signOut])

  useEffect(() => {
    if (!done) return
    if (seconds === 0) {
      navigate('/login', { replace: true })
      return
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [done, seconds, navigate])

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-4">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex items-center justify-center gap-3">
          <img src={logoIcon} alt="" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold text-primary">Flowlytics</span>
        </div>

        {error ? (
          <>
            <h1 className="mt-4 text-xl font-semibold text-slate-900">Sign out failed</h1>
            <p className="mt-2 text-sm text-red-600" role="alert">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Try again
            </button>
          </>
        ) : done ? (
          <>
            <CheckCircle2 className="mx-auto text-emerald-600" size={48} />
            <h1 className="mt-4 text-xl font-semibold text-slate-900">You have been signed out</h1>
            <p className="mt-2 text-sm text-slate-500">
              Thanks for using Flowlytics. Going back to the login page in {seconds}s...
            </p>
            <button
              onClick={() => navigate('/login', { replace: true })}
              className="mt-6 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Sign in again
            </button>
          </>
        ) : (
          <>
            <Loader2 className="mx-auto animate-spin text-primary" size={48} />
            <h1 className="mt-4 text-xl font-semibold text-slate-900">Signing you out...</h1>
            <p className="mt-2 text-sm text-slate-500">Please wait a moment.</p>
          </>
        )}
      </div>
    </div>
  )
}
