import { COURSES_PART_1, IconCourse } from './coursesDataPart1';
import { COURSES_PART_2 } from './coursesDataPart2';
import { COURSES_KNOWLEDGE } from './coursesDataKnowledge';

export type {
  IconCourse,
  CourseModule,
  CourseConceptNode,
  CourseQuizQuestion,
  ScientificBenchmark,
  ProjectPhaseChecklist,
  RiskDiagnosticRow,
  ProjectEconomicsProfile,
} from './coursesDataPart1';

export { getCourseProjectBlueprint } from './coursesMasteryEnrichment';
export type { CourseProjectBlueprint } from './coursesMasteryEnrichment';

export const ICON_COURSES: IconCourse[] = [
  ...COURSES_PART_1,
  ...COURSES_PART_2,
  ...COURSES_KNOWLEDGE,
];

export function getCourseByIconId(iconId: string): IconCourse | undefined {
  return ICON_COURSES.find((c) => c.iconId === iconId);
}

export interface CourseProgressMap {
  [iconId: string]: {
    completedModuleIds: string[];
    quizPassed: boolean;
    lastStudiedAt: string;
  };
}

const COURSES_PROGRESS_KEY = 'feedcalc_courses_progress_v1';

export function loadCourseProgress(): CourseProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(COURSES_PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as CourseProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveCourseProgress(progress: CourseProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(COURSES_PROGRESS_KEY, JSON.stringify(progress));
  } catch {}
}

export function getCourseCompletionPercent(
  course: IconCourse,
  progress: CourseProgressMap
): number {
  const rec = progress[course.iconId];
  if (!rec) return 0;
  const totalSteps = course.modules.length + (course.quiz.length > 0 ? 1 : 0);
  if (totalSteps === 0) return 0;
  const doneModules = rec.completedModuleIds.filter((id) =>
    course.modules.some((m) => m.id === id)
  ).length;
  const doneQuiz = rec.quizPassed ? 1 : 0;
  return Math.round(((doneModules + doneQuiz) / totalSteps) * 100);
}
