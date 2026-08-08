import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { students } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    const studentList = await db.select().from(students)
    // Convert decimal/string numeric fields to JS numbers for safe client usage
    const normalized = studentList.map(s => ({
      ...s,
      gpa: s.gpa != null ? Number(String(s.gpa)) : null,
    }))
    return NextResponse.json({ data: normalized }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, department, batch, phone, bio, password } = body

    if (!name || typeof name !== 'string' || name.trim() === '') {
      return badRequest('Field "name" is required and must be a non-empty string')
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return badRequest('Field "email" is required and must be a valid email address')
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : null

    const newStudent = {
      userId: `user_${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department: department || 'General',
      batch: batch || `${new Date().getFullYear()}`,
      phone: phone || '',
      gpa: body.gpa != null ? Number(body.gpa) : 0,
      status: 'active',
      bio: bio || '',
      password: hashedPassword,
    }

    const insertResult = await db.insert(students).values({
      ...newStudent,
      // store as string to satisfy DECIMAL column expectations
      gpa: String(newStudent.gpa),
    })
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert student into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newStudent } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
