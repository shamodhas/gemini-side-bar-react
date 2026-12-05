import {
  buildFormFieldsPayload,
  buildPageContextBlock,
  copyTextToClipboard,
  formatContextualPrompt,
  SUMMARIZE_INSTRUCTION
} from "../promptBuilder"
import { useExtensionSettings, ZOOM_STEP } from "./useExtensionSettings"
import { usePageContext } from "./usePageContext"
import { useToast } from "./useToast"

export function useSidePanelActions() {
  const { zoom, customPrompt, stepZoom, resetZoom, saveCustomPrompt } =
    useExtensionSettings()
  const { fetchSnapshot, fetchFormFields, captureCroppedTab } = usePageContext()
  const { message: toastMessage, visible: toastVisible, notify } = useToast()

  const runContextualCopy = async (instruction: string, label: string) => {
    try {
      const { selectedText } = await fetchSnapshot()
      await copyTextToClipboard(
        formatContextualPrompt(selectedText, instruction)
      )
      notify(
        selectedText
          ? `Copied ${label} with selection — Paste with Ctrl+V`
          : `Copied ${label} — Paste with Ctrl+V`
      )
    } catch {
      notify("Clipboard copy failed")
    }
  }

  const handleCapture = async () => {
    const result = await captureCroppedTab()
    if (result === "clipboard") notify("Captured! Paste with Ctrl+V")
    else if (result === "downloaded") notify("Downloaded form-capture.png")
    else notify("Capture failed on this page")
  }

  const handleFields = async () => {
    try {
      const data = await fetchFormFields()
      await copyTextToClipboard(buildFormFieldsPayload(data))
      notify(`Copied ${data.fieldCount} fields — Paste with Ctrl+V`)
    } catch {
      notify("Cannot read fields on this page")
    }
  }

  const handleSummarize = () =>
    runContextualCopy(SUMMARIZE_INSTRUCTION, "Summarize prompt")

  const handlePageContext = async () => {
    try {
      const pageData = await fetchSnapshot()
      await copyTextToClipboard(buildPageContextBlock(pageData))
      notify(
        pageData.selectedText
          ? "Copied selection + page context — Paste with Ctrl+V"
          : "Copied page context — Paste with Ctrl+V"
      )
    } catch {
      notify("Clipboard copy failed")
    }
  }

  const handleCustomUse = async () => {
    try {
      const { selectedText } = await fetchSnapshot()
      await copyTextToClipboard(
        formatContextualPrompt(selectedText, customPrompt)
      )
      notify(
        selectedText
          ? "Copied Custom prompt with selection — Paste with Ctrl+V"
          : "Copied Custom prompt — Paste with Ctrl+V"
      )
    } catch {
      notify("Clipboard copy failed")
    }
  }

  const handleCustomSave = (nextPrompt: string): boolean => {
    const saved = saveCustomPrompt(nextPrompt)
    notify(saved ? "Custom prompt saved" : "Enter a prompt first")
    return saved
  }

  const handleZoomOut = () => stepZoom(-ZOOM_STEP)
  const handleZoomIn = () => stepZoom(ZOOM_STEP)
  const handleZoomReset = () => {
    const level = resetZoom()
    notify(`Zoom reset to ${Math.round(level * 100)}%`)
  }

  return {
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
  }
}
