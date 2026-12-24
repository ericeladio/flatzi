import type { Course } from '../types'
import { aiCodeConfig } from './aiCodeConfig'
import { goGinFramework } from './goGinFramework'
import { hackathonApp } from './hackathonApp'
import { helloMinikube } from './helloMinikube'
import { hfAgents } from './hfAgents'
import { k8sBasics } from './k8sBasics'
import { learnGoWithTests } from './learnGoWithTests'
import { networkingCrashCourse } from './networkingCrashCourse'
import { piAgentEngineering } from './piAgentEngineering'
import { rustDesdeCero } from './rustDesdeCero'
import { tsAgents } from './tsAgents'
import { yaziFileManager } from './yaziFileManager'

/** Single registry: adding a course is a new data module plus one line here. */
export const courses: readonly Course[] = [
  hfAgents,
  tsAgents,
  piAgentEngineering,
  helloMinikube,
  k8sBasics,
  networkingCrashCourse,
  yaziFileManager,
  rustDesdeCero,
  goGinFramework,
  aiCodeConfig,
  hackathonApp,
  learnGoWithTests,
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
