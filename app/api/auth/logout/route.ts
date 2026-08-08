import { NextResponse } from 'next/server'
import { internalServerError } from '@/lib/api-utils'

export async function POST() {
  try {
    const res = NextResponse.json({ success: true })
    res.cookies.set('isLoggedIn', '', { path: '/', maxAge: 0 })
    res.cookies.set('user', '', { path: '/', maxAge: 0 })
    return res
  } catch (error) {
    return internalServerError(error)
  }
}
