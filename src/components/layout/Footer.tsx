import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Footer = () => {
  return (
    <>
      <footer className="bg-[var(--section-bg)] p-4 text-center text-[color:var(--text-color)]">
        <p className="mb-1.5">
          Desenvolvido com <FontAwesomeIcon icon={faHeart} /> para UFC
        </p>
        <p>
          © 2026 <a href="https://github.com/UxieGu1">Guilherme Freires de Sousa</a> | Licenciado
          sob Apache License 2.0
        </p>
      </footer>
    </>
  )
}

export default Footer
