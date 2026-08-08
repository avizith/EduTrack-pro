'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Calendar, TrendingUp } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function AttendancePage() {
  const [selectedMonth, setSelectedMonth] = useState('January')

  const [attendanceData, setAttendanceData] = useState<any[]>([])
  const [dailyAttendance, setDailyAttendance] = useState<any[]>([])
  const [coursesMap, setCoursesMap] = useState<Record<number, any>>({})

  useEffect(() => {
    async function load() {
      try {
        const [aRes, cRes] = await Promise.all([fetch('/api/attendance'), fetch('/api/courses')])
        const aJson = aRes.ok ? await aRes.json() : { data: [] }
        const cJson = cRes.ok ? await cRes.json() : { data: [] }
        const attendanceList = Array.isArray(aJson.data) ? aJson.data : []
        const coursesList = Array.isArray(cJson.data) ? cJson.data : []

        const map: Record<number, any> = {}
        coursesList.forEach((c: any) => { map[c.id] = c })
        setCoursesMap(map)

        // compute course summaries
        const byCourse: Record<number, { courseId: number; presented: number; total: number }> = {}
        attendanceList.forEach((rec: any) => {
          const cid = rec.courseId
          if (!byCourse[cid]) byCourse[cid] = { courseId: cid, presented: 0, total: 0 }
          byCourse[cid].total += 1
          if (rec.status === 'present') byCourse[cid].presented += 1
        })

        const summaries = Object.values(byCourse).map((b: any) => ({ course: map[b.courseId]?.courseName || `Course ${b.courseId}`, presented: b.presented, total: b.total, percentage: Math.round((b.presented / Math.max(1, b.total)) * 100) }))
        setAttendanceData(summaries)

        // recent logs
        const recent = attendanceList.slice(-10).reverse().map((r: any) => ({ date: new Date(r.date).toLocaleDateString(), status: r.status, courses: [map[r.courseId]?.courseName || `Course ${r.courseId}`] }))
        setDailyAttendance(recent)
      } catch (err) {
        console.error('Failed to load attendance data', err)
        setAttendanceData([])
        setDailyAttendance([])
      }
    }

    load()
  }, [])

  const overallPercentage = attendanceData.length > 0 ? Math.round(attendanceData.reduce((acc, c) => acc + c.percentage, 0) / attendanceData.length) : 0

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="headline-xl text-foreground mb-2">Attendance Tracker</h1>
          <p className="text-muted-foreground">Track your attendance across all courses</p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            className="premium-card p-6 border border-blue-500/20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Overall Attendance</p>
                <p className="text-3xl font-bold text-blue-400">{overallPercentage}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400 opacity-50" />
            </div>
            <p className="text-xs text-green-400 mt-4">↑ 2% from last month</p>
          </motion.div>

          <motion.div
            className="premium-card p-6 border border-green-500/20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Classes Attended</p>
                <p className="text-3xl font-bold text-green-400">118</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400 opacity-50" />
            </div>
            <p className="text-xs text-muted-foreground mt-4">Out of 128 total</p>
          </motion.div>

          <motion.div
            className="premium-card p-6 border border-red-500/20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Classes Missed</p>
                <p className="text-3xl font-bold text-red-400">10</p>
              </div>
              <XCircle className="w-8 h-8 text-red-400 opacity-50" />
            </div>
            <p className="text-xs text-muted-foreground mt-4">Excused and unexcused</p>
          </motion.div>
        </div>

        {/* Course Attendance */}
        <motion.div
          className="premium-card p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="headline-md text-foreground mb-4">Attendance by Course</h2>
          <div className="space-y-3">
            {attendanceData.map((course, idx) => (
              <motion.div
                key={course.course}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-border/30 hover:border-blue-500/30 transition"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{course.course}</p>
                  <p className="text-xs text-muted-foreground">{course.presented} / {course.total} classes</p>
                </div>
                <div className="w-20">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        course.percentage >= 95
                          ? 'bg-green-500'
                          : course.percentage >= 80
                          ? 'bg-blue-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${course.percentage}%` }}
                    />
                  </div>
                </div>
                <p className={`font-bold w-12 text-right ${
                  course.percentage >= 95
                    ? 'text-green-400'
                    : course.percentage >= 80
                    ? 'text-blue-400'
                    : 'text-red-400'
                }`}>
                  {course.percentage}%
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Daily Attendance Log */}
        <motion.div
          className="premium-card p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="headline-md text-foreground mb-4">Recent Attendance</h2>
          <div className="space-y-2">
            {dailyAttendance.map((day, idx) => (
              <motion.div
                key={day.date}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + idx * 0.05 }}
              >
                {day.status === 'present' ? (
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{day.date}</p>
                  <p className="text-xs text-muted-foreground">{day.courses.join(', ')}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                  day.status === 'present'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {day.status === 'present' ? 'Present' : 'Absent'}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  )
}
