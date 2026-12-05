export interface PageSnapshot {
  title: string
  url: string
  selectedText: string
  pageExcerpt: string
}

export interface ExtractedField {
  label: string
  name: string | null
  type: string
  required: boolean
  options?: string[]
  checked?: boolean
  value?: string
}

export interface FormFieldsSnapshot {
  title: string
  url: string
  fieldCount: number
  fields: ExtractedField[]
}

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim()
}

function readSelectionText(): string {
  const selected = window.getSelection()?.toString() ?? ""
  return selected ? normalizeWhitespace(selected) : ""
}

function readPageExcerpt(maxChars = 1200): string {
  const raw = document.body ? document.body.innerText : ""
  return raw ? normalizeWhitespace(raw).slice(0, maxChars) : ""
}

function getPageSnapshot(): PageSnapshot {
  return {
    title: document.title || "",
    url: window.location.href || "",
    selectedText: readSelectionText(),
    pageExcerpt: readPageExcerpt()
  }
}

function isVisibleControl(el: Element): boolean {
  const style = window.getComputedStyle(el)
  const rect = el.getBoundingClientRect()
  return (
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    rect.width > 0 &&
    rect.height > 0
  )
}

function resolveControlLabel(el: HTMLElement): string {
  if (el.id) {
    const labelFor = document.querySelector(`label[for="${CSS.escape(el.id)}"]`)
    const text = labelFor
      ? normalizeWhitespace((labelFor as HTMLElement).innerText)
      : ""
    if (text) return text
  }

  const wrappingLabel = el.closest("label")
  if (wrappingLabel) {
    const text = normalizeWhitespace(wrappingLabel.innerText)
    if (text) return text
  }

  const fallback =
    el.getAttribute("aria-label") ||
    el.getAttribute("placeholder") ||
    el.getAttribute("name") ||
    el.id ||
    "unlabeled"

  return normalizeWhitespace(fallback)
}

function serializeFormControl(el: HTMLElement): ExtractedField {
  const tag = el.tagName.toLowerCase()
  const input = el as HTMLInputElement
  const select = el as HTMLSelectElement
  const type = tag === "input" ? (input.type || "text").toLowerCase() : tag

  const field: ExtractedField = {
    label: resolveControlLabel(el),
    name: el.getAttribute("name") || null,
    type,
    required: Boolean(
      input.required || el.getAttribute("aria-required") === "true"
    )
  }

  if (tag === "select") {
    field.options = Array.from(select.options).map(
      (opt) => normalizeWhitespace(opt.text) || opt.value
    )
  } else if (type === "checkbox" || type === "radio") {
    field.checked = Boolean(input.checked)
  } else if (input.value) {
    field.value = input.value
  }

  return field
}

function getFormFieldsSnapshot(): FormFieldsSnapshot {
  const controls = Array.from(
    document.querySelectorAll("input, select, textarea")
  ).filter(isVisibleControl) as HTMLElement[]

  const fields = controls
    .filter(
      (el) => ((el as HTMLInputElement).type || "").toLowerCase() !== "password"
    )
    .map(serializeFormControl)

  return {
    title: document.title,
    url: window.location.href,
    fieldCount: fields.length,
    fields
  }
}

export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
      if (message?.type === "GET_PAGE_SNAPSHOT") {
        sendResponse({ ok: true, data: getPageSnapshot() })
        return true
      }

      if (message?.type === "GET_FORM_FIELDS") {
        sendResponse({ ok: true, data: getFormFieldsSnapshot() })
        return true
      }

      return false
    })
  }
})
