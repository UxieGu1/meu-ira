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
    <section className="mb-6 grid gap-5">
      {semesters.length === 0 ? (
        <p className="p-5 text-center text-[color:var(--text-secondary)]">
          Nenhum semestre cadastrado. Adicione um semestre para começar.
        </p>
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
    </section>
  )
}
