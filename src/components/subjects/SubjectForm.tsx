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
      className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(8rem,0.7fr)_minmax(8rem,0.7fr)_minmax(10rem,1fr)_auto]"
      onSubmit={handleSubmit}
    >
      <div className="min-w-0">
        <label
          className="mb-1.5 block text-xs font-medium text-[color:var(--color-text-muted)]"
          htmlFor={`${formId}-name`}
        >
          Nome da disciplina
        </label>
        <input
          className="field"
          id={`${formId}-name`}
          type="text"
          placeholder="Ex.: Cálculo I"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>
      <div className="min-w-0">
        <label
          className="mb-1.5 block text-xs font-medium text-[color:var(--color-text-muted)]"
          htmlFor={`${formId}-hours`}
        >
          Carga horária
        </label>
        <select
          className="field"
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
      </div>
      <div className="min-w-0">
        <label
          className="mb-1.5 block text-xs font-medium text-[color:var(--color-text-muted)]"
          htmlFor={`${formId}-grade`}
        >
          Nota
        </label>
        <input
          className="field"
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
      </div>
      <div className="min-w-0">
        <label
          className="mb-1.5 block text-xs font-medium text-[color:var(--color-text-muted)]"
          htmlFor={`${formId}-status`}
        >
          Situação
        </label>
        <select
          className="field"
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
      </div>

      <button className="button-primary sm:col-span-2 lg:col-span-1" type="submit">
        <Plus size={18} />
        Adicionar
      </button>
    </form>
  )
}
