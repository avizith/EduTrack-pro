'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@/lib/user-context'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Bell, Lock, Eye, Database, Mail, Volume2, Moon, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const defaultSettings = {
  emailNotifications: true,
  pushNotifications: false,
  darkMode: true,
  twoFactorAuth: false,
  dataBackup: true,
  soundEnabled: true,
}

export default function SettingsPage() {
  const { user } = useUser()
  const [settings, setSettings] = useState(defaultSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const storedSettings = document.cookie.split('; ').find(row => row.startsWith('userSettings='))
    if (storedSettings) {
      try {
        const parsedSettings = JSON.parse(decodeURIComponent(storedSettings.split('=')[1]))
        setSettings(parsedSettings)
        if (parsedSettings.darkMode) document.documentElement.classList.add('dark')
      } catch (err) {
        console.error('Failed to parse userSettings cookie', err)
      }
    } else {
      if (defaultSettings.darkMode) document.documentElement.classList.add('dark')
    }
  }, [])

  const handleToggle = (setting: string) => {
    const newSettings = {
      ...settings,
      [setting]: !settings[setting as keyof typeof settings],
    }
    setSettings(newSettings)
    
    if (setting === 'darkMode') {
      const htmlElement = document.documentElement
      if (newSettings.darkMode) {
        htmlElement.classList.add('dark')
      } else {
        htmlElement.classList.remove('dark')
      }
    }
    
    if (setting === 'soundEnabled' && newSettings.soundEnabled) {
      playNotificationSound()
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const playNotificationSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 800
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const handleSave = () => {
    if (settings.soundEnabled) {
      playNotificationSound()
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  useEffect(() => {
    try {
      document.cookie = `userSettings=${encodeURIComponent(JSON.stringify(settings))}; path=/; max-age=${60 * 60 * 24 * 365}`
    } catch (err) {
      console.error('Failed to persist user settings to cookie', err)
    }
  }, [settings])

  if (!user) return null

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="mb-6 flex items-center gap-3">
            <Link href="/dashboard" className="text-slate-400 hover:text-slate-200 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">Settings</h1>
          </div>

          <div className="space-y-6">
            <div className="glass border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-400" />
                Notifications
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="font-medium text-white">Email Notifications</p>
                      <p className="text-sm text-slate-400">Receive updates via email</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle('emailNotifications')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.emailNotifications ? 'bg-blue-500' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.emailNotifications ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="font-medium text-white">Sound Enabled</p>
                      <p className="text-sm text-slate-400">Play notification sounds</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle('soundEnabled')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.soundEnabled ? 'bg-green-500' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.soundEnabled ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-400" />
                Display & Appearance
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-purple-400" />
                    <div>
                      <p className="font-medium text-white">Dark Mode</p>
                      <p className="text-sm text-slate-400">Use dark theme</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle('darkMode')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.darkMode ? 'bg-purple-500' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.darkMode ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-red-400" />
                Security
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-red-400" />
                    <div>
                      <p className="font-medium text-white">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-400">Extra security for your account</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle('twoFactorAuth')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.twoFactorAuth ? 'bg-red-500' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.twoFactorAuth ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {user?.isAdmin && (
              <div className="glass border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-400" />
                  Administrator Settings
                </h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Database className="w-5 h-5 text-emerald-400" />
                      <div>
                        <p className="font-medium text-white">Automatic Data Backup</p>
                        <p className="text-sm text-slate-400">Daily backup of student data</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle('dataBackup')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        settings.dataBackup ? 'bg-emerald-500' : 'bg-slate-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          settings.dataBackup ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all font-medium"
              >
                Save Settings
              </button>
              <Link
                href="/dashboard"
                className="flex-1 px-6 py-3 glass text-white rounded-lg hover:bg-white/10 transition-all font-medium text-center border border-border/30"
              >
                Cancel
              </Link>
            </div>

            {saved && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-center font-medium"
              >
                Settings saved successfully!
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
