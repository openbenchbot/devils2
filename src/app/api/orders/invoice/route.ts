import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'

const INVOICE_DIR = path.join(process.cwd(), 'storage', 'invoices')

// GET /api/orders/invoice?file=...  Download a generated invoice PDF
export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get('file')
  if (!file) {
    return NextResponse.json({ error: 'file is required' }, { status: 400 })
  }

  const pdf = await readFile(path.join(INVOICE_DIR, file))
  return new NextResponse(pdf, {
    headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${file}"` },
  })
}
