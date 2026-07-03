'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { User, Mail, Edit2, Save, X, Camera } from 'lucide-react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { useUser } from '@/lib/user-context'

export default function ProfilePage() {
  const router = useRouter()
  const { user, updateUser } = useUser()
  const [students, setStudents] = useState<any[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const [editData, setEditData] = useState({
    name: '',
    email: '',
    avatar: ''
  })

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (user?.isAdmin) {
      router.push('/dashboard')
      return
    }
    
    if (user?.id) {
      const storedStudents = localStorage.getItem('studentsData')
      if (storedStudents) {
        try {
          const parsedStudents = JSON.parse(storedStudents)
          setStudents(parsedStudents)
          const studentRecord = parsedStudents.find((s: any) => s.id === user.id)
          if (studentRecord) {
            setEditData({
              name: studentRecord.name,
              email: studentRecord.email,
              avatar: studentRecord.avatar || studentRecord.profileImage || user.profileImage || ''
            })
          } else {
            setEditData({
              name: user.name || '',
              email: user.email || '',
              avatar: user.profileImage || ''
            })
          }
        } catch (error) {
          setEditData({
            name: user.name || '',
            email: user.email || '',
            avatar: user.profileImage || ''
          })
        }
      } else {
        setEditData({
          name: user.name || '',
          email: user.email || '',
          avatar: user.profileImage || ''
        })
      }
    }
  }, [user, router])

  const handleSaveProfile = () => {
    if (!editData.name.trim() || !editData.email.trim()) {
      alert('Name and email are required')
      return
    }

    setIsSaving(true)

    try {
      const storedStudents = localStorage.getItem('studentsData')
      let updatedStudents = students

      if (storedStudents) {
        updatedStudents = JSON.parse(storedStudents).map((student: any) =>
          student.id === user?.id
            ? {
                ...student,
                name: editData.name,
                email: editData.email,
                avatar: editData.avatar
              }
            : student
        )
      } else {
        updatedStudents = [{
          id: user?.id,
          name: editData.name,
          email: editData.email,
          avatar: editData.avatar,
          courses: user?.courses || [],
          cgpa: user?.cgpa || 0,
          semester: user?.semester || 1,
          department: user?.department || 'N/A'
        }]
      }

      localStorage.setItem('studentsData', JSON.stringify(updatedStudents))

      const updatedUser = {
        ...user,
        name: editData.name,
        email: editData.email,
        profileImage: editData.avatar
      }
      
      updateUser(updatedUser)
      setStudents(updatedStudents)
      setIsEditing(false)

      setTimeout(() => {
        setIsSaving(false)
        alert('Profile updated successfully!')
      }, 500)
    } catch (error) {
      console.error('Error saving profile:', error)
      setIsSaving(false)
      alert('Error saving profile')
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setEditData({
          ...editData,
          avatar: reader.result as string
        })
      }
      reader.readAsDataURL(file)
    }
  }

  if (!isHydrated || !user || !user.id) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="text-foreground mt-4">Loading profile...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass border border-border/50 rounded-2xl p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <User className="w-8 h-8 text-blue-400" />
              <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(!isEditing)}
              className={`px-6 py-2 rounded-lg transition-all flex items-center gap-2 ${
                isEditing
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                  : 'bg-blue-500/20 text-blue-400 border border-blue-500/40 hover:bg-blue-500/30'
              }`}
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </>
              )}
            </motion.button>
          </div>

          {!isEditing ? (
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-blue-500/40 flex-shrink-0">
                  {editData.avatar ? (
                    <img
                      src={editData.avatar}
                      alt={editData.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                  <p className="text-2xl font-bold text-foreground">{editData.name}</p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="p-4 rounded-lg bg-white/5 border border-border/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Email Address</p>
                  </div>
                  <p className="text-lg font-semibold text-foreground">{editData.email}</p>
                </div>

                <div className="p-4 rounded-lg bg-white/5 border border-border/30">
                  <div className="flex items-center gap-3 mb-2">
                    <User className="w-5 h-5 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Student ID</p>
                  </div>
                  <p className="text-lg font-semibold text-foreground">#{user.id}</p>
                </div>

                <div className="p-4 rounded-lg bg-white/5 border border-border/30">
                  <div className="flex items-center gap-3 mb-2">
                    <User className="w-5 h-5 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Status</p>
                  </div>
                  <p className="text-lg font-semibold text-green-400">Active</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-blue-500/40 flex-shrink-0">
                    {editData.avatar ? (
                      <img
                        src={editData.avatar}
                        alt={editData.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                        <User className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-all">
                    <Camera className="w-4 h-4 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-2">Full Name</p>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground focus:outline-none focus:border-blue-500/50 transition"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email Address</label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground focus:outline-none focus:border-blue-500/50 transition"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-6 py-3 rounded-lg border border-border/50 text-foreground font-semibold hover:bg-white/5 transition-all"
                >
                  Cancel
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
