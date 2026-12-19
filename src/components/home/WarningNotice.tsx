import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const WarningNotice = () => {
  return (
    <div>
      <div className="mb-5 rounded-lg border border-[color:var(--warning-border)] bg-[var(--warning-bg)] p-[15px] text-[color:var(--warning-text)] transition-colors duration-300">
        <div className="mb-3 font-bold">
          <FontAwesomeIcon icon={faTriangleExclamation} /> Importante:
        </div>
        <div>
          • Este é um site estático, todo processamento é feito do lado do <b>cliente</b> (seus
          dados não saem do seu computador)
        </div>
        <div>
          • Cadeiras reprovadas por <b>falta</b> terão nota <b>0</b>
        </div>
      </div>
    </div>
  )
}

export default WarningNotice
