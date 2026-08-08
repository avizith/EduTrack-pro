'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
// removed seed import; login now authenticates via API
import { LoginShell } from '@/components/auth/login-shell'

const ADMIN_EMAIL = 'mithunavizithdash2222@gmail.com'
const ADMIN_PASSWORD = 'Admin@123'

const studentProfiles: { [key: string]: { id: number; name: string; profileImage?: string } } = {
  'rajesh@university.edu': { id: 1, name: 'Rajesh Kumar' },
  'priya@university.edu': { id: 2, name: 'Priya Sharma' },
  'amit@university.edu': { id: 3, name: 'Amit Patel' },
  'neha@university.edu': { id: 4, name: 'Neha Singh' },
  'vikram@university.edu': { id: 5, name: 'Vikram Desai' },
  'rikthosaha@gmail.com': { id: 6, name: 'Riktho Saha', profileImage: '/students/riktho-saha.jpg' },
  'avizith@gmail.com': { id: 7, name: 'Avizith Dash', profileImage: '/students/avizith-dash.jpg' },
  'sprihadatta04@gmail.com': { id: 8, name: 'Spriha Datta', profileImage: '/spriha-datta.jpg' },
}

const demoStudents: { [key: string]: { id: number; name: string; role: string; gpa: number } } = {
  'rajesh@university.edu': { id: 1, name: 'Miftaur Rahman Ome', role: 'student', gpa: 4.0 },
  'priya@university.edu': { id: 2, name: 'Neymar Junior', role: 'student', gpa: 3.95 },
  'amit@university.edu': { id: 3, name: 'Lionel Messi', role: 'student', gpa: 3.90 },
  'neha@university.edu': { id: 4, name: 'Cristiano Ronaldo', role: 'student', gpa: 3.87 },
  'vikram@university.edu': { id: 5, name: 'Debojuty Roy Thirtho', role: 'student', gpa: 3.85 },
  'rikthosaha@gmail.com': { id: 6, name: 'Riktho Saha', role: 'student', gpa: 4.0 },
  'avizith@gmail.com': { id: 7, name: 'Avizith Dash', role: 'student', gpa: 3.63 },
  'sprihadatta04@gmail.com': { id: 8, name: 'Spriha Datta', role: 'student', gpa: 3.85 },
}

type LoginRole = 'admin' | 'student' | 'teacher'

interface LoginFormProps {
  role: LoginRole
}

export function LoginForm({ role }: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const trimmedEmail = email.trim().toLowerCase()
      const trimmedPassword = password.trim()

      if (!trimmedEmail || !trimmedPassword) {
        setError('Email and password are required')
        return
      }

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword, role }),
      })

      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        setError(json.error || json.message || 'Invalid email or password')
        return
      }

      router.push('/dashboard')
    } catch (err) {
      console.error('Login error:', err)
      setError('Connection error during login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <LoginShell>
      {error && (
        <motion.div
          className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleLogin} className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <label className="block text-sm font-medium text-slate-200 mb-2">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@university.edu"
              className="w-full pl-10 pr-4 py-3 rounded-lg glass border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-medium text-slate-200 mb-2">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin@123"
              className="w-full pl-10 pr-10 py-3 rounded-lg glass border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-500 hover:text-slate-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>

        <motion.button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg premium-btn-primary font-semibold disabled:opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </motion.button>
      </form>
    </LoginShell>
  )
}
