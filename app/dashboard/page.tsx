'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { GpaLineChart, GpaBarChart } from '@/components/dashboard/charts'
import { BookOpen, Award, TrendingUp, Calendar, CheckCircle, AlertCircle, Clock } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { studentsData } from '@/lib/students-data'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [isStudent, setIsStudent] = useState(false)
  const [studentData, setStudentData] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
      const isStudentUser = parsedUser.role === 'student'
      setIsStudent(isStudentUser)
      
      if (isStudentUser && parsedUser.id) {
        const storedStudents = localStorage.getItem('studentsData')
        const studentsToUse = storedStudents 
          ? JSON.parse(storedStudents) 
          : Object.values(studentsData)
        
        const studentRecord = storedStudents 
          ? studentsToUse.find((s: any) => s.id === parsedUser.id)
          : studentsData[parsedUser.id as keyof typeof studentsData]
        
        if (studentRecord) {
          setStudentData({
            currentGPA: studentRecord.gpa,
            currentCourses: studentRecord.courses.length,
            attendanceRate: studentRecord.attendance.percentage,
            achievementsCount: studentRecord.achievements.length,
            achievements: studentRecord.achievements,
            courses: studentRecord.courses,
            activities: studentRecord.activities,
            gpaTrend: studentRecord.gpaTrend,
            nextClass: 'Advanced Data Structures - 2:00 PM Today',
            assignments: [
              { name: 'Data Structures Assignment', dueDate: 'Today', status: 'pending' },
              { name: 'Web Development Project', dueDate: '2 days', status: 'in-progress' },
              { name: 'Database Design', dueDate: '5 days', status: 'pending' },
            ],
            upcomingClasses: [
              { course: 'Advanced Data Structures', time: '2:00 PM', instructor: 'Dr. Rajesh' },
              { course: 'Web Technologies', time: '3:30 PM', instructor: 'Prof. Sharma' },
              { course: 'Database Design', time: '5:00 PM', instructor: 'Dr. Patel' },
            ]
          })
        }
      } else {
        setStudentData({
          currentGPA: 3.95,
          currentCourses: 5,
          attendanceRate: 92,
          achievementsCount: 8,
          nextClass: 'Advanced Data Structures - 2:00 PM Today',
          assignments: [
            { name: 'Data Structures Assignment', dueDate: 'Today', status: 'pending' },
            { name: 'Web Development Project', dueDate: '2 days', status: 'in-progress' },
            { name: 'Database Design', dueDate: '5 days', status: 'pending' },
          ],
          upcomingClasses: [
            { course: 'Advanced Data Structures', time: '2:00 PM', instructor: 'Dr. Rajesh' },
            { course: 'Web Technologies', time: '3:30 PM', instructor: 'Prof. Sharma' },
            { course: 'Database Design', time: '5:00 PM', instructor: 'Dr. Patel' },
          ]
        })
      }
    }
  }, [])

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
                {studentData.upcomingClasses.map((cls, index) => (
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
              {studentData.assignments.map((assignment, index) => (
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
