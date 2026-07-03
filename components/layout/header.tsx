'use client'

import { Sun, Moon, Bell, Search, ChevronDown, LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useUser } from '@/lib/user-context'

export function Header() {
  const router = useRouter()
  const { user, setUser } = useUser()
  const [isDark, setIsDark] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    html.classList.toggle('dark')
    setIsDark(!isDark)
    localStorage.setItem('theme', isDark ? 'light' : 'dark')
  }

  const handleLogout = async () => {
    localStorage.removeItem('user')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userSettings')
    localStorage.removeItem('studentsData')
    localStorage.removeItem('profileImage')
    document.cookie = 'isLoggedIn=; path=/; max-age=0'
    setUser(null)
    setShowDropdown(false)
    await new Promise(resolve => setTimeout(resolve, 100))
    router.push('/login')
  }

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 h-20 glass border-b border-border/50 backdrop-blur-xl z-30 px-4 lg:px-6 sm:px-6 flex items-center justify-between">
      {/* Search Bar */}
      <motion.div
        className="flex-1 max-w-md ml-12 lg:ml-0 sm:ml-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className={`relative px-4 py-2 rounded-xl border transition-all duration-300 flex items-center gap-2 cursor-text ${
          searchFocused ? 'border-blue-500/50 bg-blue-500/5' : 'border-border/30 bg-white/5'
        }`}>
          <Search className="w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search students, courses..."
            className="flex-1 bg-transparent outline-none text-sm placeholder-muted-foreground cursor-text"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            autoComplete="off"
          />
        </div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        className="flex items-center gap-4 ml-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Notifications */}
        <motion.button
          className="relative p-2 rounded-xl hover:bg-white/10 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="w-5 h-5 text-muted-foreground hover:text-foreground transition" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </motion.button>

        {/* Theme Toggle */}
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-white/10 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-muted-foreground hover:text-yellow-400 transition" />
          ) : (
            <Moon className="w-5 h-5 text-muted-foreground hover:text-blue-400 transition" />
          )}
        </motion.button>

        {/* User Profile */}
        <motion.div
          className="relative"
          whileHover={{ scale: 1.02 }}
        >
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 pl-4 border-l border-border/30 hover:bg-white/5 px-3 py-1 rounded-lg transition"
          >
            {user?.profileImage ? (
              <img 
                src={user.profileImage} 
                alt={user?.name}
                crossOrigin="anonymous"
                className="w-10 h-10 rounded-full object-cover border-2 border-blue-400/30"
              />
            ) : (
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
            )}
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-foreground">{isHydrated && user?.name ? user.name : 'User'}</p>
              <p className="text-xs text-muted-foreground">{isHydrated && user ? (user.isAdmin ? 'Administrator' : 'Student') : 'Loading'}</p>
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {showDropdown && (
            <motion.div
              className="absolute top-full right-0 mt-2 w-56 rounded-xl glass border border-white/10 shadow-lg z-50"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="p-4 border-b border-white/10">
                <p className="text-sm font-semibold text-foreground">{isHydrated && user?.name ? user.name : 'User'}</p>
                <p className="text-xs text-muted-foreground mt-1">{isHydrated && user ? (user.isAdmin ? 'Administrator' : 'Student') : 'Loading'}</p>
                {isHydrated && user?.email && <p className="text-xs text-muted-foreground mt-1">{user.email}</p>}
                {isHydrated && user?.department && <p className="text-xs text-muted-foreground mt-1">{user.department}{user.semester ? ` - Semester ${user.semester}` : ''}</p>}
              </div>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-red-500/10 transition flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </header>
  )
}
