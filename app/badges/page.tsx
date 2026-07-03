import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Crown, Award, Star, Zap } from 'lucide-react'

export default function BadgesPage() {
  const badges = [
    { id: 1, name: 'Brilliant Mind', level: 'Gold', description: 'GPA >= 3.8', icon: '🧠', earnedCount: 24 },
    { id: 2, name: 'Perfect Score', level: 'Platinum', description: 'Scored 100% in a course', icon: '🎯', earnedCount: 8 },
    { id: 3, name: 'Participation King', level: 'Silver', description: '10+ activities participated', icon: '🎉', earnedCount: 45 },
    { id: 4, name: 'Sports Champion', level: 'Gold', description: 'Won in inter-college sports', icon: '🏆', earnedCount: 12 },
    { id: 5, name: 'Tech Wizard', level: 'Platinum', description: 'Won coding competition', icon: '💻', earnedCount: 6 },
    { id: 6, name: 'Quick Learner', level: 'Bronze', description: 'Completed course in first attempt', icon: '⚡', earnedCount: 89 },
  ]

  const levelStats = {
    'Platinum': { count: 14, color: 'from-cyan-400 to-blue-400' },
    'Gold': { count: 36, color: 'from-yellow-400 to-orange-400' },
    'Silver': { count: 45, color: 'from-gray-300 to-gray-400' },
    'Bronze': { count: 89, color: 'from-orange-600 to-yellow-600' },
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Achievement Badges</h1>
            <p className="text-muted-foreground">Recognize and reward student achievements and milestones</p>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-700 transition font-medium">
            Create Badge
          </button>
        </div>

        {/* Badge Level Distribution */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(levelStats).map(([level, stats]) => (
            <div key={level} className={`bg-gradient-to-br ${stats.color} rounded-lg p-4 text-white`}>
              <p className="text-sm font-medium opacity-90 mb-2">{level}</p>
              <p className="text-2xl font-bold">{stats.count}</p>
              <p className="text-xs opacity-75 mt-2">badges earned</p>
            </div>
          ))}
        </div>

        {/* Badges Grid */}
        <div>
          <h2 className="text-lg font-bold mb-4">Available Badges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map((badge) => {
              const bgColor = 
                badge.level === 'Platinum' ? 'from-cyan-50 to-blue-50 dark:from-cyan-900 dark:to-blue-900 border-cyan-200 dark:border-cyan-700' :
                badge.level === 'Gold' ? 'from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 border-yellow-200 dark:border-yellow-700' :
                badge.level === 'Silver' ? 'from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-gray-200 dark:border-gray-700' :
                'from-orange-50 to-yellow-50 dark:from-orange-900 dark:to-yellow-900 border-orange-200 dark:border-orange-700'

              return (
                <div
                  key={badge.id}
                  className={`bg-gradient-to-br ${bgColor} border rounded-lg p-6 hover:shadow-lg transition`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{badge.icon}</div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      badge.level === 'Platinum' ? 'bg-cyan-200 dark:bg-cyan-700 text-cyan-700 dark:text-cyan-200' :
                      badge.level === 'Gold' ? 'bg-yellow-200 dark:bg-yellow-700 text-yellow-700 dark:text-yellow-200' :
                      badge.level === 'Silver' ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200' :
                      'bg-orange-200 dark:bg-orange-700 text-orange-700 dark:text-orange-200'
                    }`}>
                      {badge.level}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{badge.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{badge.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-current opacity-50">
                    <span className="text-sm font-medium">{badge.earnedCount} earned</span>
                    <button className="px-3 py-1 text-sm rounded hover:opacity-75 transition bg-foreground bg-opacity-10">
                      Award
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Badge Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Total Awards Distributed</h3>
            <div className="space-y-4">
              {Object.entries(levelStats).map(([level, stats]) => (
                <div key={level}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{level}</span>
                    <span className="text-sm text-muted-foreground">{stats.count} ({Math.round(stats.count/184*100)}%)</span>
                  </div>
                  <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                      style={{ width: `${(stats.count/184)*100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
              Total badges distributed: 184
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Top Badge Earners</h3>
            <div className="space-y-3">
              {[
                { name: 'Rajesh Kumar', badges: 12 },
                { name: 'Priya Sharma', badges: 11 },
                { name: 'Amit Patel', badges: 10 },
                { name: 'Neha Singh', badges: 9 },
                { name: 'Vikram Desai', badges: 8 },
              ].map((earner, index) => (
                <div key={earner.name} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium">{earner.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="font-bold">{earner.badges}</span>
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

