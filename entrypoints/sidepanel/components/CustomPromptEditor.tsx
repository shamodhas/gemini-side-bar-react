import React, { useEffect, useState } from "react"

interface CustomPromptEditorProps {
  initialValue: string
  placeholder?: string
  onSave: (value: string) => boolean
  onClose?: () => void
}

export function CustomPromptEditor({
  initialValue,
  placeholder = "Enter custom instruction...",
  onSave,
  onClose
}: CustomPromptEditorProps) {
  const [draft, setDraft] = useState(initialValue)

  useEffect(() => {
    setDraft(initialValue)
  }, [initialValue])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSave(draft)) {
      onClose?.()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-1.5 border-b border-[#262b36] bg-[#161a22] px-2.5 py-1.5"
    >
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded-md border border-[#323949] bg-[#0f1115] px-2 py-1 text-[11px] text-[#e4e7ec] outline-none focus:border-[#3b82f6]"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-md border border-[#3b82f6] bg-[#2563eb] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#1d4ed8]"
      >
        Save
      </button>
    </form>
  )
}
