import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

// GET /api/orders/search?q=...  Search the signed-in customer's orders by shipping name
export async function GET(request: NextRequest) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const q = request.nextUrl.searchParams.get('q') ?? ''
  const pattern = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`
  const orders = await prisma.$queryRaw<{ id: number; tracking_code: string; status: string }[]>`
    SELECT id, tracking_code, status FROM orders
    WHERE user_id = ${user.userId} AND shipping_name ILIKE ${pattern}
    ORDER BY created_at DESC`

  return NextResponse.json({ orders })
}
