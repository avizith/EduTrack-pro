'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { GpaLineChart, GpaBarChart } from '@/components/dashboard/charts'
import { BookOpen, Award, TrendingUp, Calendar, CheckCircle, AlertCircle, Clock, Users, GraduationCap, FileText, Bell, Search, Plus, Settings, LogOut, User, ChevronDown, Activity, BarChart3, Database, FileCheck } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useUser } from '@/lib/user-context'

export default function DashboardPage() {
  // use session-backed user
  const [isStudent, setIsStudent] = useState(false)
  const [studentData, setStudentData] = useState<any>(null)
  const [currentDate, setCurrentDate] = useState('')
  const [adminStats, setAdminStats] = useState<any>(null)
  const [studentsList, setStudentsList] = useState<any[]>([])
  const [teachersList, setTeachersList] = useState<any[]>([])
  const { user } = useUser()

  useEffect(() => {
    async function loadCounts() {
      try {
        const [sRes, tRes] = await Promise.all([fetch('/api/students'), fetch('/api/teachers')])
        const sJson = sRes.ok ? await sRes.json() : { data: [] }
        const tJson = tRes.ok ? await tRes.json() : { data: [] }
        setAdminStats({ totalStudents: Array.isArray(sJson.data) ? sJson.data.length : 0, totalTeachers: Array.isArray(tJson.data) ? tJson.data.length : 0, totalCourses: 12, departments: 5, activeUsers: 45, pendingRequests: 8 })
        setStudentsList(Array.isArray(sJson.data) ? sJson.data : [])
        setTeachersList(Array.isArray(tJson.data) ? tJson.data : [])
      } catch (err) {
        console.error('Failed to load dashboard counts', err)
      }
    }

    loadCounts()
  }, [])
  useEffect(() => {
    // set student view data from session user
    if (user) {
      const isStudentUser = !user.isAdmin
      setIsStudent(isStudentUser)

      const now = new Date()
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
      setCurrentDate(now.toLocaleDateString('en-US', options))

      if (isStudentUser && user.id) {
        ;(async () => {
          try {
            const res = await fetch(`/api/students/${user.id}`)
            if (res.ok) {
              const json = await res.json()
              if (json.data) {
                const studentRecord = json.data
                setStudentData({
                  currentGPA: studentRecord.gpa,
                  currentCourses: (studentRecord.courses || []).length,
                  attendanceRate: studentRecord.attendance?.percentage || 0,
                  achievementsCount: (studentRecord.achievements || []).length,
                  achievements: studentRecord.achievements || [],
                  courses: studentRecord.courses || [],
                  activities: studentRecord.activities || [],
                  gpaTrend: studentRecord.gpaTrend || [],
                  nextClass: 'Advanced Data Structures - 2:00 PM Today',
                  assignments: [],
                  upcomingClasses: [],
                })
                return
              }
            }
          } catch (err) {
            console.error('Failed to load student record for dashboard', err)
          }
        })()
      }
    }
  }, [user])

  // Admin Analytics Data (from API)
  const stats = adminStats ?? { totalStudents: studentsList.length, totalTeachers: teachersList.length, totalCourses: 12, departments: 5, activeUsers: 45, pendingRequests: 8 }

  const studentGrowthData = [
    { name: 'Jan', students: 120 },
    { name: 'Feb', students: 135 },
    { name: 'Mar', students: 142 },
    { name: 'Apr', students: 158 },
    { name: 'May', students: 165 },
    { name: 'Jun', students: 180 },
  ]

  const departmentData = [
    { name: 'Engineering', count: 45 },
    { name: 'Science', count: 32 },
    { name: 'Arts', count: 28 },
    { name: 'Commerce', count: 35 },
    { name: 'Medicine', count: 40 },
  ]

  const attendanceData = [
    { name: 'Mon', present: 85, absent: 15 },
    { name: 'Tue', present: 92, absent: 8 },
    { name: 'Wed', present: 88, absent: 12 },
    { name: 'Thu', present: 95, absent: 5 },
    { name: 'Fri', present: 90, absent: 10 },
  ]

  const recentActivities = [
    // { action: 'New student enrolled', user: 'John Smith', time: '2 min ago', type: 'student' },
    // { action: 'Course added', user: 'Dr. Rajesh', time: '15 min ago', type: 'course' },
    // { action: 'Grade updated', user: 'Prof. Sharma', time: '1 hour ago', type: 'grade' },
    { action: 'Teacher hired', user: 'Admin', time: '3 hours ago', type: 'teacher' },
    { action: 'Certificate generated', user: 'System', time: '5 hours ago', type: 'certificate' },
  ]

  const recentStudents = studentsList.slice(0, 5).map((s: any) => ({ name: s.name, email: s.email, department: s.department, gpa: s.gpa, status: s.status }))
  const recentTeachers = teachersList.slice(0, 5).map((t: any) => ({ name: t.name, email: t.email, department: t.department, designation: t.designation, status: t.status }))

  // Student Dashboard
  if (isStudent && studentData) {
    const gpaTrendData = [
      { name: 'Aug', gpa: 3.2 },
      { name: 'Sep', gpa: 3.35 },
      { name: 'Oct', gpa: 3.45 },
      { name: 'Nov', gpa: 3.5 },
      { name: 'Dec', gpa: 3.48 },
      { name: 'Jan', gpa: 3.95 },
    ]

    const myGradesData = [
      { name: 'Data Structures', grade: 92 },
      { name: 'Web Tech', grade: 88 },
      { name: 'Databases', grade: 95 },
      { name: 'Algorithms', grade: 90 },
      { name: 'Networks', grade: 87 },
    ]

    const myAchievements = [
      { achievement: 'High Achiever Badge', date: 'Today', icon: '⭐' },
      { achievement: 'Perfect Attendance Week', date: 'Yesterday', icon: '✓' },
      { achievement: 'Project Excellence Award', date: '3 days ago', icon: '🏆' },
    ]

    return (
      <DashboardLayout>
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Welcome back, {user?.name}!</h1>
            <p className="text-muted-foreground">Here's your academic overview</p>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <Link href="/courses" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">📚</div>
              <p className="text-sm font-medium">Courses</p>
            </Link>
            <Link href="/grades" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">📊</div>
              <p className="text-sm font-medium">Grades</p>
            </Link>
            <Link href="/attendance" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">✓</div>
              <p className="text-sm font-medium">Attendance</p>
            </Link>
            <Link href="/activities" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">🎯</div>
              <p className="text-sm font-medium">Activities</p>
            </Link>
            <Link href="/badges" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">🏅</div>
              <p className="text-sm font-medium">Badges</p>
            </Link>
            <Link href="/timeline" className="premium-card p-4 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl mb-2">📅</div>
              <p className="text-sm font-medium">Timeline</p>
            </Link>
          </div>

          {/* My Academic Stats */}
          {studentData && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Current GPA"
                value={studentData.currentGPA.toString()}
                change={15}
                icon="⭐"
                href="/grades"
              />
              <StatCard
                title="Enrolled Courses"
                value={studentData.currentCourses.toString()}
                change={0}
                icon="📚"
                href="/courses"
              />
              <StatCard
                title="Attendance"
                value={`${studentData.attendanceRate}%`}
                change={5}
                icon="✓"
                href="/attendance"
              />
              <StatCard
                title="Achievements"
                value={studentData.achievementsCount.toString()}
                change={3}
              icon="🏆"
              href="/badges"
              />
            </div>
          )}

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GpaLineChart
              data={gpaTrendData}
              dataKey="gpa"
              title="My GPA Progress"
              height={300}
            />
            <GpaBarChart
              data={myGradesData}
              dataKey="grade"
              title="My Course Grades"
              height={300}
            />
          </div>

          {/* Upcoming Classes & Assignments */}
          {studentData && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Classes */}
              <motion.div
                className="premium-card p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Today's Classes
                </h2>
                <div className="space-y-3">
                  {studentData.upcomingClasses.map((cls: any, index: number) => (
                  <motion.div
                    key={index}
                    className="p-3 rounded-lg bg-white/5 border border-border/50 hover:border-blue-500/50 transition"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-foreground">{cls.course}</p>
                        <p className="text-xs text-muted-foreground">{cls.instructor}</p>
                      </div>
                      <span className="text-sm font-semibold text-blue-400 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {cls.time}
                      </span>
                    </div>
                  </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Assignment Deadlines */}
              <motion.div
                className="premium-card p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-400" />
                  Assignment Deadlines
                </h2>
                <div className="space-y-3">
                  {studentData.assignments.map((assignment: any, index: number) => (
                    <motion.div
                      key={index}
                      className={`p-3 rounded-lg border transition ${
                        assignment.status === 'pending'
                          ? 'bg-red-500/10 border-red-500/30'
                          : 'bg-blue-500/10 border-blue-500/30'
                      }`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{assignment.name}</p>
                          <p className="text-xs text-muted-foreground">Due: {assignment.dueDate}</p>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          assignment.status === 'pending'
                            ? 'bg-red-500/20 text-red-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {assignment.status === 'pending' ? 'Pending' : 'In Progress'}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* My Recent Achievements */}
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              My Recent Achievements
            </h2>
            <div className="space-y-3">
              {myAchievements.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start justify-between pb-3 border-b border-border last:border-0"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <p className="font-medium text-foreground">{item.achievement}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </DashboardLayout>
    )
  }

  // Admin Dashboard
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Admin Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 mt-1">University Management System</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm text-slate-400">Current Date</p>
              <p className="text-sm font-medium text-white">{currentDate}</p>
            </div>
            <button className="relative p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-white">{user?.name || 'Admin'}</p>
                <p className="text-xs text-slate-400">Administrator</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-green-400">+12%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalStudents}</p>
            <p className="text-sm text-slate-400">Total Students</p>
          </motion.div>
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-2">
              <GraduationCap className="w-5 h-5 text-purple-400" />
              <span className="text-xs text-green-400">+5%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalTeachers}</p>
            <p className="text-sm text-slate-400">Total Teachers</p>
          </motion.div>
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="w-5 h-5 text-green-400" />
              <span className="text-xs text-slate-400">0%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalCourses}</p>
            <p className="text-sm text-slate-400">Total Courses</p>
          </motion.div>
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-2">
              <Database className="w-5 h-5 text-orange-400" />
              <span className="text-xs text-slate-400">0%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.departments}</p>
            <p className="text-sm text-slate-400">Departments</p>
          </motion.div>
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span className="text-xs text-green-400">+8%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.activeUsers}</p>
            <p className="text-sm text-slate-400">Active Users</p>
          </motion.div>
          <motion.div
            className="premium-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-xs text-red-400">-2%</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.pendingRequests}</p>
            <p className="text-sm text-slate-400">Pending Requests</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Link href="/admin/students" className="premium-card p-4 text-center hover:border-blue-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition">
              <Plus className="w-6 h-6 text-blue-400" />
            </div>
            <p className="text-sm font-medium text-white">Add Student</p>
          </Link>
          <Link href="/admin/teachers" className="premium-card p-4 text-center hover:border-purple-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition">
              <Plus className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-sm font-medium text-white">Add Teacher</p>
          </Link>
          <Link href="/courses" className="premium-card p-4 text-center hover:border-green-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition">
              <Plus className="w-6 h-6 text-green-400" />
            </div>
            <p className="text-sm font-medium text-white">Add Course</p>
          </Link>
          <Link href="/admin/teachers" className="premium-card p-4 text-center hover:border-orange-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-orange-500/20 flex items-center justify-center group-hover:bg-orange-500/30 transition">
              <GraduationCap className="w-6 h-6 text-orange-400" />
            </div>
            <p className="text-sm font-medium text-white">Manage Teachers</p>
          </Link>
          <Link href="/analytics" className="premium-card p-4 text-center hover:border-cyan-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/30 transition">
              <BarChart3 className="w-6 h-6 text-cyan-400" />
            </div>
            <p className="text-sm font-medium text-white">View Reports</p>
          </Link>
          <Link href="/badges" className="premium-card p-4 text-center hover:border-pink-500/50 transition group">
            <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-pink-500/20 flex items-center justify-center group-hover:bg-pink-500/30 transition">
              <FileCheck className="w-6 h-6 text-pink-400" />
            </div>
            <p className="text-sm font-medium text-white">Certificates</p>
          </Link>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Student Growth</h3>
            <GpaLineChart data={studentGrowthData} dataKey="students" title="" height={200} />
          </motion.div>
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Department Distribution</h3>
            <GpaBarChart data={departmentData} dataKey="count" title="" height={200} />
          </motion.div>
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Attendance Overview</h3>
            <GpaBarChart data={attendanceData} dataKey="present" title="" height={200} />
          </motion.div>
        </div>

        {/* Data Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Students */}
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Recent Students</h3>
              <Link href="/admin/students" className="text-sm text-blue-400 hover:text-blue-300">View All</Link>
            </div>
            <div className="space-y-3">
              {recentStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                      {student.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{student.name}</p>
                      <p className="text-xs text-slate-400">{student.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{student.gpa.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      student.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-slate-500/20 text-slate-400'
                    }`}>{student.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Teachers */}
          <motion.div
            className="premium-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Recently Added Teachers</h3>
              <Link href="/admin/teachers" className="text-sm text-blue-400 hover:text-blue-300">View All</Link>
            </div>
            <div className="space-y-3">
              {recentTeachers.map((teacher, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-xs font-bold">
                      {teacher.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{teacher.name}</p>
                      <p className="text-xs text-slate-400">{teacher.designation}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{teacher.department}</p>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      teacher.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-slate-500/20 text-slate-400'
                    }`}>{teacher.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Activities Timeline */}
        <motion.div
          className="premium-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <h3 className="text-lg font-bold text-white mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'student' ? 'bg-blue-400' :
                  activity.type === 'teacher' ? 'bg-purple-400' :
                  activity.type === 'course' ? 'bg-green-400' :
                  activity.type === 'grade' ? 'bg-orange-400' :
                  'bg-pink-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-white">{activity.action}</p>
                  <p className="text-xs text-slate-400">by {activity.user} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
