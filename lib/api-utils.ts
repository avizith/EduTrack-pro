import { NextResponse } from 'next/server'

export function badRequest(message: string) {
  return NextResponse.json({ error: 'Bad Request', message }, { status: 400 })
}

export function notFound(message: string) {
  return NextResponse.json({ error: 'Not Found', message }, { status: 404 })
}

export function internalServerError(error: unknown) {
  console.error(error)
  return NextResponse.json(
    {
      error: 'Internal Server Error',
      message:
        typeof error === 'string'
          ? error
          : error instanceof Error
          ? error.message
          : 'An unexpected error occurred',
    },
    { status: 500 }
  )
}

export function parseNumericId(id: string | undefined) {
  if (!id) {
    return null
  }

  const numericId = Number.parseInt(id, 10)
  return Number.isNaN(numericId) ? null : numericId
}
