import type { MouseEvent, ReactNode } from 'react'
import { BookOpen, Compass, Flame, Info, TrendingUp } from 'lucide-react'
import { cx } from '../lib/cx'
import { pluralize } from '../lib/format'
import { nextLesson, streakInfo } from '../lib/progress'
import { courseHash, type Route } from '../lib/router'
import { useProgress } from '../state/progress-context'
import { OceanBackdrop, OceanCompanion, WhaleMark } from './OceanScene'

const NAV = [
  { href: '#/courses', label: 'Today', icon: Compass, route: 'catalog' },
  { href: '#/progress', label: 'Progress', icon: TrendingUp, route: 'progress' },
  { href: '#/resources', label: 'Resources', icon: BookOpen, route: 'resources' },
] as const satisfies ReadonlyArray<{
  href: string
  label: string
  icon: typeof Compass
  route: Route['name']
}>

function isNavActive(item: (typeof NAV)[number]['route'], route: Route['name']): boolean {
  if (item === 'catalog') return route === 'catalog' || route === 'course'
  return item === route
}

interface AppShellProps {
  route: Route
  children: ReactNode
}

export function AppShell({ route, children }: AppShellProps) {
  const { state, courses, today, storageNotice, dismissStorageNotice } = useProgress()
  const streak = streakInfo(state, today)
  const next = nextLesson(courses, state, route.name === 'course' ? route.courseId : null)
  const streakHref = next ? courseHash(next.course.id, next.day.id) : '#/progress'
  const streakLabel =
    streak.current > 0
      ? `Current study streak: ${pluralize(streak.current, 'day')}. ${next ? 'Go to your next lesson.' : 'Open your progress.'}`
      : `No active streak. ${next ? 'Start with your next lesson.' : 'Open your progress.'}`

  const skipToMain = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const main = document.getElementById('main')
    main?.focus()
  }

  return (
    <div className="app">
      <OceanBackdrop />
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to main content
      </a>
      <header className="topbar">
        <div className="container topbar__inner">
          <a className="brand" href="#/courses" aria-label="Flatzi — Today">
            <span className="brand__mark">
              <WhaleMark />
            </span>
            <span className="brand__name">Flatzi</span>
          </a>
          <nav className="topnav" aria-label="Primary">
            {NAV.map((item) => {
              const active = isNavActive(item.route, route.name)
              const Icon = item.icon
              return (
                <a
                  key={item.href}
                  className="nav-link"
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={17} aria-hidden="true" />
                  {item.label}
                </a>
              )
            })}
          </nav>
          <div className="topbar__side">
            <OceanCompanion route={route.name} />
            <a
              className={cx('streak-pill', streak.current > 0 && 'streak-pill--on')}
              href={streakHref}
              aria-label={streakLabel}
            >
              <Flame size={16} aria-hidden="true" />
              <span>{streak.current > 0 ? `${streak.current}-day streak` : 'Start a streak'}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        <div className="container">
          {storageNotice && (
            <div className="notice" role="alert">
              <Info className="notice__icon" size={18} aria-hidden="true" />
              <p className="notice__text">{storageNotice}</p>
              <button type="button" className="notice__dismiss" onClick={dismissStorageNotice}>
                Dismiss
              </button>
            </div>
          )}
          {children}
        </div>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span className="site-footer__brand">Flatzi · Personal study cockpit</span>
          <span>Progress stays in this browser. Export a copy from Progress.</span>
        </div>
      </footer>

      <nav className="bottom-nav" aria-label="Primary">
        <ul className="bottom-nav__list">
          {NAV.map((item) => {
            const active = isNavActive(item.route, route.name)
            const Icon = item.icon
            return (
              <li key={item.href}>
                <a
                  className="bottom-link"
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
