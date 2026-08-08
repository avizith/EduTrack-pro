import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { grades } from '@/lib/db/schema'
import { badRequest, internalServerError } from '@/lib/api-utils'

export async function GET() {
  try {
    const allGrades = await db.select().from(grades)
    const normalized = allGrades.map(g => ({
      ...g,
      marks: g.marks != null ? Number(String(g.marks)) : null,
      gradePoints: g.gradePoints != null ? Number(String(g.gradePoints)) : null,
      gpa: g.gpa != null ? Number(String(g.gpa)) : null,
    }))
    return NextResponse.json({ data: normalized }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body.studentId || !body.courseId || !body.grade) {
      return badRequest('studentId, courseId, and grade are required')
    }

    const newGrade = {
      userId: body.userId || 'admin',
      studentId: Number(body.studentId),
      courseId: Number(body.courseId),
      semester: body.semester || 'Fall 2026',
      academicYear: body.academicYear || '2026-2027',
      marks: body.marks != null ? String(body.marks) : '0',
      grade: body.grade,
      gradePoints: body.gradePoints != null ? String(body.gradePoints) : '0',
      gpa: body.gpa != null ? String(body.gpa) : '0',
    }

    const insertResult = await db.insert(grades).values(newGrade)
    const insertId = (insertResult as any).insertId ?? (insertResult as any)[0]?.insertId

    if (!insertId) {
      throw new Error('Failed to insert grade into database')
    }

    return NextResponse.json({ data: { id: Number(insertId), ...newGrade } }, { status: 201 })
  } catch (error) {
    return internalServerError(error)
  }
}
