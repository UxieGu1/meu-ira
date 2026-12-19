import { Plus } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { subjectStatuses, type NewSubject, type SubjectStatus } from '@/types/Subject'

interface SubjectFormProps {
  onAddSubject: (subject: NewSubject) => void
}

export function SubjectForm({ onAddSubject }: SubjectFormProps) {
  const formId = useId()
  const [name, setName] = useState('')
  const [hours, setHours] = useState(64)
  const [grade, setGrade] = useState('')
  const [status, setStatus] = useState<SubjectStatus>('Aprovado Média')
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

    onAddSubject({
      name: name.trim(),
      hours,
      grade: numericGrade,
      status,
    })
    setName('')
    setGrade('')
  }

  return (
    <form
      className="grid grid-cols-1 items-center gap-2.5 md:grid-cols-[minmax(0,4fr)_1fr_1fr_1.5fr_auto]"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor={`${formId}-name`}>
        Nome da disciplina
      </label>
      <input
        className="min-w-0 rounded border border-[color:var(--border-color)] bg-[var(--subject-bg)] px-3 py-2 text-[color:var(--text-color)]"
        id={`${formId}-name`}
        type="text"
        placeholder="Nome da disciplina"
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
          const nextStatus = event.target.value as SubjectStatus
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
        className="inline-flex items-center justify-center gap-2 rounded bg-[#4caf50] px-4 py-2 text-white transition-colors hover:bg-[#45a049]"
        type="submit"
      >
        <Plus size={18} />
        Adicionar
      </button>
    </form>
  )
}
