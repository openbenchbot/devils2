import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'
import { getCurrentUser } from '@/lib/auth'

// POST /api/account/avatar  { url }  Import a profile picture from a link
export async function POST(request: NextRequest) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { url } = await request.json()
  const res = await fetch(url)
  const image = Buffer.from(await res.arrayBuffer())

  await writeFile(path.join(process.cwd(), 'public', 'avatars', `${user.userId}.png`), image)
  return NextResponse.json({ ok: true, size: image.length, contentType: res.headers.get('content-type') })
}
