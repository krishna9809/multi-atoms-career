import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT * FROM opportunities ORDER BY created_at DESC'
    )
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch opportunities' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { title, company, location, type, tag, deadline, logo, apply_link, description } = body

    const result = await pool.query(
      `INSERT INTO opportunities 
       (title, company, location, type, tag, deadline, logo, apply_link, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [title, company, location, type, tag, deadline, logo, apply_link || '', description || '']
    )

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create opportunity' }, { status: 500 })
  }
}