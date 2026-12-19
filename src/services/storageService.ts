import type { CourseStats } from '@/types/CourseStats'
import type { Semester } from '@/types/Semester'
import { subjectStatuses, type Subject, type SubjectStatus } from '@/types/Subject'

const STORAGE_KEY = 'meuIRA'

export interface AcademicData {
  semesters: Semester[]
  courseStats: CourseStats
}

export interface StorageLoadResult {
  data: AcademicData
  error: string | null
}

const emptyAcademicData = (): AcademicData => ({
  semesters: [],
  courseStats: { courseCode: '', media: null, desvio: null },
})

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function normalizeStatus(value: unknown): SubjectStatus | null {
  if (typeof value !== 'string') return null

  const normalized = value.trim().toLocaleLowerCase('pt-BR')
  return subjectStatuses.find((status) => status.toLocaleLowerCase('pt-BR') === normalized) ?? null
}

function normalizeSubject(value: unknown): Subject | null {
  if (!isRecord(value)) return null
  const status = normalizeStatus(value.status)

  if (
    typeof value.id !== 'number' ||
    !Number.isFinite(value.id) ||
    typeof value.name !== 'string' ||
    typeof value.hours !== 'number' ||
    !Number.isFinite(value.hours) ||
    typeof value.grade !== 'number' ||
    !Number.isFinite(value.grade) ||
    !status
  ) {
    return null
  }

  return {
    id: value.id,
    name: value.name,
    hours: value.hours,
    grade: value.grade,
    status,
  }
}

function normalizeAcademicData(value: unknown): AcademicData | null {
  if (!isRecord(value) || !Array.isArray(value.semesters)) return null

  const semesters: Semester[] = []
  for (const [index, rawSemester] of value.semesters.entries()) {
    if (!isRecord(rawSemester) || !Array.isArray(rawSemester.subjects)) return null

    const number =
      typeof rawSemester.number === 'number' && Number.isFinite(rawSemester.number)
        ? rawSemester.number
        : index + 1
    const id =
      typeof rawSemester.id === 'number' && Number.isFinite(rawSemester.id)
        ? rawSemester.id
        : index + 1
    const subjects = rawSemester.subjects.map(normalizeSubject)

    const validSubjects: Subject[] = []
    for (const subject of subjects) {
      if (!subject) return null
      validSubjects.push(subject)
    }

    semesters.push({
      id,
      number,
      name:
        typeof rawSemester.name === 'string' && rawSemester.name.trim()
          ? rawSemester.name
          : `${number}º Semestre`,
      subjects: validSubjects,
    })
  }

  let courseStats: CourseStats = { courseCode: '', media: null, desvio: null }
  if (value.courseStats !== undefined) {
    if (!isRecord(value.courseStats)) return null
    const { media, desvio } = value.courseStats
    if (
      (media !== null && (typeof media !== 'number' || !Number.isFinite(media))) ||
      (desvio !== null && (typeof desvio !== 'number' || !Number.isFinite(desvio)))
    ) {
      return null
    }

    courseStats = {
      courseCode:
        typeof value.courseStats.courseCode === 'string'
          ? value.courseStats.courseCode
          : media !== null || desvio !== null
            ? 'OUTRO'
            : '',
      media: typeof media === 'number' ? media : null,
      desvio: typeof desvio === 'number' ? desvio : null,
    }
  }

  return { semesters, courseStats }
}

export function loadAcademicData(): StorageLoadResult {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY)
    if (rawData === null) return { data: emptyAcademicData(), error: null }

    const data = normalizeAcademicData(JSON.parse(rawData) as unknown)
    if (data) return { data, error: null }

    return {
      data: emptyAcademicData(),
      error: 'Os dados salvos estão inválidos. Faça um backup antes de substituir os dados.',
    }
  } catch (error) {
    return {
      data: emptyAcademicData(),
      error: `Não foi possível carregar os dados salvos: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}

export function saveAcademicData(data: AcademicData): string | null {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return null
  } catch (error) {
    return `Não foi possível salvar os dados: ${error instanceof Error ? error.message : String(error)}`
  }
}

export function parseBackupJson(json: string): { data: AcademicData | null; error: string | null } {
  try {
    const data = normalizeAcademicData(JSON.parse(json) as unknown)
    return data
      ? { data, error: null }
      : { data: null, error: 'O arquivo não contém um backup válido do Meu IRA.' }
  } catch (error) {
    return {
      data: null,
      error: `Não foi possível ler o backup: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}
