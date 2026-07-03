'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { motion } from 'framer-motion'
import { Database, Key, Link2, GitBranch, Zap, BookOpen } from 'lucide-react'

export default function DBMSShowcasePage() {
  const tables = [
    {
      name: 'Students',
      primaryKey: 'student_id',
      fields: 4,
      records: 7,
      relationships: 2,
    },
    {
      name: 'Courses',
      primaryKey: 'course_id',
      fields: 5,
      records: 15,
      relationships: 1,
    },
    {
      name: 'Grades',
      primaryKey: 'grade_id',
      fields: 4,
      records: 89,
      relationships: 2,
    },
    {
      name: 'Attendance',
      primaryKey: 'attendance_id',
      fields: 4,
      records: 156,
      relationships: 2,
    },
  ]

  const relationships = [
    { from: 'Students', to: 'Grades', type: '1:N', label: 'One student has many grades' },
    { from: 'Students', to: 'Attendance', type: '1:N', label: 'One student has many attendance records' },
    { from: 'Courses', to: 'Grades', type: '1:N', label: 'One course has many grades' },
  ]

  const sqlQueries = [
    {
      title: 'Get Student with Highest GPA',
      query: `SELECT s.name, s.gpa, COUNT(g.id) as total_courses
FROM students s
LEFT JOIN grades g ON s.id = g.student_id
WHERE s.gpa = (SELECT MAX(gpa) FROM students)
GROUP BY s.id, s.name
LIMIT 1;`,
    },
    {
      title: 'Attendance by Department',
      query: `SELECT s.department, 
       COUNT(*) as total_records,
       AVG(a.percentage) as avg_attendance
FROM students s
LEFT JOIN attendance a ON s.id = a.student_id
GROUP BY s.department
ORDER BY avg_attendance DESC;`,
    },
    {
      title: 'Course Performance Analytics',
      query: `SELECT c.name, 
       AVG(g.gpa) as avg_gpa,
       MIN(g.gpa) as min_gpa,
       MAX(g.gpa) as max_gpa,
       COUNT(g.id) as enrollments
FROM courses c
LEFT JOIN grades g ON c.id = g.course_id
GROUP BY c.id, c.name
ORDER BY avg_gpa DESC;`,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              DBMS Showcase
            </h1>
            <p className="text-muted-foreground text-lg">Interactive database schema and analytics</p>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            { label: 'Total Tables', value: tables.length, icon: Database },
            { label: 'Total Records', value: tables.reduce((sum, t) => sum + t.records, 0), icon: Zap },
            { label: 'Relationships', value: relationships.length, icon: Link2 },
            { label: 'Keys Defined', value: tables.length, icon: Key },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                className="premium-card-gradient p-6"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Tables Grid */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-2 mb-6">
            <Database className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-bold">Database Tables</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tables.map((table, i) => (
              <motion.div
                key={i}
                className="premium-card-gradient p-6 group"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{table.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Key className="w-3 h-3" /> PK: {table.primaryKey}
                    </p>
                  </div>
                  <div className="text-2xl opacity-20 group-hover:opacity-100 transition-opacity">
                    <Database />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/30">
                  <div>
                    <p className="text-2xl font-bold text-blue-400">{table.fields}</p>
                    <p className="text-xs text-muted-foreground">Fields</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-purple-400">{table.records}</p>
                    <p className="text-xs text-muted-foreground">Records</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-pink-400">{table.relationships}</p>
                    <p className="text-xs text-muted-foreground">Relations</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Relationships */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-2 mb-6">
            <Link2 className="w-5 h-5 text-purple-400" />
            <h2 className="text-2xl font-bold">Database Relationships</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <motion.div
                key={i}
                className="premium-card-gradient p-6"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 bg-blue-500/20 rounded-full text-sm font-semibold text-blue-300">
                      {rel.from}
                    </div>
                    <div className="text-muted-foreground">→</div>
                    <div className="px-3 py-1 bg-purple-500/20 rounded-full text-sm font-semibold text-purple-300">
                      {rel.to}
                    </div>
                  </div>
                  <div className="px-2 py-1 bg-pink-500/20 rounded text-xs font-bold text-pink-400">
                    {rel.type}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{rel.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Normalization */}
        <motion.div
          className="premium-card-gradient p-8 space-y-6"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-bold">Normalization</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: '1NF - First Normal Form',
                desc: 'All attributes contain atomic values only. No repeating groups.',
                status: '✓ Applied',
              },
              {
                title: '2NF - Second Normal Form',
                desc: 'Meets 1NF. All non-key attributes are fully dependent on the primary key.',
                status: '✓ Applied',
              },
              {
                title: '3NF - Third Normal Form',
                desc: 'Meets 2NF. No non-key attribute depends on another non-key attribute.',
                status: '✓ Applied',
              },
            ].map((norm, i) => (
              <div key={i} className="p-4 border border-border/50 rounded-lg">
                <h3 className="font-bold text-foreground mb-2">{norm.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{norm.desc}</p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                  <Zap className="w-4 h-4" />
                  {norm.status}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* SQL Queries */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-2 mb-6">
            <GitBranch className="w-5 h-5 text-pink-400" />
            <h2 className="text-2xl font-bold">Sample SQL Queries</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {sqlQueries.map((query, i) => (
              <motion.div
                key={i}
                className="premium-card-gradient p-6 space-y-3"
                variants={itemVariants}
                whileHover={{ y: -2 }}
              >
                <h3 className="font-bold text-lg text-foreground">{query.title}</h3>
                <pre className="bg-black/40 p-4 rounded-lg overflow-x-auto border border-border/30">
                  <code className="text-sm text-emerald-400 font-mono">{query.query}</code>
                </pre>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
