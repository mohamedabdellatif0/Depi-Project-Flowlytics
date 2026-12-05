import { useEffect, useState } from 'react'
import useApi from './useApi'
import { getUnreadCount } from '../services/messages'

const UNREAD_EVENT = 'unread-count-change'

// صفحة Messages بتستدعيها كل ما العدد يتغير
export function publishUnreadCount(count) {
  window.dispatchEvent(new CustomEvent(UNREAD_EVENT, { detail: count }))
}

export default function useUnreadCount() {
  const { data } = useApi(getUnreadCount)
  const [latest, setLatest] = useState(null)

  useEffect(() => {
    const onChange = (e) => setLatest(e.detail)
    window.addEventListener(UNREAD_EVENT, onChange)
    return () => window.removeEventListener(UNREAD_EVENT, onChange)
  }, [])

  return latest ?? data?.count ?? 0
}