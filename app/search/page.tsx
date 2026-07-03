'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { motion } from 'framer-motion'
import { Search as SearchIcon, Users, BookOpen, Award, FileText } from 'lucide-react'
import { useState } from 'react'

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const allData = {
    students: [
      { id: 1, name: 'Rajesh Kumar', email: 'rajesh@university.edu', gpa: 4.0 },
      { id: 2, name: 'Priya Sharma', email: 'priya@university.edu', gpa: 3.95 },
      { id: 3, name: 'Amit Patel', email: 'amit@university.edu', gpa: 3.90 },
      { id: 4, name: 'Neha Singh', email: 'neha@university.edu', gpa: 3.87 },
      { id: 5, name: 'Vikram Desai', email: 'vikram@university.edu', gpa: 3.85 },
    ],
    courses: [
      { id: 1, name: 'Data Structures', code: 'CS201', instructor: 'Dr. Rajesh' },
      { id: 2, name: 'Web Technologies', code: 'CS301', instructor: 'Prof. Sharma' },
      { id: 3, name: 'Database Design', code: 'CS202', instructor: 'Dr. Patel' },
      { id: 4, name: 'Algorithms', code: 'CS203', instructor: 'Dr. Kumar' },
      { id: 5, name: 'Computer Networks', code: 'CS204', instructor: 'Prof. Singh' },
    ],
    achievements: [
      { id: 1, name: 'Perfect GPA Achievement', description: 'Maintained 4.0 GPA' },
      { id: 2, name: 'High Achiever Badge', description: 'Achieved 95%+ GPA' },
      { id: 3, name: 'Excellence Award', description: 'Outstanding performance' },
      { id: 4, name: 'Perfect Attendance', description: '100% attendance record' },
    ],
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setHasSearched(false)
      return
    }

    setHasSearched(true)
    const query = searchQuery.toLowerCase()
    const results: any[] = []

    // Search students
    allData.students.forEach((student) => {
      if (
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query)
      ) {
        results.push({ ...student, type: 'student' })
      }
    })

    // Search courses
    allData.courses.forEach((course) => {
      if (
        course.name.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query)
      ) {
        results.push({ ...course, type: 'course' })
      }
    })

    // Search achievements
    allData.achievements.forEach((achievement) => {
      if (
        achievement.name.toLowerCase().includes(query) ||
        achievement.description.toLowerCase().includes(query)
      ) {
        results.push({ ...achievement, type: 'achievement' })
      }
    })

    setSearchResults(results)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'student':
        return Users
      case 'course':
        return BookOpen
      case 'achievement':
        return Award
      default:
        return FileText
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'student':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/30'
      case 'course':
        return 'text-green-400 bg-green-500/10 border-green-500/30'
      case 'achievement':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/30'
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/30'
    }
  }

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="headline-xl text-foreground mb-2">Search</h1>
          <p className="text-muted-foreground">Find students, courses, and achievements</p>
        </div>

        {/* Search Bar */}
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search by name, email, course code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border/50 text-foreground placeholder-muted-foreground focus:border-blue-500/50 focus:outline-none transition"
            />
            <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          </div>
          <button
            onClick={handleSearch}
            className="premium-btn-primary px-6 py-3 rounded-xl font-medium"
          >
            Search
          </button>
        </motion.div>

        {/* Results */}
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <p className="text-sm text-muted-foreground">
              Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
            </p>

            {searchResults.length === 0 ? (
              <motion.div
                className="premium-card p-12 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <SearchIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No results found for your search</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.map((result, idx) => {
                  const Icon = getIcon(result.type)
                  return (
                    <motion.div
                      key={idx}
                      className={`premium-card p-5 border ${getColor(result.type)} hover:scale-105 transition cursor-pointer`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${getColor(result.type)}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{result.name || result.code}</h3>
                          {result.type === 'student' && (
                            <>
                              <p className="text-xs text-muted-foreground">{result.email}</p>
                              <p className="text-xs text-blue-400 mt-2">GPA: {result.gpa}</p>
                            </>
                          )}
                          {result.type === 'course' && (
                            <>
                              <p className="text-xs text-muted-foreground">{result.instructor}</p>
                              <p className="text-xs text-green-400 mt-2">{result.code}</p>
                            </>
                          )}
                          {result.type === 'achievement' && (
                            <p className="text-xs text-muted-foreground mt-2">{result.description}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </motion.div>
        )}

        {!hasSearched && (
          <motion.div
            className="premium-card p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <SearchIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-30" />
            <p className="text-muted-foreground text-lg">Enter a search query to get started</p>
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  )
}
