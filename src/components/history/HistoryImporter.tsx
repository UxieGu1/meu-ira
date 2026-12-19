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
  const isError = message.startsWith('Não foi') || message.startsWith('Não encontrei')
  const isSuccess = message.endsWith('importado(s) com sucesso.')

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
    <section
      className="mb-6 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-[color:var(--border-bg)] bg-[var(--import-bg)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      aria-busy={isParsing}
      aria-labelledby="history-import-title"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--color-primary)_16%,transparent)] text-[color:var(--color-primary)]">
          <FileUp size={21} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-semibold" id="history-import-title">
            Importar histórico escolar
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-[color:var(--color-text-muted)]">
            Selecione o PDF do SIGAA para preencher seus semestres e disciplinas automaticamente.
          </p>
        </div>
      </div>
      <label
        htmlFor="file-input"
        className={`button-primary shrink-0 ${isParsing ? 'cursor-wait opacity-60' : ''}`}
      >
        <FileUp size={18} aria-hidden="true" />
        {isParsing ? 'Importando...' : 'Selecionar PDF'}
      </label>
      <input
        type="file"
        id="file-input"
        accept=".pdf,application/pdf"
        className="sr-only"
        onChange={handleFileChange}
        disabled={isParsing}
      />
      <output
        className={`w-full text-sm sm:w-auto sm:max-w-xs sm:text-right ${
          isError
            ? 'font-medium text-[color:var(--color-danger)]'
            : isSuccess
              ? 'font-medium text-[color:var(--color-success)]'
              : 'text-[color:var(--color-text-muted)]'
        }`}
        aria-live="polite"
        role={isError ? 'alert' : 'status'}
      >
        {message}
      </output>
    </section>
  )
}

export default HistoryImporter
