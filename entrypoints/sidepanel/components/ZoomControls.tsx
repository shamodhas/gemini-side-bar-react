import React from "react"

interface ZoomControlsProps {
  zoom: number
  onZoomOut: () => void
  onZoomIn: () => void
  onZoomReset: () => void
}

const BTN_CLASS =
  "cursor-pointer rounded-md border border-[#323949] bg-[#232834] px-2 py-0.5 text-[11px] text-[#e4e7ec] hover:bg-[#2e3545]"

export function ZoomControls({
  zoom,
  onZoomOut,
  onZoomIn,
  onZoomReset
}: ZoomControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onZoomOut}
        className={BTN_CLASS}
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
        className={BTN_CLASS}
        title="Zoom In"
      >
        +
      </button>
    </div>
  )
}
