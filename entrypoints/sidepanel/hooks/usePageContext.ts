import {
  type CaptureResult,
  EMPTY_FORM_FIELDS,
  EMPTY_PAGE_SNAPSHOT,
  type FormFieldsSnapshot,
  type PageSnapshot
} from "../types"

async function getActiveTab(): Promise<chrome.tabs.Tab | null> {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true })
  return tabs[0] || null
}

async function queryContentScript<T>(
  messageType: string,
  fallback: T
): Promise<T> {
  try {
    const tab = await getActiveTab()
    if (!tab?.id) return fallback
    const response = await chrome.tabs.sendMessage(tab.id, {
      type: messageType
    })
    return response?.ok ? (response.data as T) : fallback
  } catch {
    return fallback
  }
}

async function cropScreenshotToPanel(
  dataUrl: string,
  panelWidthCss: number
): Promise<Blob | null> {
  const img = new Image()
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error("Failed to load screenshot"))
    img.src = dataUrl
  })

  const dpr = window.devicePixelRatio || 1
  const cropWidthPx = Math.max(1, Math.round(img.width - panelWidthCss * dpr))
  const canvas = document.createElement("canvas")
  canvas.width = cropWidthPx
  canvas.height = img.height

  const ctx = canvas.getContext("2d")
  ctx?.drawImage(
    img,
    0,
    0,
    cropWidthPx,
    img.height,
    0,
    0,
    cropWidthPx,
    img.height
  )

  return new Promise<Blob | null>((resolve) =>
    canvas.toBlob((blob) => resolve(blob), "image/png")
  )
}

export function usePageContext() {
  const fetchSnapshot = () =>
    queryContentScript<PageSnapshot>("GET_PAGE_SNAPSHOT", EMPTY_PAGE_SNAPSHOT)

  const fetchFormFields = () =>
    queryContentScript<FormFieldsSnapshot>("GET_FORM_FIELDS", EMPTY_FORM_FIELDS)

  const captureCroppedTab = async (): Promise<CaptureResult> => {
    try {
      const tab = await getActiveTab()
      if (!tab?.id) return "error"

      const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, {
        format: "png"
      })
      const panelWidthCss = document.documentElement.clientWidth || 0
      const blob = await cropScreenshotToPanel(dataUrl, panelWidthCss)
      if (!blob) return "error"

      if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob })
        ])
        return "clipboard"
      }

      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "form-capture.png"
      link.click()
      URL.revokeObjectURL(url)
      return "downloaded"
    } catch {
      return "error"
    }
  }

  return {
    fetchSnapshot,
    fetchFormFields,
    captureCroppedTab
  }
}
