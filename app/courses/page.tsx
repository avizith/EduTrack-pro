import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { BookOpen, Users } from 'lucide-react'

export default function CoursesPage() {
  const courses = [
    { id: 1, code: 'CS101', name: 'Introduction to Computer Science', department: 'Engineering', credits: 3, semester: '1', instructor: 'Dr. Smith', enrolled: 45 },
    { id: 2, code: 'MATH201', name: 'Calculus II', department: 'Science', credits: 4, semester: '2', instructor: 'Prof. Johnson', enrolled: 38 },
    { id: 3, code: 'ENG102', name: 'English Literature', department: 'Arts', credits: 3, semester: '1', instructor: 'Dr. Williams', enrolled: 41 },
    { id: 4, code: 'BUS301', name: 'Business Management', department: 'Commerce', credits: 3, semester: '3', instructor: 'Prof. Brown', enrolled: 32 },
    { id: 5, code: 'PHY201', name: 'Physics II', department: 'Science', credits: 4, semester: '2', instructor: 'Dr. Davis', enrolled: 37 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Courses</h1>
            <p className="text-muted-foreground">Manage university courses, instructors, and enrollments</p>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition font-medium">
            Add Course
          </button>
        </div>

        {/* Course Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Total Courses</p>
            <p className="text-2xl font-bold">24</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Total Enrollment</p>
            <p className="text-2xl font-bold">189</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Avg Credits</p>
            <p className="text-2xl font-bold">3.4</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-2">Active Instructors</p>
            <p className="text-2xl font-bold">18</p>
          </div>
        </div>

        {/* Courses Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold">Course Catalog</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary">
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Course Code</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Course Name</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Department</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Credits</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Instructor</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Enrolled</th>
                  <th className="text-left py-3 px-6 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="border-b border-border hover:bg-secondary transition">
                    <td className="py-4 px-6 font-bold text-blue-600">{course.code}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{course.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm">{course.department}</td>
                    <td className="py-4 px-6 text-sm">{course.credits}</td>
                    <td className="py-4 px-6 text-sm">{course.instructor}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-cyan-600" />
                        <span className="font-medium">{course.enrolled}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 transition">
                          View
                        </button>
                        <button className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 transition">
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
