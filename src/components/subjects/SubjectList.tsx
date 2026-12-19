import type { Subject } from '@/types/Subject'
import { SubjectItem } from './SubjectItem'

interface SubjectListProps {
  subjects: Subject[]
  onRemoveSubject: (subjectId: number) => void
  onUpdateSubject: (subject: Subject) => void
}

export function SubjectList({ subjects, onRemoveSubject, onUpdateSubject }: SubjectListProps) {
  return (
    <ul className="flex flex-col gap-2.5 bg-[var(--color-background)] p-3 sm:p-4">
      {subjects.length === 0 ? (
        <li className="rounded-lg border border-dashed border-[color:var(--color-border)] p-5 text-center text-sm text-[color:var(--color-text-muted)]">
          Nenhuma disciplina adicionada neste semestre.
        </li>
      ) : (
        subjects.map((subject) => (
          <SubjectItem
            key={subject.id}
            subject={subject}
            onRemove={onRemoveSubject}
            onUpdate={onUpdateSubject}
          />
        ))
      )}
    </ul>
  )
}
