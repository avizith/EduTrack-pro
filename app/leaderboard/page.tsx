"use client"

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Trophy, Medal } from 'lucide-react'
import { useEffect, useState } from 'react'


export default function LeaderboardPage() {
  const [students, setStudents] = useState<any[]>([])

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/api/students')
        if (res.ok) {
          const json = await res.json()
          setStudents(Array.isArray(json.data) ? json.data : [])
        }
      } catch (err) {
        console.error('Failed to load students for leaderboard', err)
        setStudents([])
      }
    })()
  }, [])

  const allStudents = students.map((student: any, index: number) => ({
    rank: index + 1,
    name: student.name,
    department: student.department,
    gpa: Number(student.gpa) || 0,
    achievements: (student.achievements || []).length,
    badges: (student.achievements || []).filter((a: any) => a.badge).length || 0,
    email: student.email,
    id: student.id,
  })).sort((a, b) => b.gpa - a.gpa)

  const topPerformers = allStudents.slice(0, 5)

  // Calculate department statistics
  const departmentMap = new Map<string, { gpa: number[], count: number, score: number }>()
  allStudents.forEach(student => {
    if (!departmentMap.has(student.department)) {
      departmentMap.set(student.department, { gpa: [], count: 0, score: 0 })
    }
    const dept = departmentMap.get(student.department)!
    dept.gpa.push(student.gpa)
    dept.count += 1
    dept.score += Math.round(student.gpa * 100)
  })

  const departmentRanks = Array.from(departmentMap.entries())
    .map(([name, data]) => ({
      name,
      score: data.score,
      students: data.count,
      avgGpa: (data.gpa.reduce((a, b) => a + b, 0) / data.gpa.length).toFixed(2)
    }))
    .sort((a, b) => b.score - a.score)

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Achievement Leaderboard</h1>
          <p className="text-muted-foreground">Top performers and department rankings</p>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {topPerformers.slice(0, 3).map((student, index) => {
            const medalColors = ['bg-yellow-400', 'bg-gray-400', 'bg-orange-400']
            const medalIcons = ['🥇', '🥈', '🥉']
            return (
              <div
                key={student.rank}
                className={`rounded-lg border-2 p-6 text-center transform transition ${
                  index === 0 ? 'md:scale-110 border-yellow-500 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800' :
                  index === 1 ? 'border-gray-400 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800' :
                  'border-orange-400 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800'
                }`}
              >
                <div className="text-4xl mb-3">{medalIcons[index]}</div>
                <p className="text-2xl font-bold mb-2">{student.name}</p>
                <p className="text-sm text-muted-foreground mb-3">{student.department}</p>
                <div className="flex justify-around items-center">
                  <div>
                    <p className="text-lg font-bold text-blue-600">{student.gpa}</p>
                    <p className="text-xs text-muted-foreground">GPA</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-600">{student.badges}</p>
                    <p className="text-xs text-muted-foreground">Badges</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Full Rankings Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold mb-4">Student Rankings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Rank</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Department</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">GPA</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Achievements</th>
                  </tr>
                </thead>
                <tbody>
                  {topPerformers.map((student) => (
                    <tr key={student.rank} className="border-b border-border hover:bg-secondary transition">
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                          {student.rank}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium">{student.name}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{student.department}</td>
                      <td className="py-3 px-4 font-bold text-blue-600">{student.gpa}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent bg-opacity-10 text-sm">
                          <Trophy className="w-4 h-4" />
                          {student.achievements}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Department Rankings */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-bold mb-4">Department Rankings</h2>
            <div className="space-y-4">
              {departmentRanks.map((dept, index) => (
                <div key={dept.name} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Medal className={`w-5 h-5 ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-500' : 'text-orange-500'}`} />
                      <span className="font-medium">{dept.name}</span>
                    </div>
                    <span className="text-lg font-bold text-primary">{dept.score}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        style={{ width: `${(dept.score / 500) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{dept.students} students</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
