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
      className="grid w-full grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(8rem,0.7fr)_minmax(8rem,0.7fr)_minmax(10rem,1fr)_auto_auto]"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor={`${formId}-name`}>
        Nome da disciplina
      </label>
      <input
        className="field"
        id={`${formId}-name`}
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label className="sr-only" htmlFor={`${formId}-hours`}>
        Carga horária
      </label>
      <select
        className="field"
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

      <label className="sr-only" htmlFor={`${formId}-status`}>
        Situação da disciplina
      </label>
      <select
        className="field"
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

      <button className="button-primary" type="submit" aria-label="Salvar disciplina">
        <Check size={18} />
      </button>
      <button
        className="button-danger"
        type="button"
        onClick={onCancel}
        aria-label="Cancelar edição"
      >
        <X size={18} />
      </button>
    </form>
  )
}
