import { useEffect, useState } from 'react'

export function useResource(load, key) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    load(key, controller.signal).then(
      data => {
        if (!controller.signal.aborted) setResult({ key, attempt, data })
      },
      error => {
        if (!controller.signal.aborted) setResult({ key, attempt, error })
      },
    )
    return () => controller.abort()
  }, [load, key, attempt])

  const current = result?.key === key && result?.attempt === attempt ? result : null
  return {
    data: current?.data,
    error: current?.error,
    loading: current === null,
    retry: () => setAttempt(value => value + 1),
  }
}
