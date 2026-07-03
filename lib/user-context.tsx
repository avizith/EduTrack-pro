'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

interface User {
  id: number
  name: string
  email: string
  isAdmin: boolean
  department?: string
  semester?: number
  cgpa?: number
  status?: string
  profileImage?: string
  courses?: any[]
  phone?: string
  bio?: string
}

interface UserContextType {
  user: User | null
  updateUser: (updates: Partial<User>) => void
  setUser: (user: User | null) => void
  refreshUser: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUserState(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing user from localStorage:', error)
      }
    }
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setUserState((prevUser) => {
      if (!prevUser) return prevUser
      
      const updatedUser = { ...prevUser, ...updates }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      window.dispatchEvent(
        new CustomEvent('userUpdated', { detail: updatedUser })
      )
      
      return updatedUser
    })
  }, [])

  const setUser = useCallback((newUser: User | null) => {
    setUserState(newUser)
    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser))
      window.dispatchEvent(
        new CustomEvent('userUpdated', { detail: newUser })
      )
    } else {
      localStorage.removeItem('user')
      window.dispatchEvent(
        new CustomEvent('userUpdated', { detail: null })
      )
    }
  }, [])

  const refreshUser = useCallback(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUserState(parsed)
        window.dispatchEvent(
          new CustomEvent('userUpdated', { detail: parsed })
        )
      } catch (error) {
        console.error('Error refreshing user:', error)
      }
    }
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
