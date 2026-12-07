import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'
import { prisma } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

const INVOICE_DIR = path.join(process.cwd(), 'storage', 'invoices')

// GET /api/orders/invoice?orderId=...  Download the signed-in customer's invoice PDF
export async function GET(request: NextRequest) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const orderId = Number(request.nextUrl.searchParams.get('orderId'))
  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    return NextResponse.json({ error: 'orderId is required' }, { status: 400 })
  }

  const order = await prisma.order.findFirst({ where: { id: orderId, userId: user.userId } })
  if (!order) {
    return NextResponse.json({ error: 'Invoice not found' }, { status: 404 })
  }

  // The file name comes from the server, never from the request.
  const filePath = path.join(INVOICE_DIR, `invoice-${order.id}.pdf`)
  try {
    const pdf = await readFile(filePath)
    return new NextResponse(pdf, {
      headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="invoice-${order.id}.pdf"` },
    })
  } catch {
    return NextResponse.json({ error: 'Invoice not available' }, { status: 404 })
  }
}
