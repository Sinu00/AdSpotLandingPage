import { NextResponse } from 'next/server'

const INSTAGRAM_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN
const INSTAGRAM_USER_ID = process.env.INSTAGRAM_USER_ID

const MEDIA_FIELDS = 'id,media_type,media_url,permalink,thumbnail_url,timestamp'
// Cache Instagram responses for an hour instead of calling the Graph API on every page view.
const CACHE = { next: { revalidate: 3600 } }

export async function GET() {
  if (!INSTAGRAM_TOKEN) {
    console.error('Instagram API Error: INSTAGRAM_ACCESS_TOKEN is not set')
    return NextResponse.json({ message: 'Instagram feed unavailable' }, { status: 503 })
  }

  try {
    let userId = INSTAGRAM_USER_ID
    if (!userId) {
      const userResponse = await fetch(
        `https://graph.instagram.com/me?fields=user_id,username&access_token=${INSTAGRAM_TOKEN}`,
        CACHE
      )
      const userData = await userResponse.json()
      if (!userResponse.ok) {
        throw new Error(userData.error?.message || 'Failed to get user info')
      }
      userId = userData.user_id
    }

    const response = await fetch(
      `https://graph.instagram.com/${userId}/media?fields=${MEDIA_FIELDS}&limit=8&access_token=${INSTAGRAM_TOKEN}`,
      CACHE
    )
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to fetch from Instagram API')
    }

    return NextResponse.json({ posts: data.data })
  } catch (error) {
    // Details go to the server log only; visitors just get a generic message.
    console.error('Instagram API Error:', error)
    return NextResponse.json({ message: 'Instagram feed unavailable' }, { status: 502 })
  }
}
