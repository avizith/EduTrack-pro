'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { motion } from 'framer-motion'
import { Award, BookOpen, Trophy, Star, CheckCircle, Calendar } from 'lucide-react'

export default function TimelinePage() {
  const timelineEvents = [
    {
      date: 'January 20, 2024',
      title: 'High Achiever Badge',
      description: 'Earned for maintaining 95%+ GPA',
      type: 'achievement',
      icon: Star,
    },
    {
      date: 'January 18, 2024',
      title: 'Perfect Attendance Week',
      description: 'Attended all classes for the entire week',
      type: 'attendance',
      icon: CheckCircle,
    },
    {
      date: 'January 15, 2024',
      title: 'Completed "Cloud Technologies" Course',
      description: 'Final grade: A+ (97%)',
      type: 'course',
      icon: BookOpen,
    },
    {
      date: 'January 10, 2024',
      title: 'Winner - Coding Competition',
      description: 'Won first place in university-wide hackathon',
      type: 'award',
      icon: Trophy,
    },
    {
      date: 'January 5, 2024',
      title: 'Excellence in Project Work',
      description: 'Project recognized by department head',
      type: 'award',
      icon: Award,
    },
    {
      date: 'December 28, 2023',
      title: 'Semester Completion',
      description: 'Completed Fall semester with 3.95 GPA',
      type: 'milestone',
      icon: CheckCircle,
    },
    {
      date: 'December 20, 2023',
      title: 'Dean\'s List Nomination',
      description: 'Selected for academic excellence',
      type: 'achievement',
      icon: Star,
    },
    {
      date: 'December 10, 2023',
      title: 'Workshop Participation',
      description: 'Completed "Advanced React & Next.js" workshop',
      type: 'course',
      icon: BookOpen,
    },
  ]

  const getColorClass = (type: string) => {
    switch (type) {
      case 'achievement':
        return 'border-blue-500/30 bg-blue-500/10'
      case 'award':
        return 'border-purple-500/30 bg-purple-500/10'
      case 'course':
        return 'border-green-500/30 bg-green-500/10'
      case 'attendance':
        return 'border-yellow-500/30 bg-yellow-500/10'
      case 'milestone':
        return 'border-pink-500/30 bg-pink-500/10'
      default:
        return 'border-blue-500/30 bg-blue-500/10'
    }
  }

  const getIconColor = (type: string) => {
    switch (type) {
      case 'achievement':
        return 'text-blue-400'
      case 'award':
        return 'text-purple-400'
      case 'course':
        return 'text-green-400'
      case 'attendance':
        return 'text-yellow-400'
      case 'milestone':
        return 'text-pink-400'
      default:
        return 'text-blue-400'
    }
  }

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="headline-xl text-foreground mb-2">Achievement Timeline</h1>
          <p className="text-muted-foreground">Your journey of academic excellence and milestones</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-pink-500/50" />

          {/* Events */}
          <div className="space-y-6">
            {timelineEvents.map((event, idx) => {
              const Icon = event.icon
              return (
                <motion.div
                  key={idx}
                  className="ml-24 relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute -left-20 top-1 w-10 h-10 rounded-full border-4 border-background flex items-center justify-center ${
                    idx === 0 ? 'bg-blue-500' : 'bg-slate-600'
                  }`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Event card */}
                  <div className={`premium-card p-5 border ${getColorClass(event.type)} hover:border-opacity-100 transition`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          {event.date}
                        </p>
                        <h3 className={`text-lg font-semibold mt-2 ${getIconColor(event.type)}`}>{event.title}</h3>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        event.type === 'achievement'
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          : event.type === 'award'
                          ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                          : event.type === 'course'
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : event.type === 'attendance'
                          ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                          : 'bg-pink-500/20 text-pink-400 border-pink-500/30'
                      }`}>
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  )
}
