import React, { useEffect, useState } from "react"

interface PromptBarProps {
  customPrompt: string
  onSummarize: () => void
  onPageContext: () => void
  onCustomUse: () => void
  onCustomSave: (prompt: string) => boolean
}

const CHIP_CLASS =
  "cursor-pointer whitespace-nowrap rounded-full border border-[#2d3444] bg-[#1e232e] px-2.5 py-0.5 text-[11px] text-[#cbd5e1] hover:border-[#4f6bed] hover:bg-[#283040] hover:text-white"

export function PromptBar({
  customPrompt,
  onSummarize,
  onPageContext,
  onCustomUse,
  onCustomSave
}: PromptBarProps) {
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [draft, setDraft] = useState(customPrompt)

  useEffect(() => {
    setDraft(customPrompt)
  }, [customPrompt])

  const handleSave = () => {
    if (onCustomSave(draft)) {
      setIsEditorOpen(false)
    }
  }

  return (
    <>
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#262b36] bg-[#13161c] px-2.5 py-1.5">
        <button type="button" onClick={onSummarize} className={CHIP_CLASS}>
          Summarize
        </button>
        <button type="button" onClick={onPageContext} className={CHIP_CLASS}>
          Page Context
        </button>
        <button
          type="button"
          onClick={onCustomUse}
          className={CHIP_CLASS}
          title="Use saved custom prompt"
        >
          Custom
        </button>
        <button
          type="button"
          onClick={() => setIsEditorOpen((prev) => !prev)}
          className={CHIP_CLASS}
          title="Set custom prompt"
        >
          + Set Prompt
        </button>
      </div>

      {isEditorOpen && (
        <div className="flex items-center gap-1.5 border-b border-[#262b36] bg-[#161a22] px-2.5 py-1.5">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Enter custom instruction..."
            className="flex-1 rounded-md border border-[#323949] bg-[#0f1115] px-2 py-1 text-[11px] text-[#e4e7ec] outline-none focus:border-[#3b82f6]"
          />
          <button
            type="button"
            onClick={handleSave}
            className="cursor-pointer rounded-md border border-[#3b82f6] bg-[#2563eb] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#1d4ed8]"
          >
            Save
          </button>
        </div>
      )}
    </>
  )
}
