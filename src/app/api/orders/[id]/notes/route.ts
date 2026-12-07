import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

// PATCH /api/orders/[id]/notes  { notes }  Add delivery notes to an order
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { notes } = await request.json()
  // Only the customer who placed the order can change its notes.
  const { count } = await prisma.order.updateMany({
    where: { id: Number(params.id), userId: user.userId },
    data: { notes },
  })
  if (count === 0) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  const order = await prisma.order.findFirst({ where: { id: Number(params.id), userId: user.userId } })
  return NextResponse.json({ order })
}
