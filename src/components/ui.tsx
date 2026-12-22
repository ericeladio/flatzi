import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { accentClass, cx } from '../lib/cx'
import { clampPercent, formatPercent } from '../lib/format'
import type { Accent } from '../types'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'md' | 'sm'
}

export function Button({ variant = 'secondary', size = 'md', className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cx('btn', `btn--${variant}`, size === 'sm' && 'btn--sm', className)} {...rest} />
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  size?: 'md' | 'sm'
  external?: boolean
}

export function ButtonLink({
  variant = 'secondary',
  size = 'md',
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const externalProps = external ? { target: '_blank', rel: 'noreferrer noopener' } : {}
  return (
    <a
      className={cx('btn', `btn--${variant}`, size === 'sm' && 'btn--sm', className)}
      {...externalProps}
      {...rest}
    >
      {children}
      {external && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  )
}

type PillTone = 'neutral' | 'accent' | 'success' | 'warn' | 'danger' | 'muted'

interface PillProps {
  tone?: PillTone
  className?: string
  children: ReactNode
}

export function Pill({ tone = 'neutral', className, children }: PillProps) {
  return <span className={cx('pill', tone !== 'neutral' && `pill--${tone}`, className)}>{children}</span>
}

interface ProgressBarProps {
  /** Completion ratio from 0 to 1. */
  value: number
  accent?: Accent
  size?: 'sm' | 'md'
  label: string
  className?: string
}

export function ProgressBar({ value, accent, size = 'md', label, className }: ProgressBarProps) {
  const percent = clampPercent(value)
  return (
    <div
      className={cx('progress', accent && accentClass(accent), size === 'sm' && 'progress--sm', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
    >
      <span className="progress__fill" style={{ width: `${percent}%` }} />
    </div>
  )
}

interface ProgressRingProps {
  /** Completion ratio from 0 to 1. */
  value: number
  caption?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  accent?: Accent
  label?: string
  className?: string
}

const RING_RADIUS = 52
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function ProgressRing({ value, caption, size = 'md', accent, label, className }: ProgressRingProps) {
  const percent = clampPercent(value)
  const offset = RING_CIRCUMFERENCE * (1 - percent / 100)
  const rounded = Math.round(percent)
  return (
    <div
      className={cx('ring', `ring--${size}`, accent && accentClass(accent), className)}
      role="img"
      aria-label={label ?? `${rounded}%${caption ? ` ${caption}` : ' complete'}`}
    >
      <svg className="ring__svg" viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ring__track" cx="60" cy="60" r={RING_RADIUS} fill="none" strokeWidth="8" />
        <circle
          className="ring__fill"
          cx="60"
          cy="60"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeOpacity={percent === 0 ? 0 : 1}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <span className="ring__center" aria-hidden="true">
        <span className="ring__value">{formatPercent(value)}</span>
        {caption && <span className="ring__caption">{caption}</span>}
      </span>
    </div>
  )
}

interface SectionHeadingProps {
  id: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeading({ id, title, description, action }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div className="section-heading__text">
        <h2 id={id} className="section-heading__title">
          {title}
        </h2>
        {description && <p className="section-heading__desc">{description}</p>}
      </div>
      {action && <div className="section-heading__action">{action}</div>}
    </div>
  )
}
