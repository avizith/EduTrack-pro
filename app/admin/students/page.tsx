'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Plus, Save, X, Search, Eye, Filter, ChevronLeft, ChevronRight, CheckSquare, Square } from 'lucide-react'

export default function AdminStudentsPage() {
  const formatNumber = (v: any, digits = 2) => {
    const n = Number(v)
    return Number.isFinite(n) ? n.toFixed(digits) : '—'
  }
  const [students, setStudents] = useState<any[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedStudents, setSelectedStudents] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showViewModal, setShowViewModal] = useState(false)
  const [viewStudent, setViewStudent] = useState<any>(null)
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    password: '',
    gpa: 3.5,
    department: 'Engineering',
    semester: '1',
    status: 'active',
    phone: '',
    batch: new Date().getFullYear().toString(),
    dob: '',
    address: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    avatar: '',
    bio: '',
    courses: [],
    achievements: [],
    activities: [],
    attendance: { present: 0, absent: 0, percentage: 0 },
    gpaTrend: []
  })

  const fetchStudents = async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const res = await fetch('/api/students')
      if (!res.ok) {
        throw new Error(`Failed to fetch students: ${res.status} ${res.statusText}`)
      }

      const json = await res.json()
      setStudents(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load students', err)
      setErrorMessage('Unable to load student data from server.')
      setStudents([])
    } finally {
      setIsLoading(false)
      setIsLoaded(true)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || student.department === filterDepartment
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const departments = Array.from(new Set(students.map(s => s.department)))

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedStudents = filteredStudents.slice(startIndex, endIndex)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStudents(paginatedStudents.map(s => s.id))
    } else {
      setSelectedStudents([])
    }
  }

  const handleSelectStudent = (id: number) => {
    setSelectedStudents(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleBulkDelete = async () => {
    if (selectedStudents.length === 0) return

    setErrorMessage(null)

    const deleteResults = await Promise.allSettled(
      selectedStudents.map((id) =>
        fetch(`/api/students/${id}`, { method: 'DELETE' })
      )
    )

    const hasFailure = deleteResults.some((result) =>
      result.status === 'rejected' || (result.status === 'fulfilled' && !result.value.ok)
    )

    if (hasFailure) {
      console.error('Some student delete operations failed', deleteResults)
      setErrorMessage('Some students could not be deleted. Refreshing list to reconcile state.')
    }

    setSelectedStudents([])
    await fetchStudents()
  }

  const handleViewDetails = (student: any) => {
    setViewStudent(student)
    setShowViewModal(true)
  }

  const handleEdit = (student: any) => {
    setEditingId(student.id)
    setEditData({ ...student })
  }

  const handleSave = async () => {
    if (editData && editingId !== null) {
      setErrorMessage(null)

      try {
        const res = await fetch(`/api/students/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editData),
        })

        if (!res.ok) {
          const errorText = await res.text()
          throw new Error(errorText || 'Failed to update student')
        }

        const json = await res.json()
        const updatedStudent = json.data

        if (updatedStudent) {
          setStudents(prev => prev.map(s => s.id === editingId ? updatedStudent : s))
        }

        setEditingId(null)
        setEditData(null)
      } catch (err) {
        console.error('API update error:', err)
        setErrorMessage('Unable to save student changes.')
      }
    }
  }

  const handleDelete = async (id: number) => {
    setErrorMessage(null)

    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to delete student')
      }

      setStudents(prev => prev.filter(s => s.id !== id))
    } catch (err) {
      console.error('API delete error:', err)
      setErrorMessage('Unable to delete student.')
    }
  }

  const handleChange = (field: string, value: any) => {
    setEditData({ ...editData, [field]: value })
  }

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.email) {
      alert('Please fill in name and email')
      return
    }

    setErrorMessage(null)

    const studentRequest = {
      name: newStudent.name,
      email: newStudent.email,
      password: newStudent.password,
      department: newStudent.department,
      batch: newStudent.batch,
      phone: newStudent.phone,
      bio: newStudent.bio,
      gpa: newStudent.gpa,
    }

    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentRequest),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to add student')
      }

      const json = await res.json()
      const createdStudent = json.data

      if (createdStudent) {
        setStudents(prev => [...prev, createdStudent])
      }

      setNewStudent({
        name: '',
        email: '',
        password: '',
        gpa: 3.5,
        department: 'Engineering',
        semester: '1',
        status: 'active',
        phone: '',
        batch: new Date().getFullYear().toString(),
        dob: '',
        address: '',
        enrollmentDate: new Date().toISOString().split('T')[0],
        avatar: '',
        bio: '',
        courses: [],
        achievements: [],
        activities: [],
        attendance: { present: 0, absent: 0, percentage: 0 },
        gpaTrend: []
      })
      setShowAddForm(false)
    } catch (err) {
      console.error('API add error:', err)
      setErrorMessage('Unable to add student.')
    }
  }

  const handleNewStudentChange = (field: string, value: any) => {
    setNewStudent({ ...newStudent, [field]: value })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 p-6 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Students Management</h1>
              <p className="text-slate-400">Manage and edit all student information</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Student
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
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
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </motion.div>

        {/* Bulk Actions Bar */}
        {selectedStudents.length > 0 && (
          <motion.div
            className="mb-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-between"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-blue-300">{selectedStudents.length} student(s) selected</p>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
            >
              <Trash2 className="w-4 h-4" />
              Delete Selected
            </button>
          </motion.div>
        )}

        {/* Students Table */}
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
                      checked={selectedStudents.length === paginatedStudents.length && paginatedStudents.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/10 border-white/20"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">CGPA</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Semester</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student) => (
                  <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleSelectStudent(student.id)}
                        className="w-4 h-4 rounded bg-white/10 border-white/20"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{student.email}</td>
                    <td className="px-6 py-4 text-sm text-white">{student.gpa.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{student.department}</td>
                    <td className="px-6 py-4 text-sm text-white">{student.semester}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        student.status === 'active' 
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-slate-500/20 text-slate-400'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(student)}
                          className="p-2 hover:bg-green-500/20 rounded-lg transition text-green-400"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(student)}
                          className="p-2 hover:bg-blue-500/20 rounded-lg transition text-blue-400"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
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
              Showing {startIndex + 1} to {Math.min(endIndex, filteredStudents.length)} of {filteredStudents.length} students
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
              className="bg-slate-800 border border-white/10 rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Edit Student</h2>
                <button
                  onClick={() => setEditingId(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editData.gpa}
                    onChange={(e) => handleChange('gpa', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={editData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Semester</label>
                  <input
                    type="text"
                    value={editData.semester}
                    onChange={(e) => handleChange('semester', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Password / Temporary Password</label>
                  <input
                    type="password"
                    value={editData.password || ''}
                    onChange={(e) => handleChange('password', e.target.value)}
                    placeholder="Leave blank to keep existing"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                  <select
                    value={editData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-end">
                <button
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2 rounded-lg border border-white/20 text-slate-300 hover:bg-white/10 transition"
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
        {showViewModal && viewStudent && (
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
                <h2 className="text-2xl font-bold text-white">Student Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Full Name</p>
                  <p className="text-sm font-medium text-white">{viewStudent.name}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Email</p>
                  <p className="text-sm font-medium text-white">{viewStudent.email}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Department</p>
                  <p className="text-sm font-medium text-white">{viewStudent.department}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Semester</p>
                  <p className="text-sm font-medium text-white">{viewStudent.semester}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">CGPA</p>
                  <p className="text-sm font-medium text-white">{viewStudent.gpa.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Status</p>
                  <span className={`text-sm font-medium ${
                    viewStudent.status === 'active' ? 'text-green-400' : 'text-slate-400'
                  }`}>{viewStudent.status}</span>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Phone</p>
                  <p className="text-sm font-medium text-white">{viewStudent.phone || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Batch</p>
                  <p className="text-sm font-medium text-white">{viewStudent.batch || 'N/A'}</p>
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

        {/* Add Student Modal */}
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
                <h2 className="text-xl font-bold text-white">Add New Student</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={newStudent.name}
                    onChange={(e) => handleNewStudentChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="Enter student's full name"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={newStudent.email}
                    onChange={(e) => handleNewStudentChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="student@university.edu"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Temporary Password</label>
                  <input
                    type="password"
                    value={newStudent.password}
                    onChange={(e) => handleNewStudentChange('password', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="Enter student's initial password"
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
                  onClick={handleAddStudent}
                  className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-lg shadow-blue-600/50"
                >
                  Add Student
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
