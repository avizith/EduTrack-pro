'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Plus, Save, X, Search, Eye, ChevronLeft, ChevronRight } from 'lucide-react'

export default function AdminGradesPage() {
  const [grades, setGrades] = useState<any[]>([])
  const [students, setStudents] = useState<any[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedGrades, setSelectedGrades] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [filterSemester, setFilterSemester] = useState('all')
  const [showViewModal, setShowViewModal] = useState(false)
  const [viewGrade, setViewGrade] = useState<any>(null)
  const [newGrade, setNewGrade] = useState({
    studentId: 1,
    courseId: 1,
    semester: 'Fall 2026',
    academicYear: '2026-2027',
    marks: 0,
    grade: 'A',
    gradePoints: 4.0,
    gpa: 4.0,
  })

  const fetchGrades = async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const res = await fetch('/api/grades')
      if (!res.ok) {
        throw new Error(`Failed to fetch grades: ${res.status} ${res.statusText}`)
      }

      const json = await res.json()
      setGrades(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load grades', err)
      setErrorMessage('Unable to load grade data from server.')
      setGrades([])
    } finally {
      setIsLoading(false)
      setIsLoaded(true)
    }
  }

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/students')
      if (!res.ok) {
        throw new Error(`Failed to fetch students: ${res.status} ${res.statusText}`)
      }
      const json = await res.json()
      setStudents(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load student references', err)
      setStudents([])
    }
  }

  const fetchCourses = async () => {
    try {
      const res = await fetch('/api/courses')
      if (!res.ok) {
        throw new Error(`Failed to fetch courses: ${res.status} ${res.statusText}`)
      }
      const json = await res.json()
      setCourses(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load course references', err)
      setCourses([])
    }
  }

  useEffect(() => {
    const loadAll = async () => {
      setIsLoading(true)
      setErrorMessage(null)
      await Promise.all([fetchGrades(), fetchStudents(), fetchCourses()])
      setIsLoading(false)
      setIsLoaded(true)
    }

    loadAll()
  }, [])

  const getStudentName = (studentId: number) => {
    const student = students.find((s) => s.id === studentId)
    return student?.name || 'Unknown'
  }

  const getCourseName = (courseId: number) => {
    const course = courses.find((c) => c.id === courseId)
    return course?.courseName || 'Unknown'
  }

  const filteredGrades = grades.filter(grade => {
    const studentName = getStudentName(grade.studentId).toLowerCase()
    const courseName = getCourseName(grade.courseId).toLowerCase()
    const matchesSearch = studentName.includes(searchTerm.toLowerCase()) ||
      courseName.includes(searchTerm.toLowerCase()) ||
      grade.grade.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSemester = filterSemester === 'all' || grade.semester === filterSemester
    return matchesSearch && matchesSemester
  })

  const semesters = Array.from(new Set(grades.map(g => g.semester)))

  const totalPages = Math.ceil(filteredGrades.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedGrades = filteredGrades.slice(startIndex, endIndex)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedGrades(paginatedGrades.map(g => g.id))
    } else {
      setSelectedGrades([])
    }
  }

  const handleSelectGrade = (id: number) => {
    setSelectedGrades(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleBulkDelete = async () => {
    if (selectedGrades.length === 0) return

    setErrorMessage(null)

    const deleteResults = await Promise.allSettled(
      selectedGrades.map((id) =>
        fetch(`/api/grades/${id}`, { method: 'DELETE' })
      )
    )

    const hasFailure = deleteResults.some((result) =>
      result.status === 'rejected' || (result.status === 'fulfilled' && !result.value.ok)
    )

    if (hasFailure) {
      console.error('Some grade delete operations failed', deleteResults)
      setErrorMessage('Some grades could not be deleted. Refreshing list to reconcile state.')
    }

    setSelectedGrades([])
    await fetchGrades()
  }

  const handleViewDetails = (grade: any) => {
    setViewGrade(grade)
    setShowViewModal(true)
  }

  const handleEdit = (grade: any) => {
    setEditingId(grade.id)
    setEditData({ ...grade })
  }

  const handleSave = async () => {
    if (editData && editingId !== null) {
      setErrorMessage(null)

      try {
        const res = await fetch(`/api/grades/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editData),
        })

        if (!res.ok) {
          const errorText = await res.text()
          throw new Error(errorText || 'Failed to update grade')
        }

        const json = await res.json()
        const updatedGrade = json.data

        if (updatedGrade) {
          setGrades(prev => prev.map(g => g.id === editingId ? updatedGrade : g))
        }

        setEditingId(null)
        setEditData(null)
      } catch (err) {
        console.error('API update error:', err)
        setErrorMessage('Unable to save grade changes.')
      }
    }
  }

  const handleDelete = async (id: number) => {
    setErrorMessage(null)

    try {
      const res = await fetch(`/api/grades/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to delete grade')
      }

      setGrades(prev => prev.filter(g => g.id !== id))
    } catch (err) {
      console.error('API delete error:', err)
      setErrorMessage('Unable to delete grade.')
    }
  }

  const handleNewGradeChange = (field: string, value: any) => {
    setNewGrade(prev => ({ ...prev, [field]: value }))
  }

  const handleAddGrade = async () => {
    if (!newGrade.studentId || !newGrade.courseId || !newGrade.grade) return

    setErrorMessage(null)

    try {
      const res = await fetch('/api/grades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: newGrade.studentId,
          courseId: newGrade.courseId,
          semester: newGrade.semester,
          academicYear: newGrade.academicYear,
          marks: newGrade.marks,
          grade: newGrade.grade,
          gradePoints: newGrade.gradePoints,
          gpa: newGrade.gpa,
          userId: 'admin',
        }),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to add grade')
      }

      const json = await res.json()
      const createdGrade = json.data

      if (createdGrade) {
        setGrades(prev => [...prev, createdGrade])
      }

      setShowAddForm(false)
      setNewGrade({
        studentId: 1,
        courseId: 1,
        semester: 'Fall 2026',
        academicYear: '2026-2027',
        marks: 0,
        grade: 'A',
        gradePoints: 4.0,
        gpa: 4.0,
      })
    } catch (err) {
      console.error('API add error:', err)
      setErrorMessage('Unable to add grade.')
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading grades...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Grades Management</h1>
              <p className="text-slate-400">Manage and edit all grade records</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            >
              <Plus className="w-5 h-5" />
              Assign Grade
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by student, course, or grade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <select
              value={filterSemester}
              onChange={(e) => setFilterSemester(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
            >
              <option value="all">All Semesters</option>
              {semesters.map(sem => (
                <option key={sem} value={sem}>{sem}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Bulk Actions Bar */}
        {selectedGrades.length > 0 && (
          <motion.div
            className="mb-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-between"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-blue-300">{selectedGrades.length} grade(s) selected</p>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
            >
              <Trash2 className="w-4 h-4" />
              Delete Selected
            </button>
          </motion.div>
        )}

        {/* Grades Table */}
        <motion.div
          className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-4 text-left text-sm font-semibold text-slate-300 w-10">
                    <input
                      type="checkbox"
                      checked={selectedGrades.length === paginatedGrades.length && paginatedGrades.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/10 border-white/20"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Course</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Semester</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Marks</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Grade</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">GPA</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedGrades.map((grade) => (
                  <tr key={grade.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedGrades.includes(grade.id)}
                        onChange={() => handleSelectGrade(grade.id)}
                        className="w-4 h-4 rounded bg-white/10 border-white/20"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-white">{getStudentName(grade.studentId)}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{getCourseName(grade.courseId)}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{grade.semester}</td>
                    <td className="px-6 py-4 text-sm text-white">{grade.marks || '-'}</td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{grade.grade}</td>
                    <td className="px-6 py-4 text-sm text-white">{grade.gpa || '-'}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(grade)}
                          className="p-2 hover:bg-green-500/20 rounded-lg transition text-green-400"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(grade)}
                          className="p-2 hover:bg-blue-500/20 rounded-lg transition text-blue-400"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(grade.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
            <p className="text-sm text-slate-400">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredGrades.length)} of {filteredGrades.length} grades
            </p>
            <div className="flex items-center gap-2">
              <select
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1) }}
                className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500/50"
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
              </select>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <span className="text-sm text-white">Page {currentPage} of {totalPages}</span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Edit Modal */}
        {editingId !== null && editData && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setEditingId(null)}
          >
            <motion.div
              className="bg-slate-800 border border-white/10 rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Edit Grade</h2>
                <button
                  onClick={() => setEditingId(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Student ID</label>
                  <input
                    type="number"
                    value={editData.studentId}
                    onChange={(e) => setEditData({ ...editData, studentId: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course ID</label>
                  <input
                    type="number"
                    value={editData.courseId}
                    onChange={(e) => setEditData({ ...editData, courseId: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Semester</label>
                  <input
                    type="text"
                    value={editData.semester}
                    onChange={(e) => setEditData({ ...editData, semester: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Marks</label>
                  <input
                    type="number"
                    value={editData.marks || ''}
                    onChange={(e) => setEditData({ ...editData, marks: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Grade</label>
                  <input
                    type="text"
                    value={editData.grade}
                    onChange={(e) => setEditData({ ...editData, grade: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">GPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editData.gpa || ''}
                    onChange={(e) => setEditData({ ...editData, gpa: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 justify-end pt-4">
                <button
                  onClick={() => setEditingId(null)}
                  className="px-6 py-2 rounded-lg border border-white/20 text-slate-300 hover:bg-white/10 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/50 transition flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* View Details Modal */}
        {showViewModal && viewGrade && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowViewModal(false)}
          >
            <motion.div
              className="bg-slate-800 border border-white/10 rounded-xl max-w-2xl w-full p-6"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Grade Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Student</p>
                  <p className="text-sm font-medium text-white">{getStudentName(viewGrade.studentId)}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Course</p>
                  <p className="text-sm font-medium text-white">{getCourseName(viewGrade.courseId)}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Semester</p>
                  <p className="text-sm font-medium text-white">{viewGrade.semester}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Academic Year</p>
                  <p className="text-sm font-medium text-white">{viewGrade.academicYear}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Marks</p>
                  <p className="text-sm font-medium text-white">{viewGrade.marks || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Grade</p>
                  <p className="text-sm font-medium text-white">{viewGrade.grade}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Grade Points</p>
                  <p className="text-sm font-medium text-white">{viewGrade.gradePoints || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">GPA</p>
                  <p className="text-sm font-medium text-white">{viewGrade.gpa || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-end mt-6">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="px-6 py-2 rounded-lg border border-white/20 text-slate-300 hover:bg-white/10 transition font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Add Grade Modal */}
        {showAddForm && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowAddForm(false)}
          >
            <motion.div
              className="bg-slate-800 border border-white/10 rounded-xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Assign New Grade</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Student ID *</label>
                  <input
                    type="number"
                    value={newGrade.studentId}
                    onChange={(e) => handleNewGradeChange('studentId', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 1"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course ID *</label>
                  <input
                    type="number"
                    value={newGrade.courseId}
                    onChange={(e) => handleNewGradeChange('courseId', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Semester</label>
                  <input
                    type="text"
                    value={newGrade.semester}
                    onChange={(e) => handleNewGradeChange('semester', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Fall 2026"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Academic Year</label>
                  <input
                    type="text"
                    value={newGrade.academicYear}
                    onChange={(e) => handleNewGradeChange('academicYear', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 2026-2027"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Marks</label>
                  <input
                    type="number"
                    value={newGrade.marks}
                    onChange={(e) => handleNewGradeChange('marks', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 95"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Grade *</label>
                  <input
                    type="text"
                    value={newGrade.grade}
                    onChange={(e) => handleNewGradeChange('grade', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., A"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Grade Points</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newGrade.gradePoints}
                    onChange={(e) => handleNewGradeChange('gradePoints', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 4.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">GPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newGrade.gpa}
                    onChange={(e) => handleNewGradeChange('gpa', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 4.0"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 justify-end pt-4">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-2 rounded-lg border border-white/20 text-slate-300 hover:bg-white/10 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddGrade}
                  className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-lg shadow-blue-600/50"
                >
                  Assign Grade
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
