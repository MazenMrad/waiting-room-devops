import { NextResponse } from 'next/server';
import { query } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { rows } = await query(
    "SELECT id, code, status, created_at FROM tickets WHERE status = 'waiting' ORDER BY id ASC LIMIT 20"
  );
  const counts = await query(
    "SELECT count(*)::int AS count FROM tickets WHERE status = 'waiting'"
  );
  const served = await query(
    "SELECT code, served_at FROM tickets WHERE status = 'served' ORDER BY served_at DESC LIMIT 1"
  );
  return NextResponse.json({
    count: counts.rows[0].count,
    tickets: rows,
    nowServing: served.rows[0] || null,
  });
}
