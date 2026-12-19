export interface Subject {
  id: number
  name: string
  hours: number
  grade: number
  status: SubjectStatus
}

export type NewSubject = Omit<Subject, 'id'>

export const subjectStatuses = [
  'Aprovado',
  'Aprovado Média',
  'Aproveitado',
  'Reprovado',
  'Trancado',
  'Matriculado',
] as const

export type SubjectStatus = (typeof subjectStatuses)[number]
