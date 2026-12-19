import type { Semester } from '@/types/Semester'
import type { Subject } from '@/types/Subject'
import type { NewSubject } from '@/types/Subject'
import { ChevronDown, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { SubjectForm } from '@/components/subjects/SubjectForm'
import { SubjectList } from '@/components/subjects/SubjectList'
import { calculateSemesterIRA } from '@/utils/iraCalculator'

interface SemesterCardProps {
  semester: Semester
  onAddSubject: (semesterId: number, subject: NewSubject) => void
  onRemoveSubject: (semesterId: number, subjectId: number) => void
  onUpdateSubject: (semesterId: number, subject: Subject) => void
  onRemoveSemester: (semesterId: number) => void
}

export function SemesterCard({
  semester,
  onAddSubject,
  onRemoveSubject,
  onUpdateSubject,
  onRemoveSemester,
}: SemesterCardProps) {
  const semesterIra = calculateSemesterIRA(semester.subjects)
  const [isExpanded, setIsExpanded] = useState(true)
  const contentId = `semester-content-${semester.id}`

  return (
    <article className="surface-panel overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
        <button
          className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left"
          type="button"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          aria-expanded={isExpanded}
          aria-controls={contentId}
        >
          <ChevronDown
            className={`shrink-0 text-[color:var(--color-text-muted)] transition-transform ${isExpanded ? '' : '-rotate-90'}`}
            size={18}
            aria-hidden="true"
          />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{semester.name}</span>
            <span className="mt-0.5 block text-xs text-[color:var(--color-text-muted)]">
              Semestre {semester.number} · {semester.subjects.length}{' '}
              {semester.subjects.length === 1 ? 'disciplina' : 'disciplinas'}
            </span>
          </span>
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <span className="numeric-value rounded-lg bg-[var(--color-surface-raised)] px-3 py-2 text-sm font-semibold text-[color:var(--color-primary)]">
            IRA {semesterIra === null ? '—' : semesterIra.toFixed(3)}
          </span>
          <button
            className="icon-button hover:bg-[color-mix(in_srgb,var(--color-danger)_12%,transparent)] hover:text-[color:var(--color-danger)]"
            type="button"
            onClick={() => onRemoveSemester(semester.id)}
            aria-label={`Remover ${semester.name}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      {isExpanded && (
        <div className="border-t border-[color:var(--color-border)]" id={contentId}>
          <div className="bg-[var(--color-surface-raised)] p-4 sm:p-5">
            <h3 className="mb-3 text-sm font-semibold">Adicionar disciplina</h3>
            <SubjectForm onAddSubject={(subject) => onAddSubject(semester.id, subject)} />
          </div>
          <SubjectList
            subjects={semester.subjects}
            onRemoveSubject={(subjectId) => onRemoveSubject(semester.id, subjectId)}
            onUpdateSubject={(subject) => onUpdateSubject(semester.id, subject)}
          />
        </div>
      )}
    </article>
  )
}
