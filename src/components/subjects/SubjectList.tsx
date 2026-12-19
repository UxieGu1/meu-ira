import type { Subject } from '@/types/Subject'
import { SubjectItem } from './SubjectItem'

interface SubjectListProps {
  subjects: Subject[]
  onRemoveSubject: (subjectId: number) => void
  onUpdateSubject: (subject: Subject) => void
}

export function SubjectList({ subjects, onRemoveSubject, onUpdateSubject }: SubjectListProps) {
  return (
    <ul className="flex flex-col gap-2 bg-[var(--container-bg)] p-2">
      {subjects.length === 0 ? (
        <li className="p-3 text-center text-sm text-[color:var(--text-secondary)]">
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
