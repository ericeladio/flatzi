import { useEffect, useState } from 'react'

export type Route =
  | { name: 'catalog' }
  | { name: 'course'; courseId: string; dayId?: string }
  | { name: 'progress' }
  | { name: 'resources' }

const SAFE_SEGMENT = /^[A-Za-z0-9_-]+$/

function segment(value: string | undefined): string | undefined {
  return value && SAFE_SEGMENT.test(value) ? value : undefined
}

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').split('?')[0] ?? ''
  const segments = path.split('/').filter(Boolean)

  switch (segments[0]) {
    case 'courses': {
      const courseId = segment(segments[1])
      if (!courseId) return { name: 'catalog' }
      const dayId = segment(segments[2])
      return dayId ? { name: 'course', courseId, dayId } : { name: 'course', courseId }
    }
    // Legacy links from before the catalog split.
    case 'plan': {
      const courseId = segment(segments[1])
      if (!courseId) return { name: 'catalog' }
      const dayId = segment(segments[2])
      return dayId ? { name: 'course', courseId, dayId } : { name: 'course', courseId }
    }
    case 'dashboard':
      return { name: 'catalog' }
    case 'progress':
      return { name: 'progress' }
    case 'resources':
      return { name: 'resources' }
    case 'catalog':
    default:
      return { name: 'catalog' }
  }
}

export function routeHash(route: Route): string {
  switch (route.name) {
    case 'catalog':
      return '#/courses'
    case 'course':
      if (route.dayId) return `#/courses/${route.courseId}/${route.dayId}`
      return `#/courses/${route.courseId}`
    case 'progress':
      return '#/progress'
    case 'resources':
      return '#/resources'
  }
}

export function routeTitle(route: Route, courseTitle?: string): string {
  switch (route.name) {
    case 'catalog':
      return 'Today'
    case 'course':
      return courseTitle ?? 'Course'
    case 'progress':
      return 'Progress'
    case 'resources':
      return 'Resources'
  }
}

export function navigate(route: Route): void {
  const target = routeHash(route)
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    return
  }
  window.location.hash = target
}

export function useHashRoute(): Route {
  const [hash, setHash] = useState<string>(() => (typeof window === 'undefined' ? '' : window.location.hash))

  useEffect(() => {
    const onChange = (): void => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return parseRoute(hash)
}

export function courseHash(courseId?: string, dayId?: string): string {
  if (!courseId) return '#/courses'
  return routeHash({
    name: 'course',
    courseId,
    ...(dayId ? { dayId } : {}),
  })
}
