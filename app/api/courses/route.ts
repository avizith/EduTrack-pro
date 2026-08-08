import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { courses } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'

export async function GET() {
  try {
    const courseList = await db.select().from(courses)
    const normalized = courseList.map(c => ({
      ...c,
      credits: c.credits != null ? Number(c.credits) : null,
      capacity: c.capacity != null ? Number(c.capacity) : null,
      enrolled: c.enrolled != null ? Number(c.enrolled) : null,
    }))
    return NextResponse.json({ data: normalized }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { courseCode, courseName, department, credits, description, instructor, semester, capacity, enrolled } = body

    if (!courseCode || typeof courseCode !== 'string' || courseCode.trim() === '') {
      return badRequest('Field "courseCode" is required and must be a non-empty string')
    }

    if (!courseName || typeof courseName !== 'string' || courseName.trim() === '') {
      return badRequest('Field "courseName" is required and must be a non-empty string')
    }

    const newCourse = {
      userId: 'admin',
      courseCode: courseCode.trim(),
      courseName: courseName.trim(),
      department: department || 'General',
      credits: Number(credits ?? 3),
      description: description || '',
      instructor: instructor || '',
      semester: semester || 'Fall 2026',
      capacity: Number(capacity ?? 50),
      enrolled: Number(enrolled ?? 0),
    }

    const insertResult = await db.insert(courses).values(newCourse)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert course into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newCourse } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
