'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Menu, X, BarChart3, Users, BookOpen, Award, Activity, Zap, Calendar, Settings, Database, Search, LogOut, ChevronDown, User } from 'lucide-react'
import { useUser } from '@/lib/user-context'

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { user, setUser } = useUser()

  const handleLogout = async () => {
    localStorage.removeItem('user')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userSettings')
    localStorage.removeItem('studentsData')
    localStorage.removeItem('profileImage')
    document.cookie = 'isLoggedIn=; path=/; max-age=0'
    setUser(null)
    setIsOpen(false)
    await new Promise(resolve => setTimeout(resolve, 100))
    router.push('/login')
  }

  const studentNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { href: '/profile', label: 'Profile', icon: User },
    { href: '/courses', label: 'Courses', icon: BookOpen },
    { href: '/grades', label: 'Grades', icon: Award },
    { href: '/activities', label: 'Activities', icon: Activity },
    { href: '/attendance', label: 'Attendance', icon: Calendar },
    { href: '/badges', label: 'Badges', icon: Zap },
    { href: '/timeline', label: 'Timeline', icon: Calendar },
    { href: '/leaderboard', label: 'Leaderboard', icon: Award },
  ]

  const adminNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { href: '/admin/students', label: 'Students', icon: Users },
    { href: '/courses', label: 'Courses', icon: BookOpen },
    { href: '/grades', label: 'Grades', icon: Award },
    { href: '/activities', label: 'Activities', icon: Activity },
    { href: '/attendance', label: 'Attendance', icon: Calendar },
    { href: '/badges', label: 'Badges', icon: Zap },
    { href: '/timeline', label: 'Timeline', icon: Calendar },
    { href: '/leaderboard', label: 'Leaderboard', icon: Award },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/search', label: 'Search', icon: Search },
    { href: '/database-diagram', label: 'Database', icon: Database },
    { href: '/dbms-showcase', label: 'DBMS Showcase', icon: Database },
  ]

  const navItems = user?.isAdmin ? adminNavItems : studentNavItems

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-5 left-6 z-50 lg:hidden p-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all"
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}

      <motion.aside
        className={`fixed left-0 top-0 h-screen w-72 z-40 flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.8) 0%, rgba(30, 41, 59, 0.6) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(52, 65, 85, 0.8)',
        }}
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div className="p-4 border-b border-border/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <img 
            src="/logo.png" 
            alt="EduTrack Pro Logo"
            className="h-12 w-full object-contain"
          />
        </motion.div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <motion.div key={item.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/25 to-purple-600/25 text-blue-300 font-semibold border border-blue-500/40 shadow-lg shadow-blue-500/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/8 border border-transparent hover:border-border/60 hover:shadow-md'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className="text-sm">{item.label}</span>
                  {isActive && <ChevronDown className="w-4 h-4 ml-auto rotate-180" />}
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <motion.div className="p-6 border-t border-border/50 space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          {user && (
            <div className="mb-4 p-3 rounded-lg bg-white/5 border border-border/30">
              <div className="flex items-center gap-3">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.isAdmin ? 'Admin' : 'Student'}</p>
                </div>
              </div>
            </div>
          )}
          <Link
            href="/settings"
            onClick={() => setIsOpen(false)}
            className="w-full px-4 py-2 rounded-lg glass text-foreground hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-sm font-medium border border-border/30 hover:border-blue-500/50"
          >
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center gap-2 text-sm font-medium border border-red-500/20"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </motion.div>
      </motion.aside>
    </>
  )
}
