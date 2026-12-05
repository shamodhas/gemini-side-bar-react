import React from "react"

interface GeminiFrameProps {
  src: string
  zoom: number
  title?: string
}

export function GeminiFrame({
  src,
  zoom,
  title = "Gemini Assistant"
}: GeminiFrameProps) {
  const inversePercent = `${(100 / zoom).toFixed(2)}%`

  return (
    <div className="relative flex-1 w-full overflow-hidden">
      <iframe
        src={src}
        title={title}
        allow="clipboard-read; clipboard-write; microphone"
        style={{
          border: "none",
          transform: `scale(${zoom})`,
          transformOrigin: "top left",
          width: inversePercent,
          height: inversePercent
        }}
      />
    </div>
  )
}
