import type { Course } from '../types'
import { helloMinikube } from './helloMinikube'
import { hfAgents } from './hfAgents'
import { k8sBasics } from './k8sBasics'
import { networkingCrashCourse } from './networkingCrashCourse'
import { piAgentEngineering } from './piAgentEngineering'
import { tsAgents } from './tsAgents'

/** Single registry: adding a course is a new data module plus one line here. */
export const courses: readonly Course[] = [
  hfAgents,
  tsAgents,
  piAgentEngineering,
  helloMinikube,
  k8sBasics,
  networkingCrashCourse,
]

export const DEFAULT_COURSE_ID = 'hf-agents'

export function findCourse(courseId: string | null | undefined): Course | undefined {
  if (!courseId) return undefined
  return courses.find((course) => course.id === courseId)
}

/** Rebuilds the registry with an extra course — used by tests and by future data packs. */
export function withCourse(course: Course, base: readonly Course[] = courses): readonly Course[] {
  return [...base.filter((item) => item.id !== course.id), course]
}
