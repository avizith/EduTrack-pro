import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { teachers } from '@/lib/db/schema'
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
      return badRequest('Teacher ID must be a valid integer')
    }

    const found = await db.select().from(teachers).where(eq(teachers.id, numericId))
    if (found.length === 0) {
      return notFound(`Teacher with ID ${numericId} not found`)
    }

    return NextResponse.json({ data: found[0] }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const numericId = parseNumericId(id)

    if (numericId === null) {
      return badRequest('Teacher ID must be a valid integer')
    }

    const body = await request.json()
    const { name, email, department, phone, designation, specialization, qualification, status, bio, password } = body

    if (email && (typeof email !== 'string' || !email.includes('@'))) {
      return badRequest('Provided email address is invalid')
    }

    const updateFields: Record<string, any> = {}
    if (name) updateFields.name = name.trim()
    if (email) updateFields.email = email.trim().toLowerCase()
    if (department) updateFields.department = department
    if (phone !== undefined) updateFields.phone = phone
    if (designation) updateFields.designation = designation
    if (specialization !== undefined) updateFields.specialization = specialization
    if (qualification !== undefined) updateFields.qualification = qualification
    if (status) updateFields.status = status
    if (bio !== undefined) updateFields.bio = bio
    if (password) {
      updateFields.password = await bcrypt.hash(password, 10)
    }

    if (Object.keys(updateFields).length === 0) {
      return badRequest('At least one teacher field must be provided to update')
    }

    await db.update(teachers).set(updateFields).where(eq(teachers.id, numericId))
    const updated = await db.select().from(teachers).where(eq(teachers.id, numericId))

    if (updated.length === 0) {
      return notFound(`Teacher with ID ${numericId} not found`)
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
      return badRequest('Teacher ID must be a valid integer')
    }

    await db.delete(teachers).where(eq(teachers.id, numericId))
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return internalServerError(error)
  }
}
