import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { AppShell } from './components/AppShell'
import { CelebrationDialog } from './components/CelebrationDialog'
import { ToastViewport } from './components/ToastViewport'
import { routeTitle, useHashRoute, type Route } from './lib/router'
import { ProgressProvider } from './state/ProgressProvider'
import { useProgress } from './state/progress-context'
import { Catalog } from './views/Catalog'
import { Course } from './views/Course'
import { Progress } from './views/Progress'
import { Resources } from './views/Resources'

function routeKey(route: Route): string {
  return route.name === 'course' ? `course:${route.courseId}:${route.dayId ?? ''}` : route.name
}

function renderView(route: Route, key: string): ReactNode {
  switch (route.name) {
    case 'course':
      return <Course key={key} courseId={route.courseId} dayId={route.dayId} />
    case 'progress':
      return <Progress />
    case 'resources':
      return <Resources />
    case 'catalog':
      return <Catalog />
  }
}

function RoutedApp() {
  const route = useHashRoute()
  const { celebration, dismissCelebration, courses } = useProgress()
  const key = routeKey(route)
  const courseTitle = route.name === 'course' ? courses.find((course) => course.id === route.courseId)?.title : undefined
  const title = routeTitle(route, courseTitle)
  const hasDayTarget = route.name === 'course' && Boolean(route.dayId)

  useEffect(() => {
    document.title = `${title} · Flatzi`
  }, [title])

  useLayoutEffect(() => {
    if (hasDayTarget) return
    const root = document.documentElement
    const previous = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = previous
  }, [key, hasDayTarget])

  return (
    <>
      <AppShell route={route}>{renderView(route, key)}</AppShell>
      <CelebrationDialog celebration={celebration} onDismiss={dismissCelebration} />
      <ToastViewport />
    </>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <RoutedApp />
    </ProgressProvider>
  )
}
