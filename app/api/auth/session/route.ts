import { NextResponse, NextRequest } from 'next/server'
import { internalServerError } from '@/lib/api-utils'

export async function GET(request: NextRequest) {
  try {
    const userCookie = request.cookies.get('user')?.value
    if (!userCookie) return NextResponse.json({ data: null })

    try {
      const user = JSON.parse(userCookie)
      return NextResponse.json({ data: user })
    } catch (err) {
      return NextResponse.json({ data: null })
    }
  } catch (error) {
    return internalServerError(error)
  }
}
