import { FileUp } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import type { Semester } from '@/types/Semester'
import { parseHistoryPdf } from '@/utils/historyParser'

interface HistoryImporterProps {
  onImport: (semesters: Semester[]) => boolean
}

const HistoryImporter = ({ onImport }: HistoryImporterProps) => {
  const [isParsing, setIsParsing] = useState(false)
  const [message, setMessage] = useState('')

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    setIsParsing(true)
    setMessage('Lendo histórico...')
    try {
      const semesters = await parseHistoryPdf(file)
      if (semesters.length === 0) {
        setMessage('Não encontrei disciplinas no formato esperado neste PDF.')
        return
      }

      if (!onImport(semesters)) {
        setMessage('Importação cancelada.')
        return
      }
      setMessage(`${semesters.length} semestre(s) importado(s) com sucesso.`)
    } catch (error) {
      setMessage(
        `Não foi possível importar o histórico: ${error instanceof Error ? error.message : String(error)}`,
      )
    } finally {
      input.value = ''
      setIsParsing(false)
    }
  }

  return (
    <div>
      <section className="mb-[30px] flex flex-col items-center gap-3 overflow-hidden rounded-lg border border-dashed border-[color:var(--border-bg)] bg-[var(--import-bg)] p-[30px] text-center text-xl text-[color:var(--import-text)] transition-colors duration-300">
        <label
          htmlFor="file-input"
          className={`flex items-center gap-2 text-lg font-semibold ${isParsing ? 'cursor-wait opacity-60' : 'cursor-pointer'}`}
        >
          <FileUp size={18} />
          {isParsing ? 'Importando histórico...' : 'Importar Histórico Escolar'}
        </label>
        <output className="text-sm" aria-live="polite">
          {message}
        </output>
      </section>
      <input
        type="file"
        id="file-input"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={handleFileChange}
        disabled={isParsing}
      />
    </div>
  )
}

export default HistoryImporter
