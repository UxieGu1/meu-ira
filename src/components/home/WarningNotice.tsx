import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const WarningNotice = () => {
  return (
    <aside className="mb-6 flex gap-3 rounded-xl border border-[color:var(--warning-border)] bg-[var(--warning-bg)] p-4 text-sm leading-relaxed text-[color:var(--warning-text)]">
      <FontAwesomeIcon
        className="mt-0.5 shrink-0"
        icon={faTriangleExclamation}
        aria-hidden="true"
      />
      <div>
        <p className="mb-1 font-semibold">Informações importantes</p>
        <p>
          O processamento é feito no seu navegador e seus dados não saem do dispositivo. Disciplinas
          reprovadas por falta têm nota 0.
        </p>
      </div>
    </aside>
  )
}

export default WarningNotice
