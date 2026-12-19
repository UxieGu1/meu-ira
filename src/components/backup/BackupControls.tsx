import { Download, FileUp, Trash2 } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import type { AcademicData } from '@/services/storageService'
import { parseBackupJson } from '@/services/storageService'

interface BackupControlsProps {
  data: AcademicData
  onImport: (data: AcademicData) => void
  onClear: () => void
}

export function BackupControls({ data, onImport, onClear }: BackupControlsProps) {
  const [message, setMessage] = useState('')

  const exportBackup = () => {
    try {
      const backup = new Blob([JSON.stringify({ ...data, version: '1.0' }, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(backup)
      const link = document.createElement('a')
      link.href = url
      link.download = `meu-ira-backup-${new Date().toISOString().slice(0, 10)}.json`
      link.click()
      URL.revokeObjectURL(url)
      setMessage('Backup exportado.')
    } catch (error) {
      setMessage(
        `Não foi possível exportar o backup: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  }

  const importBackup = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    const input = event.currentTarget
    if (!file) return

    try {
      const result = parseBackupJson(await file.text())
      if (!result.data) {
        setMessage(result.error ?? 'O backup não pôde ser carregado.')
        return
      }

      if (!window.confirm('Isso substituirá todos os dados atuais. Deseja continuar?')) {
        setMessage('Importação cancelada.')
        return
      }

      onImport(result.data)
      setMessage('Backup importado com sucesso.')
    } catch (error) {
      setMessage(
        `Não foi possível importar o backup: ${error instanceof Error ? error.message : String(error)}`,
      )
    } finally {
      input.value = ''
    }
  }

  const clearData = () => {
    if (!window.confirm('Isso apagará todos os dados salvos. Deseja continuar?')) return
    onClear()
    setMessage('Dados removidos.')
  }

  return (
    <section className="my-5 rounded-lg border border-[color:var(--border-color)] bg-[var(--form-bg)] p-5">
      <h2 className="mb-4 text-lg font-bold">Backup dos dados</h2>
      <div className="flex flex-wrap gap-2.5">
        <button
          className="inline-flex items-center gap-2 rounded bg-[#17a2b8] px-4 py-2 text-white hover:bg-[#138496]"
          type="button"
          onClick={exportBackup}
        >
          <Download size={18} />
          Exportar backup
        </button>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#17a2b8] px-4 py-2 text-white hover:bg-[#138496]">
          <FileUp size={18} />
          Importar backup
          <input
            className="sr-only"
            type="file"
            accept=".json,application/json"
            onChange={importBackup}
          />
        </label>
        <button
          className="inline-flex items-center gap-2 rounded bg-[#dc3545] px-4 py-2 text-white hover:bg-[#c82333]"
          type="button"
          onClick={clearData}
        >
          <Trash2 size={18} />
          Limpar dados
        </button>
      </div>
      <output className="mt-3 block text-sm text-[color:var(--text-secondary)]" aria-live="polite">
        {message}
      </output>
    </section>
  )
}
