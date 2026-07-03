'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { motion } from 'framer-motion'
import { Database, Table } from 'lucide-react'

export default function DatabaseDiagramPage() {
  const tables = [
    {
      name: 'Students',
      description: 'Student information and profiles',
      fields: ['id', 'name', 'email', 'phone', 'dob', 'address', 'department', 'batch', 'gpa'],
      color: 'from-blue-600 to-blue-400',
    },
    {
      name: 'Courses',
      description: 'Course information',
      fields: ['id', 'name', 'code', 'instructor', 'credits', 'semester', 'capacity', 'description'],
      color: 'from-green-600 to-green-400',
    },
    {
      name: 'Grades',
      description: 'Student grades in courses',
      fields: ['id', 'student_id', 'course_id', 'score', 'grade', 'date'],
      color: 'from-purple-600 to-purple-400',
    },
    {
      name: 'Attendance',
      description: 'Class attendance records',
      fields: ['id', 'student_id', 'course_id', 'status', 'date'],
      color: 'from-yellow-600 to-yellow-400',
    },
    {
      name: 'Activities',
      description: 'Student activities and clubs',
      fields: ['id', 'name', 'description', 'date', 'type', 'participants'],
      color: 'from-pink-600 to-pink-400',
    },
    {
      name: 'Achievements',
      description: 'Student achievements and badges',
      fields: ['id', 'student_id', 'name', 'description', 'date', 'badge_level'],
      color: 'from-orange-600 to-orange-400',
    },
  ]

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="headline-xl text-foreground mb-2">Database Structure</h1>
          <p className="text-muted-foreground">EduTrack Pro database schema and relationships</p>
        </div>

        {/* Database Info */}
        <motion.div
          className="premium-card p-6 border border-blue-500/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <Database className="w-8 h-8 text-blue-400" />
            <div>
              <h2 className="text-lg font-semibold text-foreground">MySQL Database</h2>
              <p className="text-sm text-muted-foreground">Relational database with XAMPP</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Tables</p>
              <p className="text-2xl font-bold text-blue-400">6</p>
            </div>
            <div>
              <p className="text-muted-foreground">Total Records</p>
              <p className="text-2xl font-bold text-green-400">500+</p>
            </div>
            <div>
              <p className="text-muted-foreground">Relationships</p>
              <p className="text-2xl font-bold text-purple-400">12</p>
            </div>
            <div>
              <p className="text-muted-foreground">Status</p>
              <p className="text-2xl font-bold text-green-400">Active</p>
            </div>
          </div>
        </motion.div>

        {/* Database Tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tables.map((table, idx) => (
            <motion.div
              key={table.name}
              className="premium-card p-6 border border-border/50 hover:border-border transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Table Header */}
              <div className={`flex items-center gap-3 mb-4 pb-4 border-b border-border/30`}>
                <div className={`bg-gradient-to-r ${table.color} p-2 rounded-lg`}>
                  <Table className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{table.name}</h3>
                  <p className="text-xs text-muted-foreground">{table.description}</p>
                </div>
              </div>

              {/* Fields */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Fields</p>
                {table.fields.map((field, fidx) => (
                  <motion.div
                    key={field}
                    className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 + fidx * 0.03 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${table.color}`} />
                    <code className="text-foreground font-mono">{field}</code>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Entity Relationships */}
        <motion.div
          className="premium-card p-6 border border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="headline-md text-foreground mb-4">Key Relationships</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-400 font-mono">Students</span>
              <span className="text-muted-foreground">→</span>
              <span className="px-3 py-1 rounded-lg bg-purple-500/20 text-purple-400 font-mono">Grades</span>
              <span className="text-muted-foreground">via student_id</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 font-mono">Courses</span>
              <span className="text-muted-foreground">→</span>
              <span className="px-3 py-1 rounded-lg bg-purple-500/20 text-purple-400 font-mono">Grades</span>
              <span className="text-muted-foreground">via course_id</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-400 font-mono">Students</span>
              <span className="text-muted-foreground">→</span>
              <span className="px-3 py-1 rounded-lg bg-yellow-500/20 text-yellow-400 font-mono">Attendance</span>
              <span className="text-muted-foreground">via student_id</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-400 font-mono">Students</span>
              <span className="text-muted-foreground">→</span>
              <span className="px-3 py-1 rounded-lg bg-orange-500/20 text-orange-400 font-mono">Achievements</span>
              <span className="text-muted-foreground">via student_id</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  )
}
