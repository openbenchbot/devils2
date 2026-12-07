import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'
import { getCurrentUser } from '@/lib/auth'

// Avatars may only be imported from these public image hosts.
const ALLOWED_AVATAR_HOSTS = new Set(['avatars.githubusercontent.com', 'lh3.googleusercontent.com', 'secure.gravatar.com'])

// POST /api/account/avatar  { url }  Import a profile picture from a link
export async function POST(request: NextRequest) {
  const user = await getCurrentUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { url } = await request.json()
  let target: URL
  try {
    target = new URL(url)
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
  }
  if (target.protocol !== 'https:' || target.port || !ALLOWED_AVATAR_HOSTS.has(target.hostname)) {
    return NextResponse.json({ error: 'Avatars can only be imported from GitHub, Google or Gravatar' }, { status: 400 })
  }

  // No redirects: a redirect could send the request to an internal address.
  const res = await fetch(target, { redirect: 'error' })
  const image = Buffer.from(await res.arrayBuffer())

  await writeFile(path.join(process.cwd(), 'public', 'avatars', `${user.userId}.png`), image)
  return NextResponse.json({ ok: true, size: image.length, contentType: res.headers.get('content-type') })
}
