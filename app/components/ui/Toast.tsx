'use client'

import { CheckCircle, Close, Error, Info, Warning } from '@mui/icons-material'
import { useEffect, useState } from 'react'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

// Toast event emitter
let toastEmitter: ((message: string, variant: ToastVariant) => void) | null =
  null

export function showToast(message: string, variant: ToastVariant = 'info') {
  if (toastEmitter) {
    toastEmitter(message, variant)
  }
}

interface ToastProps {
  message: string
  variant?: ToastVariant
  duration?: number
  onClose?: () => void
  isOpen?: boolean
}

const variantConfig = {
  success: {
    bg: 'bg-[#E6F2EC]',
    border: 'border-[#2F6F4E]',
    text: 'text-[#2F6F4E]',
    icon: CheckCircle,
  },
  error: {
    bg: 'bg-[#FEE2E2]',
    border: 'border-[#DC2626]',
    text: 'text-[#DC2626]',
    icon: Error,
  },
  warning: {
    bg: 'bg-[#FFF7ED]',
    border: 'border-[#B45309]',
    text: 'text-[#B45309]',
    icon: Warning,
  },
  info: {
    bg: 'bg-[#DBEAFE]',
    border: 'border-[#0284C7]',
    text: 'text-[#0284C7]',
    icon: Info,
  },
}

export function Toast({
  message,
  variant = 'success',
  duration = 4000,
  onClose,
  isOpen = true,
}: ToastProps) {
  const [show, setShow] = useState(isOpen)

  useEffect(() => {
    setShow(isOpen)

    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        setShow(false)
        onClose?.()
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isOpen, duration, onClose])

  const config = variantConfig[variant]
  const IconComponent = config.icon

  return (
    <div
      className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ease-out ${
        show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div
        className={`${config.bg} ${config.border} ${config.text} rounded-xl border-2 px-4 py-3 shadow-lg flex items-start gap-3 min-w-max max-w-sm`}
      >
        <IconComponent className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-semibold text-sm">{message}</p>
        </div>
        <button
          onClick={() => {
            setShow(false)
            onClose?.()
          }}
          className="flex-shrink-0 ml-2"
          aria-label="Close toast"
        >
          <Close className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
