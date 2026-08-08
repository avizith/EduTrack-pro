'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
// student data fetched from API
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen, Trophy, Activity, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

import { useState, useEffect, use } from 'react'

export default function StudentProfilePage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const resolvedParams = typeof (params as any).then === 'function' ? use(params as Promise<{ id: string }>) : (params as { id: string })
  const studentId = parseInt(resolvedParams.id, 10)

  const [student, setStudent] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadStudent() {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/students/${studentId}`)
        if (res.ok) {
          const json = await res.json()
          if (json.data) {
            setStudent(json.data)
            setIsLoading(false)
            return
          }
        }
      } catch (err) {
        console.warn('API fetch failed for student ID:', err)
      }

      // If API fails, show not found
      setStudent(null)
      setIsLoading(false)
    }

    if (!isNaN(studentId)) {
      loadStudent()
    }
  }, [studentId])

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20 text-muted-foreground">
          <p className="animate-pulse font-medium">Loading student profile...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (!student) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground">Student not found</p>
        </div>
      </DashboardLayout>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <DashboardLayout>
      <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
        {/* Header */}
        <motion.div className="flex items-center gap-4" variants={itemVariants}>
          <Link
            href="/students"
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          {student.profileImage && (
            <img 
              src={student.profileImage} 
              alt={student.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-blue-500/30"
            />
          )}
          <div>
            <h1 className="text-4xl font-bold">{student.name}</h1>
            <p className="text-muted-foreground">{student.department} • Batch {student.batch}</p>
            <p className="text-sm text-muted-foreground mt-1">{student.email}</p>
          </div>
        </motion.div>

        {/* Profile Summary Cards */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={itemVariants}>
          <div className="premium-card p-6">
            <p className="text-sm font-medium text-muted-foreground mb-2">GPA</p>
            <p className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">{student.gpa}</p>
            <p className="text-xs text-muted-foreground mt-2">Current Semester</p>
          </div>
          <div className="premium-card p-6">
            <p className="text-sm font-medium text-muted-foreground mb-2">Attendance</p>
            <p className="text-4xl font-bold">{student.attendance.percentage}%</p>
            <p className="text-xs text-green-400 mt-2">{student.attendance.present} present</p>
          </div>
          <div className="premium-card p-6">
            <p className="text-sm font-medium text-muted-foreground mb-2">Achievements</p>
            <p className="text-4xl font-bold">{student.achievements.length}</p>
            <p className="text-xs text-muted-foreground mt-2">Badges earned</p>
          </div>
          <div className="premium-card p-6">
            <p className="text-sm font-medium text-muted-foreground mb-2">Activities</p>
            <p className="text-4xl font-bold">{student.activities.length}</p>
            <p className="text-xs text-muted-foreground mt-2">Ongoing & completed</p>
          </div>
        </motion.div>

        {/* Personal Information */}
        <motion.div className="premium-card p-8" variants={itemVariants}>
          <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
              <a href={`mailto:${student.email}`} className="text-blue-400 hover:underline flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {student.email}
              </a>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Phone</p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {student.phone}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Date of Birth</p>
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(student.dob).toLocaleDateString()}
              </p>
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <p className="text-sm font-medium text-muted-foreground mb-1">Address</p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {student.address}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div className="premium-card p-8" variants={itemVariants}>
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <p className="text-foreground leading-relaxed">{student.bio}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Courses */}
          <motion.div className="premium-card p-8" variants={itemVariants}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6" />
              Courses
            </h2>
            <div className="space-y-4">
              {(student.courses || []).map((course: any) => (
                <div key={course.id} className="flex items-between justify-between pb-4 border-b border-border/50">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-xs text-muted-foreground">{course.credits} credits</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 font-bold">
                    {course.grade}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div className="premium-card p-8" variants={itemVariants}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Achievements
            </h2>
            <div className="space-y-4">
              {(student.achievements || []).map((achievement: any) => (
                <div key={achievement.id} className="pb-4 border-b border-border/50">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{achievement.badge}</span>
                    <div>
                      <p className="font-medium">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(achievement.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* GPA Trend Chart */}
        <motion.div className="premium-card p-8" variants={itemVariants}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            GPA Trend
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={student.gpaTrend || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="semester" stroke="rgba(255,255,255,0.5)" />
              <YAxis domain={[3, 4.1]} stroke="rgba(255,255,255,0.5)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="gpa"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ fill: '#2563eb', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activities */}
        <motion.div className="premium-card p-8" variants={itemVariants}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6" />
            Activities & Involvement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(student.activities || []).map((activity: any) => (
              <div key={activity.id} className="p-4 border border-border/50 rounded-lg hover:border-blue-500/50 transition">
                <p className="font-semibold mb-2">{activity.name}</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Role: {activity.role}</p>
                  <p>Hours Contributed: {activity.hoursContributed}</p>
                  <p>Status: <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    activity.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {activity.status}
                  </span></p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  )
}
