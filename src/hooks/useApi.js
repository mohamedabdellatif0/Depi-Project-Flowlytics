import { useCallback, useEffect, useState } from 'react'

export default function useApi(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    fetcher()
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: null })
      })
      .catch((err) => {
        if (!ignore) {
          const errorMessage = err.code
            ? `${err.message} (${err.code})`
            : err.message || 'Something went wrong'
          setState({ data: null, loading: false, error: errorMessage })
        }
      })

    return () => {
      ignore = true
    }
  }, [fetcher, attempt])

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }))
    setAttempt((n) => n + 1)
  }, [])

  const setData = useCallback((updater) => {
    setState((s) => ({
      ...s,
      data: typeof updater === 'function' ? updater(s.data) : updater,
    }))
  }, [])

  return { data: state.data, setData, loading: state.loading, error: state.error, reload }
}