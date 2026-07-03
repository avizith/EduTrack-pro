import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Mail, Phone, Award, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { studentsData } from '@/lib/students-data'

export default function StudentsPage() {
  // Convert all students from studentsData into an array
  const students = Object.values(studentsData).map(student => ({
    id: student.id,
    name: student.name,
    email: student.email,
    department: student.department,
    batch: student.batch || '2023',
    gpa: student.gpa,
    status: student.status || 'active'
  }))

  // Calculate department statistics from all students
  const departmentStats: { [key: string]: { count: number; avgGpa: number; gpas: number[] } } = {}
  students.forEach(student => {
    if (!departmentStats[student.department]) {
      departmentStats[student.department] = { count: 0, avgGpa: 0, gpas: [] }
    }
    departmentStats[student.department].count += 1
    departmentStats[student.department].gpas.push(student.gpa)
  })

  // Calculate average GPAs
  Object.keys(departmentStats).forEach(dept => {
    const gpas = departmentStats[dept].gpas
    departmentStats[dept].avgGpa = Math.round((gpas.reduce((a, b) => a + b, 0) / gpas.length) * 100) / 100
  })

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Students</h1>
            <p className="text-muted-foreground">Manage and track student information, performance, and achievements</p>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition font-medium">
            Add Student
          </button>
        </div>

        {/* Department Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(departmentStats).map(([dept, stats]) => (
            <div key={dept} className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">{dept}</p>
              <p className="text-2xl font-bold mb-1">{stats.count}</p>
              <p className="text-xs text-blue-600 font-medium flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Avg GPA: {stats.avgGpa}
              </p>
            </div>
          ))}
        </div>

        {/* Students Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold">Student Directory</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary">
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Email</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Department</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Batch</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">GPA</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b border-border hover:bg-secondary transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <a href={`mailto:${student.email}`} className="text-blue-600 hover:underline flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {student.email}
                      </a>
                    </td>
                    <td className="py-4 px-6 text-sm">{student.department}</td>
                    <td className="py-4 px-6 text-sm">{student.batch}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold text-sm">
                        <Award className="w-4 h-4" />
                        {student.gpa}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium">
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Link href={`/students/${student.id}`} className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition font-medium">
                          View Profile
                        </Link>
                        <button className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition">
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
