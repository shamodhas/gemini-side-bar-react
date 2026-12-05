import { useEffect, useRef, useState } from "react"

export function useToast(durationMs = 2200) {
  const [message, setMessage] = useState("")
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<number | null>(null)

  const notify = (nextMessage: string) => {
    setMessage(nextMessage)
    setVisible(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setVisible(false), durationMs)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return { message, visible, notify }
}
