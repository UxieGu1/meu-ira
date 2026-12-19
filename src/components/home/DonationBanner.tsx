import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useRef, useState } from 'react'
import { Copy, X } from 'lucide-react'

const pixCode = '094.453.623-90'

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
        className="my-5 overflow-hidden rounded-lg border border-[color:var(--border-color)] bg-[var(--form-bg)] transition-colors duration-300"
        aria-label="Apoie o projeto"
      >
        <button
          className="block w-full cursor-pointer select-none overflow-hidden bg-[#252525] py-3 text-white"
          type="button"
          onClick={() => {
            setCopyMessage('')
            setIsOpen(true)
          }}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <span
            className="flex w-max animate-[walk_24s_linear_infinite] motion-reduce:animate-none"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }, (_, index) => (
              <span className="whitespace-nowrap" key={index}>
                Me doe um crédito do RU •{' '}
              </span>
            ))}
          </span>
          <span className="sr-only">Abrir opções de doação por Pix</span>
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
            <section className="relative my-auto w-full max-w-[400px] rounded-xl bg-[var(--section-bg)] p-6 text-center text-[color:var(--text-color)] shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
              <button
                ref={closeButtonRef}
                className="absolute right-3 top-3 rounded p-2 text-[color:var(--text-secondary)] hover:text-[color:var(--text-color)]"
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
              <button
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1de840] px-5 py-3 font-semibold text-[#17211a] transition hover:brightness-95 active:scale-[0.98]"
                type="button"
                onClick={copyPixCode}
              >
                <Copy size={18} />
                Copiar chave Pix
              </button>
              <details className="mt-4 text-left text-sm">
                <summary className="cursor-pointer text-[color:var(--text-secondary)]">
                  Mostrar código Pix
                </summary>
                <textarea
                  className="mt-2 w-full resize-none rounded border border-[color:var(--border-color)] bg-[var(--container-bg)] p-2 text-xs text-[color:var(--text-color)]"
                  aria-label="Código Pix para cópia manual"
                  readOnly
                  rows={3}
                  value={pixCode}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </details>
              <output className="mt-3 block min-h-5 text-sm" aria-live="polite">
                {copyMessage}
              </output>
            </section>
          </div>
        </dialog>
      )}
    </>
  )
}
