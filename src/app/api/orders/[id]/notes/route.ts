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
  const order = await prisma.order.update({
    where: { id: Number(params.id) },
    data: { notes },
  })

  return NextResponse.json({ order })
}
