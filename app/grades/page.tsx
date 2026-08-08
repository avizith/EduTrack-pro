'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
// students data now fetched from API
import { TrendingUp, AlertCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useUser } from '@/lib/user-context'

export default function GradesPage() {
  const { user, refreshUser } = useUser()
  const [isAdmin, setIsAdmin] = useState(false)
  const [grades, setGrades] = useState<any[]>([])
  const [students, setStudents] = useState<any[]>([])

  useEffect(() => {
    async function load() {
      try {
        await refreshUser()
      } catch (err) {
        console.error('Failed to refresh user', err)
      }
    }

    load()
  }, [refreshUser])

  useEffect(() => {
    setIsAdmin(!!user?.isAdmin)

    async function loadStudents() {
      try {
        const res = await fetch('/api/students')
        if (res.ok) {
          const studentsToUse = await res.json()
          setStudents(studentsToUse)

          const gradeToNumber = (grade: string): number => {
            const gradeMap: { [key: string]: number } = {
              'A+': 95, 'A': 90, 'A-': 85,
              'B+': 80, 'B': 75, 'B-': 70,
              'C+': 65, 'C': 60, 'C-': 55,
              'D': 50, 'F': 0
            }
            return gradeMap[grade] || 0
          }

          const generatedGrades = studentsToUse.map((student: any) => {
            const firstCourse = student.courses?.[0] || { name: 'N/A', grade: 'N/A', id: 'N/A' }
            const marks = gradeToNumber(firstCourse.grade)

            return {
              id: student.id,
              student: student.name,
              course: firstCourse.id,
              semester: student.semester,
              grade: firstCourse.grade,
              marks: marks,
              gpa: student.gpa,
            }
          })

          setGrades(generatedGrades)
          return
        }
      } catch (err) {
        console.error('Failed to load students from API', err)
      }

      // fallback: empty
      setStudents([])
      setGrades([])
    }

    loadStudents()
  }, [user])

  const gradeDistribution = [
    { grade: 'A', count: 45, percentage: 28 },
    { grade: 'A-', count: 38, percentage: 24 },
    { grade: 'B', count: 40, percentage: 25 },
    { grade: 'B-', count: 22, percentage: 14 },
    { grade: 'C', count: 10, percentage: 6 },
    { grade: 'D', count: 4, percentage: 3 },
    { grade: 'F', count: 1, percentage: 1 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{isAdmin ? 'Grades Management' : 'My Grades'}</h1>
            <p className="text-muted-foreground">
              {isAdmin ? 'Track student grades and academic performance' : 'View your course grades and performance'}
            </p>
          </div>
          {isAdmin && (
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition font-medium">
              Assign Grade
            </button>
          )}
        </div>

        {isAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">Average GPA</p>
              <p className="text-2xl font-bold">3.45</p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +0.12 from last semester
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">Highest GPA</p>
              <p className="text-2xl font-bold">4.0</p>
              <p className="text-xs text-muted-foreground mt-2">Miftaur Rahman Ome</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">Pass Rate</p>
              <p className="text-2xl font-bold">99%</p>
              <p className="text-xs text-muted-foreground mt-2">C and above</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">Total Records</p>
              <p className="text-2xl font-bold">159</p>
              <p className="text-xs text-muted-foreground mt-2">All semesters</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Grades - Admin Only */}
          {isAdmin && (
            <div className="lg:col-span-2 bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="text-lg font-bold">Recent Grade Assignments</h2>
              </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary">
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Student</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Course</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Semester</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Marks</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Grade</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">GPA</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((g) => (
                    <tr key={g.id} className="border-b border-border hover:bg-secondary transition">
                      <td className="py-4 px-6 font-medium">{g.student}</td>
                      <td className="py-4 px-6 text-sm">{g.course}</td>
                      <td className="py-4 px-6 text-sm">{g.semester}</td>
                      <td className="py-4 px-6 text-sm">{g.marks}%</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full font-bold text-sm ${
                          g.grade === 'A' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' :
                          g.grade === 'A-' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' :
                          g.grade === 'B' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' :
                          'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                        }`}>
                          {g.grade}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold">{g.gpa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          )}

          {/* Grade Distribution - Admin Only */}
          {isAdmin && (
            <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold mb-4">Grade Distribution</h2>
            <div className="space-y-3">
              {gradeDistribution.map((dist) => (
                <div key={dist.grade}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-sm">{dist.grade}</span>
                    <span className="text-xs text-muted-foreground">{dist.count} ({dist.percentage}%)</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      style={{ width: `${dist.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            </div>
          )}
        </div>

        {/* Student Only: My Courses and Grades */}
        {!isAdmin && user && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">My Course Grades</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {user.id && students.find((s: any) => s.id === user.id)?.courses?.map((course: any) => (
                  <div key={course.id} className="bg-secondary rounded-lg p-4 border border-border">
                    <h3 className="font-bold text-white mb-2">{course.name}</h3>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Course Code: {course.id}</p>
                      <p className="text-sm text-muted-foreground">Credits: {course.credits}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-medium">Grade:</span>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full font-bold text-sm ${
                          course.grade === 'A+' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' :
                          course.grade === 'A' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' :
                          course.grade === 'A-' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' :
                          course.grade === 'B+' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' :
                          course.grade === 'B' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' :
                          'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                        }`}>
                          {course.grade}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
