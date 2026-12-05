import React from "react"

interface ActionChipProps {
  label: string
  title?: string
  active?: boolean
  onClick: () => void
}

export function ActionChip({
  label,
  title,
  active = false,
  onClick
}: ActionChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
        active
          ? "border-[#3b82f6] bg-[#1e3a8a]/60 text-[#dbeafe]"
          : "border-[#2f3646] bg-[#1b1f29] text-[#cbd5e1] hover:border-[#475569] hover:bg-[#232936]"
      }`}
    >
      {label}
    </button>
  )
}
