import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useTheme } from '@/hooks/useTheme'
import logo from '@/assets/logo.png'

const Header = () => {
  const { isLightMode, themeError, toggleTheme } = useTheme()
  const counterUrl = new URL('https://hitscounter.dev/api/hit')
  counterUrl.searchParams.set('url', new URL(window.location.pathname, window.location.origin).href)
  counterUrl.searchParams.set('label', '')
  counterUrl.searchParams.set('icon', 'eye-fill')
  counterUrl.searchParams.set('color', '#241f31')
  counterUrl.searchParams.set('message', '')
  counterUrl.searchParams.set('style', 'social')
  counterUrl.searchParams.set('tz', 'UTC')

  return (
    <header className="border-b border-[color:var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex min-h-16 w-full max-w-[76rem] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <a
          className="flex min-w-0 items-center gap-3 text-[color:var(--color-text)] no-underline"
          href="/"
          aria-label="Meu IRA, início"
        >
          <img className="h-12 w-11 shrink-0" src={logo} alt="" />
          <span className="truncate text-lg font-bold tracking-tight">Meu IRA</span>
        </a>
        <nav className="flex items-center gap-2" aria-label="Navegação principal">
          <a
            className="rounded-lg px-3 py-2 text-sm font-medium text-[color:var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-raised)] hover:text-[color:var(--color-text)] max-[420px]:px-2"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/UxieGu1/meu-ira?tab=readme-ov-file#doe"
          >
            Apoie o projeto
          </a>
          <a
            className="icon-button"
            href="https://github.com/UxieGu1/meu-ira"
            aria-label="Repositório do Meu IRA no GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <button
            className="icon-button border border-[color:var(--color-border)]"
            onClick={toggleTheme}
            id="theme-toggle"
            type="button"
            aria-label={`Alternar para tema ${isLightMode ? 'escuro' : 'claro'}`}
            title={`Tema ${isLightMode ? 'claro' : 'escuro'}`}
          >
            <FontAwesomeIcon icon={isLightMode ? faSun : faMoon} />
          </button>
        </nav>
      </div>
      {themeError && (
        <output
          className="mx-auto block w-full max-w-[76rem] px-4 pb-2 text-xs text-[color:var(--color-danger)]"
          aria-live="polite"
        >
          {themeError}
        </output>
      )}
      <img className="sr-only" src={counterUrl.toString()} alt="Contador de visualizações" />
    </header>
  )
}

export default Header
