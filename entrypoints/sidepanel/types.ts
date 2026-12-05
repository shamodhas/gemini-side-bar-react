export interface PageSnapshot {
  url: string
  title: string
  selectedText: string
  pageExcerpt: string
}

export interface FormFieldItem {
  name: string
  label: string
  type: string
  value: string
  required: boolean
}

export interface FormFieldsSnapshot {
  url: string
  title: string
  fieldCount: number
  fields: FormFieldItem[]
}

export type CaptureResult = "clipboard" | "downloaded" | "error" | "failed"

export interface ExtensionSettings {
  zoom: number
  customPrompt: string
}

export const EMPTY_PAGE_SNAPSHOT: PageSnapshot = {
  url: "",
  title: "",
  selectedText: "",
  pageExcerpt: ""
}

export const EMPTY_FORM_FIELDS: FormFieldsSnapshot = {
  url: "",
  title: "",
  fieldCount: 0,
  fields: []
}
