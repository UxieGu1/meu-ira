import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Subject } from '@/types/Subject'
import { SubjectEditForm } from './SubjectEditForm'

interface SubjectItemProps {
  subject: Subject
  onRemove: (subjectId: number) => void
  onUpdate: (subject: Subject) => void
}

export function SubjectItem({ subject, onRemove, onUpdate }: SubjectItemProps) {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <li className="rounded-lg bg-[var(--subject-bg)] p-3 shadow-[var(--subject-shadow)]">
      {isEditing ? (
        <SubjectEditForm
          subject={subject}
          onSave={(updatedSubject) => {
            onUpdate(updatedSubject)
            setIsEditing(false)
          }}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,4fr)_1fr_1fr_1.5fr_auto_auto] sm:gap-4">
          <span className="font-semibold">{subject.name}</span>
          <span className="text-[color:var(--text-secondary)]">
            {subject.hours < 0 ? '~' : `${subject.hours}h`}
          </span>
          <span className="font-bold text-[#2196f3]">
            {subject.grade < 0 ? 'N/A' : subject.grade.toFixed(1)}
          </span>
          <span className="capitalize text-[color:var(--text-secondary)]">{subject.status}</span>
          <button
            className="justify-self-start rounded p-2 text-[color:var(--text-secondary)] transition-colors hover:bg-blue-500/10 hover:text-blue-500 sm:justify-self-center"
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label={`Editar disciplina ${subject.name}`}
          >
            <Pencil size={18} />
          </button>
          <button
            className="justify-self-start rounded p-2 text-[color:var(--text-secondary)] transition-colors hover:bg-red-500/10 hover:text-red-500 sm:justify-self-center"
            type="button"
            onClick={() => onRemove(subject.id)}
            aria-label={`Remover disciplina ${subject.name}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}
    </li>
  )
}
