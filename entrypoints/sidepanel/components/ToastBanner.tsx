import React from "react"

interface ToastBannerProps {
  message: string
  visible: boolean
}

export function ToastBanner({ message, visible }: ToastBannerProps) {
  return (
    <div
      className={`fixed top-20 right-3 z-50 rounded-lg bg-[#16a34a] px-3 py-1.5 text-xs font-medium text-white shadow-lg transition-all duration-200 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-1.5 opacity-0"
      }`}
    >
      {message}
    </div>
  )
}
