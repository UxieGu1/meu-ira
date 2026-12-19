import type { Semester } from '@/types/Semester'
import type { Subject } from '@/types/Subject'
import type { NewSubject } from '@/types/Subject'
import { Trash2 } from 'lucide-react'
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

  return (
    <article className="overflow-hidden rounded-lg border border-[color:var(--border-color)] bg-[var(--section-bg)] shadow-[var(--subject-shadow)]">
      <header className="flex items-center justify-between gap-4 border-b border-[color:var(--border-color)] bg-[var(--locked-header-bg)] p-4">
        <h2 className="text-lg font-bold">{semester.name}</h2>
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#2196f3]">
            IRA: {semesterIra === null ? 'N/A' : semesterIra.toFixed(3)}
          </span>
          <button
            className="rounded p-2 text-[color:var(--text-secondary)] transition-colors hover:bg-red-500/10 hover:text-red-500"
            type="button"
            onClick={() => onRemoveSemester(semester.id)}
            aria-label={`Remover ${semester.name}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      <div className="bg-[var(--form-bg)] p-4">
        <SubjectForm onAddSubject={(subject) => onAddSubject(semester.id, subject)} />
      </div>

      <SubjectList
        subjects={semester.subjects}
        onRemoveSubject={(subjectId) => onRemoveSubject(semester.id, subjectId)}
        onUpdateSubject={(subject) => onUpdateSubject(semester.id, subject)}
      />
    </article>
  )
}
