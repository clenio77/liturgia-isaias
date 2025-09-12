import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error' | 'info'
  duration?: number
}

export function Toast({ message, type, duration = 3000 }: ToastProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration])

  if (!show) return null

  return (
    <div
      className={cn(
        'fixed bottom-4 right-4 p-4 rounded-md shadow-lg z-50',
        type === 'success' && 'bg-green-500 text-white',
        type === 'error' && 'bg-red-500 text-white',
        type === 'info' && 'bg-blue-500 text-white'
      )}
    >
      {message}
    </div>
  )
}