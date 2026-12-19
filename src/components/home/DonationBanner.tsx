import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useRef, useState } from 'react'
import { Copy, X } from 'lucide-react'

const pixCode =
  '00020126330014BR.GOV.BCB.PIX0111094453623905204000053039865802BR5925Guilherme Freires de Sous6009SAO PAULO62140510JWv5Fzmwig63048B90'

export function DonationBanner() {
  const [isOpen, setIsOpen] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    closeButtonRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixCode)
      setCopyMessage('Chave Pix copiada.')
    } catch {
      setCopyMessage('Não foi possível copiar. Selecione e copie o código manualmente.')
    }
  }

  return (
    <>
      <section
        id="doe"
        className="my-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-[color:var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center sm:px-5"
        aria-label="Apoie o projeto"
      >
        <div>
          <h2 className="font-semibold">Ajude a manter o projeto</h2>
          <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
            Se este painel é útil para você, apoie o desenvolvimento.
          </p>
        </div>
        <button
          className="button-secondary w-full sm:w-auto"
          type="button"
          onClick={() => {
            setCopyMessage('')
            setIsOpen(true)
          }}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          Apoiar com Pix
        </button>
      </section>

      {isOpen && (
        <dialog
          ref={dialogRef}
          className="fixed inset-0 z-[9999] m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-4 backdrop:bg-transparent"
          onClose={() => setIsOpen(false)}
          aria-labelledby="donation-dialog-title"
        >
          <button
            className="absolute inset-0 h-full w-full cursor-default bg-black/70"
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar janela de doação"
            tabIndex={-1}
          />
          <div className="relative z-10 flex min-h-full items-center justify-center">
            <section className="surface-panel relative my-auto w-full max-w-[400px] p-6 text-center text-[color:var(--color-text)] shadow-[var(--shadow-card)]">
              <button
                ref={closeButtonRef}
                className="icon-button absolute right-3 top-3"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar janela de doação"
              >
                <X size={20} />
              </button>

              <h2 id="donation-dialog-title" className="mb-3 pr-8 text-xl font-bold">
                Apoie o projeto
              </h2>
              <p className="mb-4 text-sm text-[color:var(--text-secondary)]">
                Escaneie o QR Code ou copie o código Pix.
              </p>
              <div className="mx-auto mb-4 inline-block rounded-lg bg-white p-3">
                <QRCodeSVG value={pixCode} size={200} level="M" />
              </div>
              <button className="button-primary" type="button" onClick={copyPixCode}>
                <Copy size={18} />
                Copiar chave Pix
              </button>
              <details className="mt-4 text-left text-sm">
                <summary className="cursor-pointer text-[color:var(--text-secondary)]">
                  Mostrar código Pix
                </summary>
                <textarea
                  className="field mt-2 resize-none text-xs"
                  aria-label="Código Pix para cópia manual"
                  readOnly
                  rows={3}
                  value={pixCode}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </details>
              <output
                className="mt-3 block min-h-5 text-sm text-[color:var(--color-text-muted)]"
                aria-live="polite"
              >
                {copyMessage}
              </output>
            </section>
          </div>
        </dialog>
      )}
    </>
  )
}
