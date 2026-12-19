import { faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[color:var(--color-border)] bg-[var(--color-surface)] px-4 py-6 text-center text-sm text-[color:var(--color-text-muted)]">
      <p className="mb-1.5">
        Desenvolvido com{' '}
        <FontAwesomeIcon className="text-[color:var(--color-danger)]" icon={faHeart} /> para a UFC
      </p>
      <p>
        © 2026{' '}
        <a
          className="text-[color:var(--color-text)] underline-offset-4 hover:underline"
          href="https://github.com/UxieGu1"
        >
          Guilherme Freires de Sousa
        </a>{' '}
        · Apache License 2.0
      </p>
    </footer>
  )
}

export default Footer
