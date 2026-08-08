import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { GpaLineChart, GpaBarChart, GradePieChart } from '@/components/dashboard/charts'

export default function AnalyticsPage() {
  // Sample data for GPA trend
  const gpaTrendData = [
    { name: 'Sem 1', gpa: 3.2 },
    { name: 'Sem 2', gpa: 3.4 },
    { name: 'Sem 3', gpa: 3.5 },
    { name: 'Sem 4', gpa: 3.45 },
    { name: 'Sem 5', gpa: 3.6 },
    { name: 'Sem 6', gpa: 3.65 },
  ]

  // Sample data for grade distribution
  const gradeDistributionData = [
    { name: 'Engineering', department: 'Engineering', students: 45 },
    { name: 'Science', department: 'Science', students: 38 },
    { name: 'Commerce', department: 'Commerce', students: 32 },
    { name: 'Arts', department: 'Arts', students: 41 },
  ]

  // Sample data for pass rate
  const passRateData = [
    { name: 'A', value: 35 },
    { name: 'B', value: 40 },
    { name: 'C', value: 20 },
    { name: 'D', value: 4 },
    { name: 'F', value: 1 },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Academic Performance Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights into student performance and trends</p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GpaLineChart 
            data={gpaTrendData} 
            dataKey="gpa" 
            title="GPA Trend by Semester"
            height={350}
          />
          <GpaBarChart 
            data={gradeDistributionData} 
            dataKey="students" 
            title="Student Distribution by Department"
            height={350}
          />
        </div>

        {/* Grade Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GradePieChart 
            data={passRateData} 
            title="Pass Rate Distribution"
            height={350}
          />
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Performance Insights</h3>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">Average GPA</p>
                  <p className="text-sm text-muted-foreground">Across all students</p>
                </div>
                <p className="text-2xl font-bold text-blue-600">3.45</p>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">Highest GPA</p>
                  <p className="text-sm text-muted-foreground">Individual student</p>
                </div>
                <p className="text-2xl font-bold text-green-600">4.0</p>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">Pass Rate</p>
                  <p className="text-sm text-muted-foreground">Grade C and above</p>
                </div>
                <p className="text-2xl font-bold text-cyan-600">95%</p>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">Improvement</p>
                  <p className="text-sm text-muted-foreground">vs. last semester</p>
                </div>
                <p className="text-2xl font-bold text-orange-600">+0.2</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Performance Table */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Department Performance Summary</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Department</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Students</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Avg GPA</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Pass Rate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dept: 'Engineering', students: 45, gpa: 3.52, pass: '96%' },
                  { dept: 'Science', students: 38, gpa: 3.48, pass: '94%' },
                  { dept: 'Commerce', students: 32, gpa: 3.41, pass: '95%' },
                  { dept: 'Arts', students: 41, gpa: 3.35, pass: '94%' },
                ].map((row) => (
                  <tr key={row.dept} className="border-b border-border hover:bg-secondary transition">
                    <td className="py-3 px-4">{row.dept}</td>
                    <td className="py-3 px-4">{row.students}</td>
                    <td className="py-3 px-4 font-medium">{row.gpa}</td>
                    <td className="py-3 px-4 text-green-600 font-medium">{row.pass}</td>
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
