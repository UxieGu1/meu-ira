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
  const [confirmClear, setConfirmClear] = useState(false)
  const isError = message.startsWith('Não foi') || message.startsWith('O arquivo')
  const isSuccess =
    message === 'Backup exportado.' ||
    message === 'Backup importado com sucesso.' ||
    message === 'Dados removidos.'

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
    onClear()
    setConfirmClear(false)
    setMessage('Dados removidos.')
  }

  return (
    <section className="surface-panel my-6 p-4 sm:p-5" aria-labelledby="backup-heading">
      <div className="mb-4">
        <h2 className="text-lg font-bold" id="backup-heading">
          Backup dos dados
        </h2>
        <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
          Exporte seus dados para guardar uma cópia ou restaure um backup anterior.
        </p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button className="button-secondary" type="button" onClick={exportBackup}>
          <Download size={18} />
          Exportar backup
        </button>
        <label className="button-secondary cursor-pointer">
          <FileUp size={18} />
          Importar backup
          <input
            className="sr-only"
            type="file"
            accept=".json,application/json"
            onChange={importBackup}
          />
        </label>
        <button className="button-danger" type="button" onClick={() => setConfirmClear(true)}>
          <Trash2 size={18} />
          Limpar dados
        </button>
      </div>
      {confirmClear && (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[color:var(--color-danger)]/40 bg-[var(--warning-bg)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm" role="alert">
            Tem certeza? Esta ação apagará todos os semestres, disciplinas e estatísticas salvos.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              className="button-secondary"
              type="button"
              onClick={() => setConfirmClear(false)}
            >
              Cancelar
            </button>
            <button className="button-danger" type="button" onClick={clearData}>
              Apagar dados
            </button>
          </div>
        </div>
      )}
      <output
        className={`mt-3 block text-sm ${
          isError
            ? 'text-[color:var(--color-danger)]'
            : isSuccess
              ? 'text-[color:var(--color-success)]'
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
