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
    <>
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[color:var(--border-color)] bg-[var(--header-bg)] px-6 py-4 text-white shadow-[0_2px_10px_rgba(0,0,0,0.1)] max-[700px]:justify-center">
        <div className="flex flex-row items-center gap-[14px]">
          <div className="">
            <img className="h-[42px] w-[42px]" src={logo} alt="" />
          </div>
          <h1 className="text-[1.6rem]">Meu IRA</h1>
        </div>
        <nav className="flex flex-wrap items-center gap-[14px] max-[700px]:justify-center max-[700px]:gap-2.5">
          <a
            className="animate-[rainbow_3s_ease_infinite] rounded bg-[linear-gradient(45deg,#ff6b6b,#4ecdc4,#45b7d1,#96ceb4,#ffeaa7,#fd79a8)] bg-[length:400%_400%] px-2.5 py-[5px] font-mono text-xs text-[#252525] no-underline shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-transform duration-300 hover:scale-105 hover:rotate-[5deg] active:scale-95"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/UxieGu1/meu-ira?tab=readme-ov-file#doe"
          >
            me doe uma pinga
          </a>
          <a
            className="text-[color:var(--fa-color)] text-xl transition-colors duration-300"
            href="https://github.com/UxieGu1/meu-ira"
            aria-label="Repositório do Meu IRA no GitHub"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <img className="max-w-full" src={counterUrl.toString()} alt="Contador de visualizações" />
          <button
            className="cursor-pointer whitespace-nowrap rounded-[20px] border border-[rgba(255,255,255,0.3)] bg-transparent p-4 text-sm text-white transition-colors duration-300 hover:bg-white/10"
            onClick={toggleTheme}
            id="theme-toggle"
            aria-label="Alternar tema"
          >
            <FontAwesomeIcon
              icon={isLightMode ? faSun : faMoon}
              className={isLightMode ? 'text-amber-300' : 'text-blue-400'}
            />
          </button>
          {themeError && (
            <output className="text-xs" aria-live="polite">
              {themeError}
            </output>
          )}
        </nav>
      </header>
    </>
  )
}

export default Header
