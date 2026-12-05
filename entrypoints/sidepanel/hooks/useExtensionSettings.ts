import { useEffect, useState } from "react"

export const DEFAULT_ZOOM = 0.75
export const MIN_ZOOM = 0.5
export const MAX_ZOOM = 1.25
export const ZOOM_STEP = 0.05
export const DEFAULT_CUSTOM_PROMPT = "Explain this clearly in simple terms:"

function clampZoom(value: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(value.toFixed(2))))
}

export function useExtensionSettings() {
  const [zoom, setZoom] = useState<number>(DEFAULT_ZOOM)
  const [customPrompt, setCustomPrompt] = useState<string>(
    DEFAULT_CUSTOM_PROMPT
  )

  useEffect(() => {
    if (!chrome?.storage?.local) return
    chrome.storage.local.get(
      ["sidepanelZoom", "customPromptText"],
      (result) => {
        if (typeof result.sidepanelZoom === "number") {
          setZoom(clampZoom(result.sidepanelZoom))
        }
        if (
          typeof result.customPromptText === "string" &&
          result.customPromptText.trim()
        ) {
          setCustomPrompt(result.customPromptText.trim())
        }
      }
    )
  }, [])

  const setZoomLevel = (nextValue: number): number => {
    const clamped = clampZoom(nextValue)
    setZoom(clamped)
    if (chrome?.storage?.local) {
      chrome.storage.local.set({ sidepanelZoom: clamped })
    }
    return clamped
  }

  const stepZoom = (delta: number) => setZoomLevel(zoom + delta)
  const resetZoom = () => setZoomLevel(DEFAULT_ZOOM)

  const saveCustomPrompt = (nextPrompt: string): boolean => {
    const trimmed = nextPrompt.trim()
    if (!trimmed) return false
    setCustomPrompt(trimmed)
    if (chrome?.storage?.local) {
      chrome.storage.local.set({ customPromptText: trimmed })
    }
    return true
  }

  return {
    zoom,
    customPrompt,
    stepZoom,
    resetZoom,
    saveCustomPrompt
  }
}
