'use client'

import { useEffect, useState } from 'react'

export default function DarkModeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Prefer cookie-stored theme, fall back to system
    const match = document.cookie.match(/(?:^|; )theme=([^;]+)/)
    const theme = match ? decodeURIComponent(match[1]) : null
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark')
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark')
    }
    
    // no storage listener needed since cookies aren't reactive in-window
    return
  }, [])

  if (!mounted) return null

  return <>{children}</>
}
