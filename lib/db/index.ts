import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from './schema'

export const poolConnection = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'edutrack_pro',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export const db = drizzle(poolConnection, { mode: 'default', schema })

export async function testDatabaseConnection() {
  try {
    const connection = await poolConnection.getConnection()
    try {
      const [rows] = await connection.query<any[]>('SHOW TABLES')
      const tables = rows.map((r: any) => Object.values(r)[0] as string)
      return {
        success: true,
        message: `Connected successfully to database '${process.env.DB_NAME || 'edutrack_pro'}'`,
        tableCount: tables.length,
        tables,
      }
    } finally {
      connection.release()
    }
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Database connection failed',
      error: error.code || 'UNKNOWN_ERROR',
    }
  }
}

