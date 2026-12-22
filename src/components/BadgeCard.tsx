import {
  Backpack,
  BadgeCheck,
  Brain,
  CalendarDays,
  Check,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  Lock,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react'
import { cx } from '../lib/cx'
import { formatMonthDay } from '../lib/dates'
import type { BadgeDef, BadgeIcon, ISODate } from '../types'

const ICONS: Record<BadgeIcon, typeof Rocket> = {
  rocket: Rocket,
  badge: BadgeCheck,
  calendar: CalendarDays,
  graduation: GraduationCap,
  layers: Layers,
  trophy: Trophy,
  flame: Flame,
  zap: Zap,
  star: Star,
  timer: Timer,
  clock: Clock,
  brain: Brain,
  target: Target,
  shield: Shield,
  backpack: Backpack,
  sparkles: Sparkles,
}

interface BadgeCardProps {
  badge: BadgeDef
  earnedAt: ISODate | undefined
}

export function BadgeCard({ badge, earnedAt }: BadgeCardProps) {
  const Icon = ICONS[badge.icon]
  const earned = typeof earnedAt === 'string'

  return (
    <article className={cx('badge-card', `badge-card--${badge.tier}`, earned ? 'is-earned' : 'is-locked')}>
      <span className="badge-card__medal" aria-hidden="true">
        <Icon size={20} strokeWidth={2.2} />
      </span>
      <div className="badge-card__body">
        <h3 className="badge-card__title">{badge.title}</h3>
        <p className="badge-card__desc">{badge.description}</p>
        {earnedAt ? (
          <p className="badge-card__state badge-card__state--earned">
            <Check size={13} aria-hidden="true" />
            <span>Unlocked {formatMonthDay(earnedAt)}</span>
          </p>
        ) : (
          <p className="badge-card__state badge-card__state--locked">
            <Lock size={12} aria-hidden="true" />
            <span>{badge.hint}</span>
          </p>
        )}
      </div>
    </article>
  )
}
