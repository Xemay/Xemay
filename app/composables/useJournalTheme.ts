type JournalTheme = 'dark' | 'light'

export function useJournalTheme() {
  const theme = useState<JournalTheme>('journal-theme', () => 'dark')

  function applyTheme(nextTheme: JournalTheme, persist = true) {
    theme.value = nextTheme
    if (!import.meta.client) return

    document.documentElement.dataset.theme = nextTheme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', nextTheme === 'light' ? '#f3f6f8' : '#0f1115')
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', nextTheme)

    if (persist) {
      try { localStorage.setItem('poise-theme', nextTheme) } catch { /* The switch still works when storage is unavailable. */ }
    }
  }

  function initializeTheme() {
    let savedTheme = document.documentElement.dataset.theme
    try { savedTheme = localStorage.getItem('poise-theme') ?? savedTheme } catch { /* Keep the in-memory preference if storage is blocked. */ }
    applyTheme(savedTheme === 'light' ? 'light' : 'dark', false)
  }

  function toggleTheme() { applyTheme(theme.value === 'dark' ? 'light' : 'dark') }

  return { theme, initializeTheme, toggleTheme }
}
