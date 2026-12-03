import { NextRequest, NextResponse } from 'next/server'

const INSTAGRAM_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN
const CRON_SECRET = process.env.CRON_SECRET

/**
 * Extends the long-lived Instagram token (valid 60 days) so the feed doesn't expire.
 * Called weekly by the Vercel cron in vercel.json, which sends
 * `Authorization: Bearer $CRON_SECRET`. Anyone else is refused, and the token is
 * never returned in the response.
 */
export async function GET(request: NextRequest) {
  if (!CRON_SECRET || request.headers.get('authorization') !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  if (!INSTAGRAM_TOKEN) {
    return NextResponse.json({ message: 'Instagram access token not configured' }, { status: 500 })
  }

  try {
    const response = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${INSTAGRAM_TOKEN}`,
      { cache: 'no-store' }
    )
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to refresh Instagram token')
    }

    if (data.access_token !== INSTAGRAM_TOKEN) {
      // A new token string must be saved to INSTAGRAM_ACCESS_TOKEN in Vercel by hand.
      console.warn('Instagram returned a different token string; update INSTAGRAM_ACCESS_TOKEN in Vercel.')
    }

    return NextResponse.json({ message: 'Token refreshed', expires_in: data.expires_in })
  } catch (error) {
    console.error('Instagram Token Refresh Error:', error)
    return NextResponse.json({ message: 'Failed to refresh Instagram token' }, { status: 502 })
  }
}
