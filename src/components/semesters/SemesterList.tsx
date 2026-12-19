import type { Semester } from '@/types/Semester'
import type { Subject } from '@/types/Subject'
import type { NewSubject } from '@/types/Subject'
import { SemesterCard } from './SemesterCard'

interface SemesterListProps {
  semesters: Semester[]
  onAddSubject: (semesterId: number, subject: NewSubject) => void
  onRemoveSubject: (semesterId: number, subjectId: number) => void
  onUpdateSubject: (semesterId: number, subject: Subject) => void
  onRemoveSemester: (semesterId: number) => void
}

export function SemesterList({
  semesters,
  onAddSubject,
  onRemoveSubject,
  onUpdateSubject,
  onRemoveSemester,
}: SemesterListProps) {
  return (
    <div className="mb-6 grid gap-4">
      {semesters.length === 0 ? (
        <div className="surface-panel px-5 py-10 text-center">
          <p className="font-medium">Ainda não há semestres cadastrados</p>
          <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
            Adicione um semestre ou importe seu histórico para começar.
          </p>
        </div>
      ) : (
        semesters.map((semester) => (
          <SemesterCard
            key={semester.id}
            semester={semester}
            onAddSubject={onAddSubject}
            onRemoveSubject={onRemoveSubject}
            onUpdateSubject={onUpdateSubject}
            onRemoveSemester={onRemoveSemester}
          />
        ))
      )}
    </div>
  )
}
