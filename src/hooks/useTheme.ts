import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const [themeError, setThemeError] = useState('')

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystemTheme = () => {
      let savedTheme: string | null = null
      try {
        savedTheme = localStorage.getItem('theme')
      } catch {
        savedTheme = null
      }

      if (savedTheme === 'light' || savedTheme === 'dark') return

      const nextTheme = colorScheme.matches ? 'dark' : 'light'
      document.documentElement.dataset.theme = nextTheme
      setTheme(nextTheme)
    }

    colorScheme.addEventListener('change', followSystemTheme)
    return () => colorScheme.removeEventListener('change', followSystemTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    setThemeError('')

    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      setThemeError('Não foi possível salvar sua preferência de tema neste navegador.')
    }
  }

  return {
    isLightMode: theme === 'light',
    themeError,
    toggleTheme,
  }
}
