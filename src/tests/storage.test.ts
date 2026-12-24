import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  EXPORT_APP,
  STORAGE_KEY,
  createInitialState,
  loadState,
  normalizeState,
  parseImport,
  saveState,
  serializeExport,
  summarizeState,
} from '../lib/storage'
import type { ProgressState } from '../types'

function memoryStorage(): Storage {
  const data = new Map<string, string>()
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('state normalization', () => {
  it('creates a clean initial state', () => {
    expect(createInitialState()).toEqual({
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
    })
  })

  it('cleans valid records and drops malformed entries without touching unknown task ids', () => {
    const result = normalizeState({
      version: 1,
      startedAt: '2026-03-02',
      activeCourseId: 'hf-agents',
      completedTasks: {
        'hf-agents-w1-d1-t1': '2026-03-02',
        'future-task-id': '2026-03-03',
        badDate: '2026-02-30',
        badType: 42,
      },
      dayNotes: { 'hf-agents-w1-d1': 'note', bad: 7 },
      snippets: { day: 'print(1)' },
      resourceNotes: { note: 'keep', bad: 1 },
      assessmentChecks: { 'hf-agents-assess-1': true, nope: 'yes' },
      deliverables: {
        day: { note: 'Done', url: 'https://example.com', updatedAt: '2026-03-02' },
        broken: 'oops',
        partial: { note: 12, url: null, updatedAt: 'bad' },
      },
      badges: { 'first-task': '2026-03-02', bogus: 'soon' },
      trackerDays: { 'anki-italiano-pokemon': 12, zero: 0, negative: -1, fraction: 1.5, text: '4' },
      extra: 'ignored',
    })

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.state.completedTasks).toEqual({
      'hf-agents-w1-d1-t1': '2026-03-02',
      'future-task-id': '2026-03-03',
    })
    expect(result.state.dayNotes).toEqual({ 'hf-agents-w1-d1': 'note' })
    expect(result.state.snippets).toEqual({ day: 'print(1)' })
    expect(result.state.resourceNotes).toEqual({ note: 'keep' })
    expect(result.state.assessmentChecks).toEqual({ 'hf-agents-assess-1': true })
    expect(result.state.deliverables).toEqual({
      day: { note: 'Done', url: 'https://example.com', updatedAt: '2026-03-02' },
      partial: { note: '', url: '', updatedAt: null },
    })
    expect(result.state.badges).toEqual({ 'first-task': '2026-03-02' })
    expect(result.state.trackerDays).toEqual({ 'anki-italiano-pokemon': 12, zero: 0 })
    expect('extra' in result.state).toBe(false)
  })

  it('rejects structurally invalid data and unsupported versions', () => {
    expect(normalizeState(null)).toEqual({ ok: false, error: 'The progress data is not an object.' })
    expect(normalizeState([])).toEqual({ ok: false, error: 'The progress data is not an object.' })
    expect(normalizeState({ version: 2 })).toEqual({ ok: false, error: 'Unsupported progress version "2".' })
    expect(normalizeState({ completedTasks: [] })).toEqual({
      ok: false,
      error: '"completedTasks" must be an object.',
    })
    expect(normalizeState({ deliverables: 'nope' })).toEqual({
      ok: false,
      error: '"deliverables" must be an object.',
    })
    expect(normalizeState({ trackerDays: 'nope' })).toEqual({
      ok: false,
      error: '"trackerDays" must be an object.',
    })
  })
})

describe('export, import and summaries', () => {
  const sample: ProgressState = {
    ...createInitialState(),
    completedTasks: { a: '2026-03-01', b: '2026-03-04', c: '2026-03-02' },
    dayNotes: { one: 'x', two: 'y' },
    badges: { 'first-task': '2026-03-01' },
  }

  it('round-trips an export envelope', () => {
    const text = serializeExport(sample, new Date('2026-03-05T12:00:00.000Z'))
    expect(JSON.parse(text)).toMatchObject({
      app: EXPORT_APP,
      version: 1,
      exportedAt: '2026-03-05T12:00:00.000Z',
    })
    expect(parseImport(text)).toEqual({ ok: true, state: sample })
  })

  it('accepts raw states and rejects foreign or malformed payloads', () => {
    expect(parseImport(JSON.stringify(sample))).toEqual({ ok: true, state: sample })
    expect(parseImport('')).toEqual({ ok: false, error: 'Paste or choose a JSON export first.' })
    expect(parseImport('{oops').ok).toBe(false)
    expect(parseImport('[]').ok).toBe(false)
    expect(parseImport(JSON.stringify({ app: 'other', state: sample }))).toEqual({
      ok: false,
      error: 'That JSON was exported by another app.',
    })
    expect(parseImport(JSON.stringify({ app: 'flatzi', state: { version: 9 } }))).toEqual({
      ok: false,
      error: 'Unsupported progress version "9".',
    })
  })

  it('summarizes imported progress from valid task dates', () => {
    expect(summarizeState(sample)).toEqual({
      tasksDone: 3,
      daysWithNotes: 2,
      badges: 1,
      lastActive: '2026-03-04',
    })
  })
})

describe('browser storage integration', () => {
  it('saves and loads state', () => {
    const storage = memoryStorage()
    vi.stubGlobal('localStorage', storage)
    const state = { ...createInitialState(), completedTasks: { a: '2026-03-02' } }
    expect(saveState(state)).toEqual({ ok: true })
    expect(loadState()).toEqual({ state, source: 'local' })
  })

  it('backs up corrupt data and starts fresh with an explanation', () => {
    const storage = memoryStorage()
    vi.stubGlobal('localStorage', storage)
    storage.setItem(STORAGE_KEY, '{broken')

    const result = loadState()
    expect(result.source).toBe('fresh')
    expect(result.state).toEqual(createInitialState())
    expect(result.error).toContain('unreadable')
    expect(storage.getItem(`${STORAGE_KEY}.backup`)).toBe('{broken')
    expect(storage.getItem(STORAGE_KEY)).toBe('{broken')
  })

  it('returns a fresh state when storage is unavailable or writable failures occur', () => {
    vi.stubGlobal('localStorage', undefined)
    expect(loadState()).toEqual({ state: createInitialState(), source: 'fresh' })
    expect(saveState(createInitialState())).toEqual({ ok: false, error: 'Browser storage is not available.' })

    const storage = memoryStorage()
    storage.setItem = () => {
      throw new Error('Quota exceeded')
    }
    vi.stubGlobal('localStorage', storage)
    expect(saveState(createInitialState())).toEqual({ ok: false, error: 'Quota exceeded' })
  })
})
