import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { students } from '@/lib/db/schema'
import { badRequest, internalServerError, notFound, parseNumericId } from '@/lib/api-utils'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Student ID must be a valid integer')
    }

    const found = await db.select().from(students).where(eq(students.id, numericId))
    if (found.length === 0) {
      return notFound(`Student with ID ${numericId} not found`)
    }

    const s = found[0]
    const normalized = { ...s, gpa: s.gpa != null ? Number(String(s.gpa)) : null }

    return NextResponse.json({ data: normalized }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Student ID must be a valid integer')
    }

    const body = await request.json()
    const { name, email, department, batch, phone, status, bio, gpa, password } = body

    if (email && (typeof email !== 'string' || !email.includes('@'))) {
      return badRequest('Provided email address is invalid')
    }

    const updateFields: Record<string, any> = {}
    if (name) updateFields.name = name.trim()
    if (email) updateFields.email = email.trim().toLowerCase()
    if (department) updateFields.department = department
    if (batch) updateFields.batch = batch
    if (phone !== undefined) updateFields.phone = phone
    if (status) updateFields.status = status
    if (bio !== undefined) updateFields.bio = bio
    if (gpa !== undefined) updateFields.gpa = String(gpa)
    if (password) {
      updateFields.password = await bcrypt.hash(password, 10)
    }

    if (Object.keys(updateFields).length === 0) {
      return badRequest('At least one student field must be provided to update')
    }

    await db.update(students).set(updateFields).where(eq(students.id, numericId))

    const updated = await db.select().from(students).where(eq(students.id, numericId))
    if (updated.length === 0) {
      return notFound(`Student with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: updated[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Student ID must be a valid integer')
    }

    await db.delete(students).where(eq(students.id, numericId))
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}
