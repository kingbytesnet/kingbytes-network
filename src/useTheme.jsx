import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext({
  preference: 'system',
  resolved: 'light',
  setPreference: () => {},
})

function resolveTheme(pref) {
  if (pref === 'dark') return 'dark'
  if (pref === 'light') return 'light'
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'light'
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'system'
    } catch {
      return 'system'
    }
  })
  const [resolved, setResolved] = useState(() => resolveTheme(preference))

  useEffect(() => {
    if (preference === 'light' || preference === 'dark') {
      document.documentElement.dataset.theme = preference
    } else {
      delete document.documentElement.dataset.theme
    }
    try {
      localStorage.setItem('theme', preference)
    } catch {}
    setResolved(resolveTheme(preference))
  }, [preference])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (preference === 'system') setResolved(mq.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [preference])

  const value = useMemo(
    () => ({ preference, resolved, setPreference }),
    [preference, resolved]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}

// Iconos del toggle (sun / auto / moon)
function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </g>
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}
function AutoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1" fill="currentColor" />
      <rect x="13" y="13" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <path d="M7 11v2M7 17h2M11 7h2M17 13v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function ThemeToggle() {
  const { preference, setPreference } = useTheme()
  const options = [
    { value: 'light', label: 'Claro', Icon: SunIcon },
    { value: 'system', label: 'Automático', Icon: AutoIcon },
    { value: 'dark', label: 'Oscuro', Icon: MoonIcon },
  ]
  return (
    <div className="theme-toggle" role="group" aria-label="Tema claro u oscuro">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={'theme-toggle__btn' + (preference === value ? ' is-active' : '')}
          onClick={() => setPreference(value)}
          title={label}
          aria-pressed={preference === value}
        >
          <Icon />
        </button>
      ))}
    </div>
  )
}
