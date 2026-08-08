'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Plus, Save, X, Search, Eye, ChevronLeft, ChevronRight } from 'lucide-react'

export default function AdminTeachersPage() {
  const [teachers, setTeachers] = useState<any[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedTeachers, setSelectedTeachers] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showViewModal, setShowViewModal] = useState(false)
  const [viewTeacher, setViewTeacher] = useState<any>(null)
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    password: '',
    designation: 'Assistant Professor',
    department: 'Engineering',
    phone: '',
    specialization: '',
    qualification: '',
    status: 'active',
    hireDate: new Date().toISOString().split('T')[0],
    profileImage: '',
    bio: '',
  })

  const fetchTeachers = async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const res = await fetch('/api/teachers')
      if (!res.ok) {
        throw new Error(`Failed to fetch teachers: ${res.status} ${res.statusText}`)
      }

      const json = await res.json()
      setTeachers(Array.isArray(json.data) ? json.data : [])
    } catch (err: any) {
      console.error('Failed to load teachers', err)
      setErrorMessage('Unable to load teacher data from server.')
      setTeachers([])
    } finally {
      setIsLoading(false)
      setIsLoaded(true)
    }
  }

  useEffect(() => {
    fetchTeachers()
  }, [])

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || teacher.department === filterDepartment
    const matchesStatus = filterStatus === 'all' || teacher.status === filterStatus
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const departments = Array.from(new Set(teachers.map(t => t.department)))

  const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedTeachers = filteredTeachers.slice(startIndex, endIndex)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTeachers(paginatedTeachers.map(t => t.id))
    } else {
      setSelectedTeachers([])
    }
  }

  const handleSelectTeacher = (id: number) => {
    setSelectedTeachers(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleBulkDelete = async () => {
    if (selectedTeachers.length === 0) return

    setErrorMessage(null)

    const deleteResults = await Promise.allSettled(
      selectedTeachers.map((id) =>
        fetch(`/api/teachers/${id}`, { method: 'DELETE' })
      )
    )

    const hasFailure = deleteResults.some((result) =>
      result.status === 'rejected' || (result.status === 'fulfilled' && !result.value.ok)
    )

    if (hasFailure) {
      console.error('Some teacher delete operations failed', deleteResults)
      setErrorMessage('Some teachers could not be deleted. Refreshing list to reconcile state.')
    }

    setSelectedTeachers([])
    await fetchTeachers()
  }

  const handleViewDetails = (teacher: any) => {
    setViewTeacher(teacher)
    setShowViewModal(true)
  }

  const handleEdit = (teacher: any) => {
    setEditingId(teacher.id)
    setEditData({ ...teacher })
  }

  const handleSave = async () => {
    if (editData && editingId !== null) {
      setErrorMessage(null)

      try {
        const res = await fetch(`/api/teachers/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editData),
        })

        if (!res.ok) {
          const errorText = await res.text()
          throw new Error(errorText || 'Failed to update teacher')
        }

        const json = await res.json()
        const updatedTeacher = json.data

        if (updatedTeacher) {
          setTeachers(prev => prev.map(t => t.id === editingId ? updatedTeacher : t))
        }

        setEditingId(null)
        setEditData(null)
      } catch (err) {
        console.error('API update error:', err)
        setErrorMessage('Unable to save teacher changes.')
      }
    }
  }

  const handleDelete = async (id: number) => {
    setErrorMessage(null)

    try {
      const res = await fetch(`/api/teachers/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to delete teacher')
      }

      setTeachers(prev => prev.filter(t => t.id !== id))
    } catch (err) {
      console.error('API delete error:', err)
      setErrorMessage('Unable to delete teacher.')
    }
  }

  const handleChange = (field: string, value: any) => {
    setEditData({ ...editData, [field]: value })
  }

  const handleAddTeacher = async () => {
    if (!newTeacher.name || !newTeacher.email || !newTeacher.designation) {
      alert('Please fill in name, email, and designation')
      return
    }

    setErrorMessage(null)

    const teacherRequest = {
      name: newTeacher.name,
      email: newTeacher.email,
      password: newTeacher.password,
      department: newTeacher.department,
      phone: newTeacher.phone,
      designation: newTeacher.designation,
      specialization: newTeacher.specialization,
      qualification: newTeacher.qualification,
      bio: newTeacher.bio,
    }

    try {
      const res = await fetch('/api/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teacherRequest),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(errorText || 'Failed to add teacher')
      }

      const json = await res.json()
      const createdTeacher = json.data

      if (createdTeacher) {
        setTeachers(prev => [...prev, createdTeacher])
      }

      setNewTeacher({
        name: '',
        email: '',
        password: '',
        designation: 'Assistant Professor',
        department: 'Engineering',
        phone: '',
        specialization: '',
        qualification: '',
        status: 'active',
        hireDate: new Date().toISOString().split('T')[0],
        profileImage: '',
        bio: '',
      })
      setShowAddForm(false)
    } catch (err) {
      console.error('API add error:', err)
      setErrorMessage('Unable to add teacher.')
    }
  }

  const handleNewTeacherChange = (field: string, value: any) => {
    setNewTeacher({ ...newTeacher, [field]: value })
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
              <h1 className="text-4xl font-bold text-white mb-2">Teachers Management</h1>
              <p className="text-slate-400">Manage and edit all teacher information</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Teacher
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
        {selectedTeachers.length > 0 && (
          <motion.div
            className="mb-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-between"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-blue-300">{selectedTeachers.length} teacher(s) selected</p>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
            >
              <Trash2 className="w-4 h-4" />
              Delete Selected
            </button>
          </motion.div>
        )}

        {/* Teachers Table */}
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
                      checked={selectedTeachers.length === paginatedTeachers.length && paginatedTeachers.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded bg-white/10 border-white/20"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Department</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Designation</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Specialization</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTeachers.map((teacher) => (
                  <tr key={teacher.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedTeachers.includes(teacher.id)}
                        onChange={() => handleSelectTeacher(teacher.id)}
                        className="w-4 h-4 rounded bg-white/10 border-white/20"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{teacher.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{teacher.email}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{teacher.department}</td>
                    <td className="px-6 py-4 text-sm text-white">{teacher.designation}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{teacher.specialization || '-'}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        teacher.status === 'active' 
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-slate-500/20 text-slate-400'
                      }`}>
                        {teacher.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(teacher)}
                          className="p-2 hover:bg-green-500/20 rounded-lg transition text-green-400"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(teacher)}
                          className="p-2 hover:bg-blue-500/20 rounded-lg transition text-blue-400"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(teacher.id)}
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
              Showing {startIndex + 1} to {Math.min(endIndex, filteredTeachers.length)} of {filteredTeachers.length} teachers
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
                <h2 className="text-2xl font-bold text-white">Edit Teacher</h2>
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
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={editData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Designation</label>
                  <input
                    type="text"
                    value={editData.designation}
                    onChange={(e) => handleChange('designation', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Specialization</label>
                  <input
                    type="text"
                    value={editData.specialization}
                    onChange={(e) => handleChange('specialization', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Qualification</label>
                  <input
                    type="text"
                    value={editData.qualification}
                    onChange={(e) => handleChange('qualification', e.target.value)}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                  <input
                    type="text"
                    value={editData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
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
        {showViewModal && viewTeacher && (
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
                <h2 className="text-2xl font-bold text-white">Teacher Details</h2>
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
                  <p className="text-sm font-medium text-white">{viewTeacher.name}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Email</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.email}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Department</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.department}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Designation</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.designation}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Specialization</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.specialization || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Qualification</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.qualification || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Phone</p>
                  <p className="text-sm font-medium text-white">{viewTeacher.phone || 'N/A'}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <p className="text-xs text-slate-400 mb-1">Status</p>
                  <span className={`text-sm font-medium ${
                    viewTeacher.status === 'active' ? 'text-green-400' : 'text-slate-400'
                  }`}>{viewTeacher.status}</span>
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

        {/* Add Teacher Modal */}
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
                <h2 className="text-xl font-bold text-white">Add New Teacher</h2>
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
                    value={newTeacher.name}
                    onChange={(e) => handleNewTeacherChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="Enter teacher's full name"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={newTeacher.email}
                    onChange={(e) => handleNewTeacherChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="teacher@university.edu"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Temporary Password</label>
                  <input
                    type="password"
                    value={newTeacher.password}
                    onChange={(e) => handleNewTeacherChange('password', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="Enter teacher's initial password"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Designation *</label>
                  <input
                    type="text"
                    value={newTeacher.designation}
                    onChange={(e) => handleNewTeacherChange('designation', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Assistant Professor"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
                  <input
                    type="text"
                    value={newTeacher.department}
                    onChange={(e) => handleNewTeacherChange('department', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g., Engineering"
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
                  onClick={handleAddTeacher}
                  className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition font-medium shadow-lg shadow-blue-600/50"
                >
                  Add Teacher
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
