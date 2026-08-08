import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { students, teachers } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'mithunavizithdash2222@gmail.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, role } = body

    if (!email || typeof email !== 'string') {
      return badRequest('Email is required')
    }
    if (!password || typeof password !== 'string') {
      return badRequest('Password is required')
    }

    if (role === 'admin') {
      if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
        const user = { id: 'admin', name: 'EduTrack Admin', email: ADMIN_EMAIL, role: 'admin', isAdmin: true }
        const res = NextResponse.json({ data: user })
        res.cookies.set('isLoggedIn', 'true', { path: '/', maxAge: 60 * 60 * 24 })
        res.cookies.set('user', JSON.stringify(user), { path: '/', maxAge: 60 * 60 * 24 })
        return res
      }
      return badRequest('Invalid admin credentials')
    }

    if (role === 'teacher') {
      const foundTeachers = await db.select().from(teachers).where(eq(teachers.email, email.toLowerCase()))
      if (!foundTeachers || foundTeachers.length === 0) {
        return badRequest('Invalid teacher credentials')
      }

      const teacher = foundTeachers[0]
      if (!teacher.password) {
        return badRequest('Teacher account has no password set. Contact admin.')
      }

      const isPasswordValid = await bcrypt.compare(password, teacher.password)
      if (!isPasswordValid) {
        return badRequest('Invalid teacher credentials')
      }

      const user = {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        isAdmin: false,
        role: 'teacher',
        department: teacher.department,
        designation: teacher.designation,
        profileImage: teacher.profileImage || null,
      }

      const res = NextResponse.json({ data: user })
      res.cookies.set('isLoggedIn', 'true', { path: '/', maxAge: 60 * 60 * 24 })
      res.cookies.set('user', JSON.stringify(user), { path: '/', maxAge: 60 * 60 * 24 })
      return res
    }

    // student login
    const foundStudents = await db.select().from(students).where(eq(students.email, email.toLowerCase()))
    if (!foundStudents || foundStudents.length === 0) {
      return badRequest('Invalid student credentials')
    }

    const student = foundStudents[0]
    if (!student.password) {
      return badRequest('Student account has no password set. Contact admin.')
    }

    const isPasswordValid = await bcrypt.compare(password, student.password)
    if (!isPasswordValid) {
      return badRequest('Invalid student credentials')
    }

    const user = {
      id: student.id,
      name: student.name,
      email: student.email,
      isAdmin: false,
      role: 'student',
      department: student.department,
      batch: student.batch,
      gpa: student.gpa,
      profileImage: student.profileImage || null,
    }

    const res = NextResponse.json({ data: user })
    res.cookies.set('isLoggedIn', 'true', { path: '/', maxAge: 60 * 60 * 24 })
    res.cookies.set('user', JSON.stringify(user), { path: '/', maxAge: 60 * 60 * 24 })
    return res
  } catch (error) {
    return internalServerError(error)
  }
}

