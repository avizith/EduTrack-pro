'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Plus, Save, X, Search } from 'lucide-react'
import { studentsData } from '@/lib/students-data'
import Link from 'next/link'

export default function AdminStudentsPage() {
  const [students, setStudents] = useState(Object.values(studentsData))
  const [isLoaded, setIsLoaded] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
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

  useEffect(() => {
    const storedStudents = localStorage.getItem('studentsData')
    if (storedStudents) {
      try {
        const parsedStudents = JSON.parse(storedStudents)
        setStudents(parsedStudents)
      } catch (error) {
        console.error('Error parsing stored students:', error)
      }
    }
    setIsLoaded(true)
  }, [])

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEdit = (student: any) => {
    setEditingId(student.id)
    setEditData({ ...student })
  }

  const handleSave = () => {
    if (editData && editingId !== null) {
      const updatedStudents = students.map(s => s.id === editingId ? editData : s)
      setStudents(updatedStudents)
      localStorage.setItem('studentsData', JSON.stringify(updatedStudents))
      setEditingId(null)
      setEditData(null)
    }
  }

  const handleDelete = (id: number) => {
    const updatedStudents = students.filter(s => s.id !== id)
    setStudents(updatedStudents)
    localStorage.setItem('studentsData', JSON.stringify(updatedStudents))
  }

  const handleChange = (field: string, value: any) => {
    setEditData({ ...editData, [field]: value })
  }

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email) {
      alert('Please fill in name and email')
      return
    }

    const studentId = Math.max(...students.map(s => s.id), 0) + 1
    const studentToAdd = {
      id: studentId,
      ...newStudent,
      avatar: newStudent.avatar || newStudent.name.substring(0, 2).toUpperCase()
    }

    const updatedStudents = [...students, studentToAdd]
    setStudents(updatedStudents)
    localStorage.setItem('studentsData', JSON.stringify(updatedStudents))
    
    setNewStudent({
      name: '',
      email: '',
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

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50"
            />
          </div>
        </motion.div>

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
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition">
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
