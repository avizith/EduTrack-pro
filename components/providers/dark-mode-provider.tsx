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
    
    const storedSettings = localStorage.getItem('userSettings')
    if (storedSettings) {
      const settings = JSON.parse(storedSettings)
      if (settings.darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
    
    const handleStorageChange = () => {
      const updatedSettings = localStorage.getItem('userSettings')
      if (updatedSettings) {
        const settings = JSON.parse(updatedSettings)
        if (settings.darkMode) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  if (!mounted) return null

  return <>{children}</>
}
