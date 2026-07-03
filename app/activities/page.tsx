import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Zap, Users, Calendar } from 'lucide-react'

export default function ActivitiesPage() {
  const activities = [
    { id: 1, name: 'Tech Summit 2024', category: 'Technical', date: '2024-03-15', participants: 120, image: '📚' },
    { id: 2, name: 'Cultural Fest', category: 'Cultural', date: '2024-03-20', participants: 250, image: '🎭' },
    { id: 3, name: 'Sports Day', category: 'Sports', date: '2024-03-25', participants: 180, image: '⚽' },
    { id: 4, name: 'Coding Competition', category: 'Academic', date: '2024-04-05', participants: 95, image: '💻' },
    { id: 5, name: 'Social Service Drive', category: 'Social', date: '2024-04-10', participants: 75, image: '❤️' },
  ]

  const categoryStats = {
    'Technical': 24,
    'Cultural': 18,
    'Sports': 22,
    'Academic': 28,
    'Social': 15,
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Activities & Events</h1>
            <p className="text-muted-foreground">Manage extracurricular activities and student participation</p>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition font-medium">
            New Activity
          </button>
        </div>

        {/* Category Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(categoryStats).map(([category, count]) => (
            <div key={category} className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm font-medium text-muted-foreground mb-2">{category}</p>
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-xs text-muted-foreground mt-2">events</p>
            </div>
          ))}
        </div>

        {/* Activities List */}
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="text-4xl">{activity.image}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold">{activity.name}</h3>
                      <span className="px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium">
                        {activity.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(activity.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {activity.participants} participants
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 transition">
                    View Details
                  </button>
                  <button className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 transition">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
