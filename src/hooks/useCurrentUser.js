import { useEffect, useState } from 'react'
import { getCurrentUser } from '../services/api'

let request

export default function useCurrentUser() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    request ??= getCurrentUser()
    request.then(setUser).catch(() => {
      request = undefined
    })
  }, [])

  return user
}