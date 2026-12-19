import type { Semester } from '@/types/Semester'
import type { Subject } from '@/types/Subject'

export function calculateSemesterIRA(subjects: Subject[]): number | null {
  const gradedSubjects = subjects.filter((subject) => subject.grade >= 0 && subject.hours > 0)
  const totalHours = gradedSubjects.reduce((total, subject) => total + subject.hours, 0)

  if (totalHours === 0) return null

  const weightedGrades = gradedSubjects.reduce(
    (total, subject) => total + subject.grade * subject.hours,
    0,
  )

  return weightedGrades / totalHours
}

export function calculateTotalIRA(semesters: Semester[]): number {
  let weightedGrades = 0
  let weightedHours = 0
  let gradedHours = 0
  let lockedHours = 0

  for (const semester of semesters) {
    for (const subject of semester.subjects) {
      if (subject.status === 'Trancado') {
        lockedHours += Math.max(0, subject.hours)
      } else if (subject.grade >= 0 && subject.hours > 0) {
        const semesterWeight = Math.min(semester.number, 6)
        weightedGrades += semesterWeight * subject.hours * subject.grade
        weightedHours += semesterWeight * subject.hours
        gradedHours += subject.hours
      }
    }
  }

  if (weightedHours === 0) return 0

  const totalHours = gradedHours + lockedHours
  const lockedPenalty = totalHours > 0 ? 1 - (0.5 * lockedHours) / totalHours : 1
  return (weightedGrades / weightedHours) * lockedPenalty
}

export function calculatePercentile(ira: number, mean: number, standardDeviation: number): number {
  if (standardDeviation <= 0) return 0

  const zScore = (ira - mean) / standardDeviation
  if (zScore === 0) return 0.5

  const t = 1 / (1 + 0.2316419 * Math.abs(zScore))
  const density = 0.3989423 * Math.exp(-(zScore * zScore) / 2)
  let cumulativeProbability =
    density * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))

  if (zScore > 0) cumulativeProbability = 1 - cumulativeProbability
  return cumulativeProbability
}
