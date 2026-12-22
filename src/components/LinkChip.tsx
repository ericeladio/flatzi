import { ExternalLink } from 'lucide-react'
import { cx } from '../lib/cx'
import { hostOf, kindLabel } from '../lib/format'
import type { TaskLink } from '../types'

interface LinkChipProps {
  link: TaskLink
  className?: string
}

export function LinkChip({ link, className }: LinkChipProps) {
  return (
    <a
      className={cx('link-chip', className)}
      href={link.url}
      target="_blank"
      rel="noreferrer noopener"
      title={hostOf(link.url)}
    >
      <span className="link-chip__kind">{kindLabel(link.kind)}</span>
      <span>{link.label}</span>
      <span className="sr-only"> (opens in a new tab)</span>
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  )
}
