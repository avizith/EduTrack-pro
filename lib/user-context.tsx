'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

interface User {
  id: number | string
  name: string
  email: string
  isAdmin: boolean
  role?: string
  department?: string
  batch?: string
  gpa?: string | number
  status?: string
  profileImage?: string
  courses?: any[]
  phone?: string
  bio?: string
}

interface UserContextType {
  user: User | null
  updateUser: (updates: Partial<User>) => Promise<void> | void
  setUser: (user: User | null) => Promise<void> | void
  refreshUser: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/auth/session')
        if (res.ok) {
          const json = await res.json()
          if (json.data) {
            setUserState(json.data)
            return
          }
        }
      } catch (err) {
        console.error('Failed to load session from API', err)
      }
    }

    load()
  }, [])

  const updateUser = useCallback(async (updates: Partial<User>) => {
    setUserState((prevUser) => {
      if (!prevUser) return prevUser
      return { ...prevUser, ...updates }
    })

    const id = (updates as any).id ?? (user as any)?.id
    if (!id) return

    try {
      const payload = { ...(user as any), ...updates }
      await fetch('/api/students/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch (err) {
      console.error('Failed to persist user update to API', err)
    }
  }, [user])

  const setUser = useCallback(async (newUser: User | null) => {
    setUserState(newUser)
    if (newUser) {
      try {
        await fetch('/api/auth/session', { method: 'POST', body: JSON.stringify({ user: newUser }) })
      } catch (err) {
        console.error('Failed to set session via API', err)
      }
    } else {
      try {
        await fetch('/api/auth/logout', { method: 'POST' })
      } catch (err) {
        console.error('Failed to clear session via API', err)
      }
    }
  }, [])

  const refreshUser = useCallback(() => {
    async function refresh() {
      try {
        const res = await fetch('/api/auth/session')
        if (res.ok) {
          const json = await res.json()
          setUserState(json.data || null)
        }
      } catch (err) {
        console.error('Failed to refresh user from API', err)
      }
    }

    refresh()
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      refreshUser()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('userUpdated', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('userUpdated', handleStorageChange)
    }
  }, [refreshUser])

  const value: UserContextType = {
    user,
    updateUser,
    setUser,
    refreshUser,
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
