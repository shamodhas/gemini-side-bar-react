import React from "react"
import { GeminiFrame } from "./components/GeminiFrame"
import { PromptBar } from "./components/PromptBar"
import { ToastBanner } from "./components/ToastBanner"
import { Toolbar } from "./components/Toolbar"
import { useSidePanelActions } from "./hooks"

const GEMINI_URL = "https://gemini.google.com/app"

export default function App() {
  const {
    zoom,
    customPrompt,
    toastMessage,
    toastVisible,
    handleCapture,
    handleFields,
    handleSummarize,
    handlePageContext,
    handleCustomUse,
    handleCustomSave,
    handleZoomOut,
    handleZoomIn,
    handleZoomReset
  } = useSidePanelActions()

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#0f1115] text-[#e4e7ec] select-none">
      <Toolbar
        zoom={zoom}
        onCapture={handleCapture}
        onFields={handleFields}
        onZoomOut={handleZoomOut}
        onZoomIn={handleZoomIn}
        onZoomReset={handleZoomReset}
      />
      <PromptBar
        customPrompt={customPrompt}
        onSummarize={handleSummarize}
        onPageContext={handlePageContext}
        onCustomUse={handleCustomUse}
        onCustomSave={handleCustomSave}
      />
      <ToastBanner message={toastMessage} visible={toastVisible} />
      <GeminiFrame src={GEMINI_URL} zoom={zoom} />
    </div>
  )
}
