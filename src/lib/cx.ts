import type { Accent } from '../types'

export function cx(...values: ReadonlyArray<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}

export function accentClass(accent: Accent): string {
  return `accent-${accent}`
}
