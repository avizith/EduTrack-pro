'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { studentsData } from '@/lib/students-data'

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

export default function LoginPage() {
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
      
      if (trimmedEmail === 'mithunavizithdash2222@gmail.com' && trimmedPassword === 'Admin@123') {
        const userData = { 
          id: 'admin', 
          email: trimmedEmail, 
          name: 'EduTrack Admin', 
          role: 'admin',
          isAdmin: true 
        }
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('isLoggedIn', 'true')
        localStorage.setItem('profileImage', '/logo.png')
        
        document.cookie = 'isLoggedIn=true; path=/; max-age=86400'
        
        await new Promise(resolve => setTimeout(resolve, 500))
        router.push('/dashboard')
        return
      }

      if (trimmedEmail && trimmedPassword) {
        const demoStudents: { [key: string]: any } = {
          'rajesh@university.edu': { id: 1, name: 'Miftaur Rahman Ome', role: 'student', gpa: 4.0 },
          'priya@university.edu': { id: 2, name: 'Neymar Junior', role: 'student', gpa: 3.95 },
          'amit@university.edu': { id: 3, name: 'Lionel Messi', role: 'student', gpa: 3.90 },
          'neha@university.edu': { id: 4, name: 'Cristiano Ronaldo', role: 'student', gpa: 3.87 },
          'vikram@university.edu': { id: 5, name: 'Debojuty Roy Thirtho', role: 'student', gpa: 3.85 },
          'rikthosaha@gmail.com': { id: 6, name: 'Riktho Saha', role: 'student', gpa: 4.0 },
          'avizith@gmail.com': { id: 7, name: 'Avizith Dash', role: 'student', gpa: 3.63 },
          'sprihadatta04@gmail.com': { id: 8, name: 'Spriha Datta', role: 'student', gpa: 3.85 },
        }

        let studentData = demoStudents[trimmedEmail]
        let fullStudentData = null
        
        if (studentData) {
          const demoStudentId = studentData.id
          fullStudentData = studentsData[demoStudentId as keyof typeof studentsData]
        }
        
        if (!fullStudentData) {
          try {
            const storedStudents = localStorage.getItem('studentsData')
            if (storedStudents) {
              const parsedStudents = JSON.parse(storedStudents)
              fullStudentData = parsedStudents.find((s: any) => s.email === trimmedEmail)
            }
          } catch (error) {
            console.error('Error loading stored students:', error)
          }
        }

        if (fullStudentData) {
          const userData = { 
            id: fullStudentData.id,
            name: fullStudentData.name,
            email: trimmedEmail, 
            isAdmin: false,
            department: fullStudentData.department,
            semester: fullStudentData.semester,
            cgpa: fullStudentData.gpa || 3.5,
            status: fullStudentData.status,
            profileImage: fullStudentData.profileImage || studentProfiles[trimmedEmail]?.profileImage,
            phone: fullStudentData.phone,
            bio: fullStudentData.bio,
            dob: fullStudentData.dob,
            address: fullStudentData.address,
            courses: fullStudentData.courses
          }
          localStorage.setItem('user', JSON.stringify(userData))
          localStorage.setItem('isLoggedIn', 'true')
          
          document.cookie = 'isLoggedIn=true; path=/; max-age=86400'
          
          await new Promise(resolve => setTimeout(resolve, 500))
          router.push('/dashboard')
          return
        }
      }

      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        className="w-full max-w-md z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="glass border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <img 
              src="/logo.png" 
              alt="EduTrack Pro Logo"
              className="h-20 mx-auto mb-4"
            />
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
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

            {/* Password Field */}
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

            {/* Login Button */}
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


        </div>
      </motion.div>
    </div>
  )
}
