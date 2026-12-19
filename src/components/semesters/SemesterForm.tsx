import { Plus } from 'lucide-react'

interface SemesterFormProps {
  onAddSemester: () => void
}

export function SemesterForm({ onAddSemester }: SemesterFormProps) {
  return (
    <div>
      <button onClick={onAddSemester} className="button-primary w-full sm:w-auto" type="button">
        <Plus size={18} />
        Adicionar Novo Semestre
      </button>
    </div>
  )
}
