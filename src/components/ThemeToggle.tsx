import { useState } from 'react'
import { MoonIcon, SunIcon } from './Icons'

type Theme = 'light' | 'dark'

// index.html sets the initial theme before React mounts; this only flips it.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme as Theme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  const flip = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('fefw-theme', next)
    } catch {
      // Storage unavailable: the choice just won't persist.
    }
    setTheme(next)
  }

  return (
    <button className="chip themeToggle" onClick={flip} title={`Switch to ${next} mode`}>
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
