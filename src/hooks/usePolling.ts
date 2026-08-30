import { useCallback, useEffect, useRef, useState } from 'react'

type PollingResult<T> = {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

function extractError(err: unknown): string {
  const message = (err as { response?: { data?: { error?: string } } })?.response?.data?.error
  return message || 'Failed to load data'
}

export function usePolling<T>(
  fetcher: () => Promise<T>,
  intervalMs: number,
  deps: unknown[] = [],
): PollingResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const load = useCallback(async () => {
    try {
      const result = await fetcherRef.current()
      setData(result)
      setError(null)
    } catch (err) {
      setError(extractError(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setLoading(true)
    void load()
    if (intervalMs <= 0) return
    const id = setInterval(load, intervalMs)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load, intervalMs, ...deps])

  return { data, loading, error, refetch: load }
}
