import type { Mode } from './typing/game'
import type { TextLanguage } from './typing/text'

export type RunRecord = {
  id: string
  mode: Mode
  language: TextLanguage
  wpm: number
  accuracy: number
  seconds: number
  createdAt: number
}

const STORAGE_KEY = 'keystroke:history:v1'
const MAX_RECORDS = 50

export function loadHistory(): RunRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as RunRecord[]) : []
  } catch {
    return []
  }
}

export function saveHistory(records: RunRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, MAX_RECORDS)))
  } catch {
    // storage unavailable (private mode / quota) — silently skip
  }
}
