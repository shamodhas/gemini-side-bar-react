import type { FormFieldsSnapshot, PageSnapshot } from "./types"

export const SUMMARIZE_INSTRUCTION =
  "Summarize the key points of this page clearly in bullet points:"

export function formatContextualPrompt(
  selectedText: string,
  instruction: string
): string {
  return selectedText
    ? `${selectedText} - ${instruction}\n\n`
    : `${instruction}\n\n`
}

export function buildPageContextBlock(pageData: PageSnapshot): string {
  const focusText = pageData.selectedText || pageData.pageExcerpt
  const lines = [
    pageData.title ? `Page: ${pageData.title}` : "",
    pageData.url ? `URL: ${pageData.url}` : "",
    focusText ? `Content:\n${focusText}` : ""
  ].filter(Boolean)

  return `${lines.join("\n")}\n\n`
}

export function buildFormFieldsPayload(fieldsData: FormFieldsSnapshot): string {
  return [
    "Extract and map these form fields clearly:",
    JSON.stringify(fieldsData, null, 2)
  ].join("\n\n")
}

export async function copyTextToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}
