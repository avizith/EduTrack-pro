import { NextResponse } from 'next/server'
import { testDatabaseConnection } from '@/lib/db'

export async function GET() {
  const status = await testDatabaseConnection()
  return NextResponse.json(status, { status: status.success ? 200 : 503 })
}
