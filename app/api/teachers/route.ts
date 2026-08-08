import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { teachers } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    const teacherList = await db.select().from(teachers)
    return NextResponse.json({ data: teacherList }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, department, phone, designation, specialization, qualification, bio, password } = body

    if (!name || typeof name !== 'string' || name.trim() === '') {
      return badRequest('Field "name" is required and must be a non-empty string')
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return badRequest('Field "email" is required and must be a valid email address')
    }

    if (!designation || typeof designation !== 'string' || designation.trim() === '') {
      return badRequest('Field "designation" is required and must be a non-empty string')
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : null

    const newTeacher = {
      userId: `user_${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department: department || 'General',
      phone: phone || '',
      designation: designation.trim(),
      specialization: specialization || '',
      qualification: qualification || '',
      status: 'active',
      bio: bio || '',
      password: hashedPassword,
    }

    const insertResult = await db.insert(teachers).values(newTeacher)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert teacher into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newTeacher } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
