import { Check, X } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { subjectStatuses, type Subject } from '@/types/Subject'

interface SubjectEditFormProps {
  subject: Subject
  onSave: (subject: Subject) => void
  onCancel: () => void
}

export function SubjectEditForm({ subject, onSave, onCancel }: SubjectEditFormProps) {
  const formId = useId()
  const [name, setName] = useState(subject.name)
  const [hours, setHours] = useState(subject.hours)
  const [grade, setGrade] = useState(subject.grade < 0 ? '' : String(subject.grade))
  const [status, setStatus] = useState<Subject['status']>(
    subject.status === 'Aprovado Média' ? 'Aprovado' : subject.status,
  )
  const gradeNotRequired = status === 'Trancado' || status === 'Matriculado'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const numericGrade = gradeNotRequired ? -1 : Number(grade)

    if (
      !name.trim() ||
      (!gradeNotRequired &&
        (!grade || !Number.isFinite(numericGrade) || numericGrade < 0 || numericGrade > 10))
    ) {
      return
    }

    onSave({ ...subject, name: name.trim(), hours, grade: numericGrade, status })
  }

  return (
    <form
      className="grid w-full grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,4fr)_1fr_1fr_1.5fr_auto_auto]"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor={`${formId}-name`}>
        Nome da disciplina
      </label>
      <input
        className="min-w-0 rounded border border-[color:var(--border-color)] bg-[var(--subject-bg)] px-3 py-2 text-[color:var(--text-color)]"
        id={`${formId}-name`}
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label className="sr-only" htmlFor={`${formId}-hours`}>
        Carga horária
      </label>
      <select
        className="min-w-0 rounded border border-[color:var(--border-color)] bg-[var(--subject-bg)] px-3 py-2 text-[color:var(--text-color)]"
        id={`${formId}-hours`}
        value={hours}
        onChange={(event) => setHours(Number(event.target.value))}
      >
        <option value={-1}>Carga indisponível</option>
        {[32, 64, 96].map((option) => (
          <option key={option} value={option}>
            {option}h
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor={`${formId}-grade`}>
        Nota
      </label>
      <input
        className="min-w-0 rounded border border-[color:var(--border-color)] bg-[var(--subject-bg)] px-3 py-2 text-[color:var(--text-color)] disabled:opacity-60"
        id={`${formId}-grade`}
        type="number"
        placeholder={gradeNotRequired ? 'Sem nota' : 'Nota (0–10)'}
        min="0"
        max="10"
        step="0.1"
        value={grade}
        onChange={(event) => setGrade(event.target.value)}
        disabled={gradeNotRequired}
        required={!gradeNotRequired}
      />

      <label className="sr-only" htmlFor={`${formId}-status`}>
        Situação da disciplina
      </label>
      <select
        className="min-w-0 rounded border border-[color:var(--border-color)] bg-[var(--subject-bg)] px-3 py-2 text-[color:var(--text-color)]"
        id={`${formId}-status`}
        value={status}
        onChange={(event) => {
          const nextStatus = event.target.value as Subject['status']
          setStatus(nextStatus)
          if (nextStatus === 'Trancado' || nextStatus === 'Matriculado') setGrade('')
        }}
      >
        {subjectStatuses.map((subjectStatus) => (
          <option key={subjectStatus} value={subjectStatus}>
            {subjectStatus}
          </option>
        ))}
      </select>

      <button
        className="inline-flex items-center justify-center rounded bg-[#4caf50] p-2 text-white hover:bg-[#45a049]"
        type="submit"
        aria-label="Salvar disciplina"
      >
        <Check size={18} />
      </button>
      <button
        className="inline-flex items-center justify-center rounded bg-red-500 p-2 text-white hover:bg-red-600"
        type="button"
        onClick={onCancel}
        aria-label="Cancelar edição"
      >
        <X size={18} />
      </button>
    </form>
  )
}
