import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Subject } from '@/types/Subject'
import { SubjectEditForm } from './SubjectEditForm'

const statusClassNames: Record<Subject['status'], string> = {
  Aprovado: 'status-approved',
  'Aprovado Média': 'status-approved',
  Aproveitado: 'status-credited',
  Reprovado: 'status-failed',
  Trancado: 'status-locked',
  Matriculado: 'status-enrolled',
}

interface SubjectItemProps {
  subject: Subject
  onRemove: (subjectId: number) => void
  onUpdate: (subject: Subject) => void
}

export function SubjectItem({ subject, onRemove, onUpdate }: SubjectItemProps) {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <li className="rounded-xl border border-[color:var(--color-border)] bg-[var(--color-surface)] p-3 sm:p-4">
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
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="break-words font-semibold">{subject.name}</p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 sm:gap-x-8">
              <div>
                <span className="block text-xs text-[color:var(--color-text-muted)]">
                  Carga horária
                </span>
                <span className="text-sm">
                  {subject.hours < 0 ? 'Indisponível' : `${subject.hours}h`}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[color:var(--color-text-muted)]">Nota</span>
                <span className="numeric-value text-sm font-semibold text-[color:var(--color-primary)]">
                  {subject.grade < 0 ? '—' : subject.grade.toFixed(1)}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="mb-1 block text-xs text-[color:var(--color-text-muted)]">
                  Situação
                </span>
                <span className={`status-badge ${statusClassNames[subject.status]}`}>
                  {subject.status}
                </span>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 gap-1 border-t border-[color:var(--color-border)] pt-2 sm:border-0 sm:pt-0">
            <button
              className="icon-button hover:bg-[color-mix(in_srgb,var(--color-primary)_12%,transparent)] hover:text-[color:var(--color-primary)]"
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Editar disciplina ${subject.name}`}
            >
              <Pencil size={18} aria-hidden="true" />
            </button>
            <button
              className="icon-button hover:bg-[color-mix(in_srgb,var(--color-danger)_12%,transparent)] hover:text-[color:var(--color-danger)]"
              type="button"
              onClick={() => onRemove(subject.id)}
              aria-label={`Remover disciplina ${subject.name}`}
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </li>
  )
}
