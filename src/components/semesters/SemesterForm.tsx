import { Plus } from 'lucide-react'

interface SemesterFormProps {
  onAddSemester: () => void
}

export function SemesterForm({ onAddSemester }: SemesterFormProps) {
  return (
    <div className="my-6 flex justify-center">
      <button
        onClick={onAddSemester}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2196f3] px-4 py-3 text-white transition-colors hover:bg-[#147ac5] max-[700px]:rounded-full"
        type="button"
      >
        <Plus size={18} />
        Adicionar Novo Semestre
      </button>
    </div>
  )
}
