;(() => {
  const root = document.documentElement
  let savedTheme = null

  try {
    savedTheme = localStorage.getItem('theme')
  } catch {
    savedTheme = null
  }

  let prefersDark = false
  try {
    prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    prefersDark = false
  }

  root.dataset.theme =
    savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : prefersDark ? 'dark' : 'light'
})()
