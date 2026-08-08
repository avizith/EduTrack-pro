'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Plus, Save, X, Search, Eye, ChevronLeft, ChevronRight } from 'lucide-react'

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<any[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedCourses, setSelectedCourses] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [showViewModal, setShowViewModal] = useState(false)
  const [viewCourse, setViewCourse] = useState<any>(null)
  const [newCourse, setNewCourse] = useState({
    courseCode: '',
    courseName: '',
    department: 'Engineering',
    credits: 3,
    description: '',
    instructor: '',
    semester: 'Fall 2026',
    capacity: 50,
    enrolled: 0,
  })

  const fetchCourses = async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const res = await fetch('/api/courses')
      if (!res.ok) {
        throw new Error(`Failed to fetch courses: ${res.status} ${res.statusText}`)
      }

      const json = await res.json()
      setCourses(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load courses', err)
      setErrorMessage('Unable to load course data from server.')
      setCourses([])
    } finally {
      setIsLoading(false)
      setIsLoaded(true)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (course.instructor && course.instructor.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesDepartment = filterDepartment === 'all' || course.department === filterDepartment
    return matchesSearch && matchesDepartment
  })

  const departments = Array.from(new Set(courses.map(c => c.department)))

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedCourses = filteredCourses.slice(startIndex, endIndex)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCourses(paginatedCourses.map(c => c.id))
    } else {
      setSelectedCourses([])
    }
  }

  const handleSelectCourse = (id: number) => {
    setSelectedCourses(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleBulkDelete = async () => {
    if (selectedCourses.length === 0) return

    setErrorMessage(null)

    const deleteResults = await Promise.allSettled(
      selectedCourses.map((id) =>
        fetch(`/api/courses/${id}`, { method: 'DELETE' })
      )
    )

    const hasFailure = deleteResults.some((result) =>
      result.status === 'rejected' || (result.status === 'fulfilled' && !result.value.ok)
    )

    if (hasFailure) {
      console.error('Some course delete operations failed', deleteResults)
      setErrorMessage('Some courses could not be deleted. Refreshing list to reconcile state.')
    }

    setSelectedCourses([])
    await fetchCourses()
  }

  const handleViewDetails = (course: any) => {
    setViewCourse(course)
    setShowViewModal(true)
  }

  const handleEdit = (course: any) => {
    setEditingId(course.id)
    setEditData({ ...course })
  }

  const handleSave = async () => {
    if (editData && editingId !== null) {
      setErrorMessage(null)

      try {
        const res = await fetch(`/api/courses/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editData),
        })

        if (!res.ok) {
          const errorText = await res.text()
          throw new Error(errorText || 'Failed to update course')
        }

        const json = await res.json()
        const updatedCourse = json.data

        if (updatedCourse) {
          setCourses(prev => prev.map(c => c.id === editingId ? updatedCourse : c))
        }

        setEditingId(null)
        setEditData(null)
      } catch (err) {
        console.error('API update error:', err)
        setErrorMessage('Unable to save course changes.')
      }
    }
  }

  const handleDelete = async (id: number) => {
    setErrorMessage(null)

    try {
      const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to delete course')
      }

      setCourses(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      console.error('API delete error:', err)
      setErrorMessage('Unable to delete course.')
    }
  }

  const handleNewCourseChange = (field: string, value: any) => {
    setNewCourse(prev => ({ ...prev, [field]: value }))
  }

  const handleAddCourse = async () => {
    if (!newCourse.courseCode || !newCourse.courseName) return

    setErrorMessage(null)

    try {
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCourse),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to add course')
      }

      const json = await res.json()
      const createdCourse = json.data

      if (createdCourse) {
        setCourses(prev => [...prev, createdCourse])
      }

      setShowAddForm(false)
      setNewCourse({
        courseCode: '',
        courseName: '',
        department: 'Engineering',
        credits: 3,
        description: '',
        instructor: '',
        semester: 'Fall 2026',
        capacity: 50,
        enrolled: 0,
      })
    } catch (err) {
      console.error('API add error:', err)
      setErrorMessage('Unable to add course.')
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading courses...</div>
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
              <h1 className="text-4xl font-bold text-white mb-2">Courses Management</h1>
              <p className="text-slate-400">Manage and edit all course information</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Course
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, code, or instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Bulk Actions Bar */}
        {selectedCourses.length > 0 && (
          <motion.div
            className="mb-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-between"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-blue-300">{selectedCourses.length} course(s) selected</p>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
            >
              <Trash2 className="w-4 h-4" />
              Delete Selected
            </button>
          </motion.div>
        )}

        {/* Courses Table */}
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
                      checked={selectedCourses.length === paginatedCourses.length && paginatedCourses.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/10 border-white/20"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Code</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Credits</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Instructor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Semester</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Capacity</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Enrolled</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCourses.map((course) => (
                  <tr key={course.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedCourses.includes(course.id)}
                        onChange={() => handleSelectCourse(course.id)}
                        className="w-4 h-4 rounded bg-white/10 border-white/20"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{course.courseCode}</td>
                    <td className="px-6 py-4 text-sm text-white">{course.courseName}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{course.department}</td>
                    <td className="px-6 py-4 text-sm text-white">{course.credits}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{course.instructor || '-'}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{course.semester}</td>
                    <td className="px-6 py-4 text-sm text-white">{course.capacity || '-'}</td>
                    <td className="px-6 py-4 text-sm text-white">{course.enrolled || 0}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(course)}
                          className="p-2 hover:bg-green-500/20 rounded-lg transition text-green-400"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(course)}
                          className="p-2 hover:bg-blue-500/20 rounded-lg transition text-blue-400"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(course.id)}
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
              Showing {startIndex + 1} to {Math.min(endIndex, filteredCourses.length)} of {filteredCourses.length} courses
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
                <h2 className="text-xl font-bold text-white">Edit Course</h2>
                <button
                  onClick={() => setEditingId(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course Code</label>
                  <input
                    type="text"
                    value={editData.courseCode}
                    onChange={(e) => setEditData({ ...editData, courseCode: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course Name</label>
                  <input
                    type="text"
                    value={editData.courseName}
                    onChange={(e) => setEditData({ ...editData, courseName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={editData.department}
                    onChange={(e) => setEditData({ ...editData, department: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Credits</label>
                  <input
                    type="number"
                    value={editData.credits}
                    onChange={(e) => setEditData({ ...editData, credits: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Instructor</label>
                  <input
                    type="text"
                    value={editData.instructor || ''}
                    onChange={(e) => setEditData({ ...editData, instructor: e.target.value })}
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
                  <label className="block text-sm font-medium text-slate-300 mb-2">Capacity</label>
                  <input
                    type="number"
                    value={editData.capacity || ''}
                    onChange={(e) => setEditData({ ...editData, capacity: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Enrolled</label>
                  <input
                    type="number"
                    value={editData.enrolled || 0}
                    onChange={(e) => setEditData({ ...editData, enrolled: Number(e.target.value) })}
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
        {showViewModal && viewCourse && (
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
                <h2 className="text-2xl font-bold text-white">Course Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Course Code</p>
                  <p className="text-sm font-medium text-white">{viewCourse.courseCode}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Course Name</p>
                  <p className="text-sm font-medium text-white">{viewCourse.courseName}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Department</p>
                  <p className="text-sm font-medium text-white">{viewCourse.department}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Credits</p>
                  <p className="text-sm font-medium text-white">{viewCourse.credits}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Instructor</p>
                  <p className="text-sm font-medium text-white">{viewCourse.instructor || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Semester</p>
                  <p className="text-sm font-medium text-white">{viewCourse.semester}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Capacity</p>
                  <p className="text-sm font-medium text-white">{viewCourse.capacity || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Enrolled</p>
                  <p className="text-sm font-medium text-white">{viewCourse.enrolled || 0}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg col-span-2">
                  <p className="text-xs text-slate-400 mb-1">Description</p>
                  <p className="text-sm font-medium text-white">{viewCourse.description || 'N/A'}</p>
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

        {/* Add Course Modal */}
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
                <h2 className="text-xl font-bold text-white">Add New Course</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course Code *</label>
                  <input
                    type="text"
                    value={newCourse.courseCode}
                    onChange={(e) => handleNewCourseChange('courseCode', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., CS101"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Course Name *</label>
                  <input
                    type="text"
                    value={newCourse.courseName}
                    onChange={(e) => handleNewCourseChange('courseName', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Introduction to Computer Science"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={newCourse.department}
                    onChange={(e) => handleNewCourseChange('department', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Engineering"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Credits</label>
                  <input
                    type="number"
                    value={newCourse.credits}
                    onChange={(e) => handleNewCourseChange('credits', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Instructor</label>
                  <input
                    type="text"
                    value={newCourse.instructor}
                    onChange={(e) => handleNewCourseChange('instructor', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Dr. John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Semester</label>
                  <input
                    type="text"
                    value={newCourse.semester}
                    onChange={(e) => handleNewCourseChange('semester', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Fall 2026"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Capacity</label>
                  <input
                    type="number"
                    value={newCourse.capacity}
                    onChange={(e) => handleNewCourseChange('capacity', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., 50"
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
                  onClick={handleAddCourse}
                  className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-lg shadow-blue-600/50"
                >
                  Add Course
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
