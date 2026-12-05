import React from "react"

interface ToolbarProps {
  zoom: number
  onCapture: () => void
  onFields: () => void
  onZoomOut: () => void
  onZoomIn: () => void
  onZoomReset: () => void
}

export function Toolbar({
  zoom,
  onCapture,
  onFields,
  onZoomOut,
  onZoomIn,
  onZoomReset
}: ToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-1.5 border-b border-[#262b36] bg-[#161920] px-2.5 py-1.5 text-xs">
      <div className="flex items-center gap-1.5">
        <strong className="text-xs font-semibold">Gemini Side Bar</strong>
        <button
          type="button"
          onClick={onCapture}
          className="cursor-pointer rounded-md border border-[#3b82f6] bg-[#2563eb] px-2 py-1 text-[11px] font-medium text-white hover:bg-[#1d4ed8]"
        >
          Capture
        </button>
        <button
          type="button"
          onClick={onFields}
          className="cursor-pointer rounded-md border border-[#323949] bg-[#232834] px-2 py-1 text-[11px] text-[#e4e7ec] hover:bg-[#2e3545]"
        >
          Fields
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onZoomOut}
          className="cursor-pointer rounded-md border border-[#323949] bg-[#232834] px-2 py-0.5 text-[11px] hover:bg-[#2e3545]"
          title="Zoom Out"
        >
          -
        </button>
        <button
          type="button"
          onClick={onZoomReset}
          className="cursor-pointer rounded border border-transparent px-1.5 py-0.5 text-[11px] text-[#cbd5e1] tabular-nums hover:border-[#323949] hover:bg-[#232834]"
          title="Click to reset zoom to 75%"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          onClick={onZoomIn}
          className="cursor-pointer rounded-md border border-[#323949] bg-[#232834] px-2 py-0.5 text-[11px] hover:bg-[#2e3545]"
          title="Zoom In"
        >
          +
        </button>
      </div>
    </div>
  )
}
