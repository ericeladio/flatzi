import type { DeliverableEntry, ISODate, ProgressState } from '../types'
import { isISODate } from './dates'

export const STORAGE_KEY = 'flatzi.progress.v1'
export const EXPORT_APP = 'flatzi'
export const EXPORT_VERSION = 1

export function createInitialState(): ProgressState {
  return {
    version: 1,
    startedAt: null,
    activeCourseId: null,
    completedTasks: {},
    dayNotes: {},
    snippets: {},
    resourceNotes: {},
    assessmentChecks: {},
    deliverables: {},
    badges: {},
    trackerDays: {},
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeStringRecord(
  value: unknown,
  field: string,
): { ok: true; value: Record<string, string> } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, value: {} }
  if (!isRecord(value)) return { ok: false, error: `"${field}" must be an object.` }
  const out: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string') out[key] = entry
  }
  return { ok: true, value: out }
}

function normalizeDateRecord(
  value: unknown,
  field: string,
): { ok: true; value: Record<string, ISODate> } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, value: {} }
  if (!isRecord(value)) return { ok: false, error: `"${field}" must be an object.` }
  const out: Record<string, ISODate> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (isISODate(entry)) out[key] = entry
  }
  return { ok: true, value: out }
}

function normalizeBooleanRecord(
  value: unknown,
  field: string,
): { ok: true; value: Record<string, boolean> } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, value: {} }
  if (!isRecord(value)) return { ok: false, error: `"${field}" must be an object.` }
  const out: Record<string, boolean> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'boolean') out[key] = entry
  }
  return { ok: true, value: out }
}

function normalizeNumberRecord(
  value: unknown,
  field: string,
): { ok: true; value: Record<string, number> } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, value: {} }
  if (!isRecord(value)) return { ok: false, error: `"${field}" must be an object.` }
  const out: Record<string, number> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'number' && Number.isInteger(entry) && entry >= 0) out[key] = entry
  }
  return { ok: true, value: out }
}

function normalizeDeliverables(
  value: unknown,
  field: string,
): { ok: true; value: Record<string, DeliverableEntry> } | { ok: false; error: string } {
  if (value === undefined) return { ok: true, value: {} }
  if (!isRecord(value)) return { ok: false, error: `"${field}" must be an object.` }
  const out: Record<string, DeliverableEntry> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue
    out[key] = {
      note: typeof entry.note === 'string' ? entry.note : '',
      url: typeof entry.url === 'string' ? entry.url : '',
      updatedAt: isISODate(entry.updatedAt) ? entry.updatedAt : null,
    }
  }
  return { ok: true, value: out }
}

export type NormalizeResult = { ok: true; state: ProgressState } | { ok: false; error: string }

/**
 * Validates and cleans untrusted progress (from disk or an imported file).
 * Structural mistakes fail; individual invalid entries inside a valid record are dropped.
 * Task ids that do not match a registered course are preserved as-is.
 */
export function normalizeState(raw: unknown): NormalizeResult {
  if (!isRecord(raw)) return { ok: false, error: 'The progress data is not an object.' }

  const version = raw.version ?? EXPORT_VERSION
  if (version !== EXPORT_VERSION) {
    return { ok: false, error: `Unsupported progress version "${String(version)}".` }
  }

  const completedTasks = normalizeDateRecord(raw.completedTasks, 'completedTasks')
  if (!completedTasks.ok) return completedTasks
  const dayNotes = normalizeStringRecord(raw.dayNotes, 'dayNotes')
  if (!dayNotes.ok) return dayNotes
  const snippets = normalizeStringRecord(raw.snippets, 'snippets')
  if (!snippets.ok) return snippets
  const resourceNotes = normalizeStringRecord(raw.resourceNotes, 'resourceNotes')
  if (!resourceNotes.ok) return resourceNotes
  const assessmentChecks = normalizeBooleanRecord(raw.assessmentChecks, 'assessmentChecks')
  if (!assessmentChecks.ok) return assessmentChecks
  const deliverables = normalizeDeliverables(raw.deliverables, 'deliverables')
  if (!deliverables.ok) return deliverables
  const badges = normalizeDateRecord(raw.badges, 'badges')
  if (!badges.ok) return badges
  const trackerDays = normalizeNumberRecord(raw.trackerDays, 'trackerDays')
  if (!trackerDays.ok) return trackerDays

  return {
    ok: true,
    state: {
      version: 1,
      startedAt: isISODate(raw.startedAt) ? raw.startedAt : null,
      activeCourseId:
        typeof raw.activeCourseId === 'string' && raw.activeCourseId.length > 0 ? raw.activeCourseId : null,
      completedTasks: completedTasks.value,
      dayNotes: dayNotes.value,
      snippets: snippets.value,
      resourceNotes: resourceNotes.value,
      assessmentChecks: assessmentChecks.value,
      deliverables: deliverables.value,
      badges: badges.value,
      trackerDays: trackerDays.value,
    },
  }
}

function storageAvailable(): boolean {
  try {
    return typeof globalThis.localStorage !== 'undefined'
  } catch {
    return false
  }
}

function backupCorrupt(raw: string): void {
  try {
    if (storageAvailable()) globalThis.localStorage.setItem(`${STORAGE_KEY}.backup`, raw)
  } catch {
    // Best effort only: a full quota should not stop the app from booting.
  }
}

export interface LoadResult {
  state: ProgressState
  source: 'local' | 'fresh'
  error?: string
}

export function loadState(): LoadResult {
  if (!storageAvailable()) return { state: createInitialState(), source: 'fresh' }

  let raw: string | null = null
  try {
    raw = globalThis.localStorage.getItem(STORAGE_KEY)
  } catch {
    return {
      state: createInitialState(),
      source: 'fresh',
      error: 'Flatzi could not read browser storage. Progress will not be saved in this session.',
    }
  }
  if (raw === null) return { state: createInitialState(), source: 'fresh' }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    backupCorrupt(raw)
    return {
      state: createInitialState(),
      source: 'fresh',
      error: 'Saved progress was unreadable. A copy was kept as flatzi.progress.v1.backup and Flatzi started fresh.',
    }
  }

  const normalized = normalizeState(parsed)
  if (!normalized.ok) {
    backupCorrupt(raw)
    return {
      state: createInitialState(),
      source: 'fresh',
      error: `Saved progress was invalid (${normalized.error}). A copy was kept as flatzi.progress.v1.backup and Flatzi started fresh.`,
    }
  }

  return { state: normalized.state, source: 'local' }
}

export type SaveResult = { ok: true } | { ok: false; error: string }

export function saveState(state: ProgressState): SaveResult {
  if (!storageAvailable()) return { ok: false, error: 'Browser storage is not available.' }
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return { ok: true }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Browser storage refused the write.',
    }
  }
}

export interface ExportPayload {
  app: typeof EXPORT_APP
  version: typeof EXPORT_VERSION
  exportedAt: string
  state: ProgressState
}

export function buildExport(state: ProgressState, now: Date = new Date()): ExportPayload {
  return { app: EXPORT_APP, version: EXPORT_VERSION, exportedAt: now.toISOString(), state }
}

export function serializeExport(state: ProgressState, now: Date = new Date()): string {
  return `${JSON.stringify(buildExport(state, now), null, 2)}\n`
}

export type ImportResult = { ok: true; state: ProgressState } | { ok: false; error: string }

/**
 * Accepts a Flatzi export envelope (`{ app, version, state }`) or a raw saved state.
 * The result is always normalized against the current schema.
 */
export function parseImport(text: string): ImportResult {
  if (text.trim().length === 0) return { ok: false, error: 'Paste or choose a JSON export first.' }

  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return { ok: false, error: 'That is not valid JSON. Export a file from Flatzi and try again.' }
  }

  if (!isRecord(raw)) return { ok: false, error: 'This JSON does not contain Flatzi progress.' }

  if ('state' in raw) {
    if (raw.app !== undefined && raw.app !== EXPORT_APP) {
      return { ok: false, error: 'That JSON was exported by another app.' }
    }
    return normalizeState(raw.state)
  }

  return normalizeState(raw)
}

export interface ImportSummary {
  tasksDone: number
  daysWithNotes: number
  badges: number
  lastActive: ISODate | null
}

export function summarizeState(state: ProgressState): ImportSummary {
  const activeDates = Object.values(state.completedTasks).filter(isISODate).sort()
  return {
    tasksDone: Object.keys(state.completedTasks).length,
    daysWithNotes: Object.keys(state.dayNotes).length,
    badges: Object.keys(state.badges).length,
    lastActive: activeDates[activeDates.length - 1] ?? null,
  }
}
