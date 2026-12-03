import { getDb } from '@/lib/mongodb'

// Server-side reads of CMS content, so pages arrive with the saved text
// already in the HTML instead of loading it in the browser afterwards.
// Every function returns null on any error and the page falls back to
// loading in the browser as before.

function plain(doc) {
  if (!doc) return null
  const { _id, ...rest } = doc
  return JSON.parse(JSON.stringify(rest))
}

export async function getPageContent(slug) {
  try {
    const db = await getDb()
    return plain(await db.collection('pages').findOne({ slug }))
  } catch {
    return null
  }
}

// Same visibility rules as the public /api/articles endpoint.
export async function getPublicArticles(limit = 50) {
  try {
    const now = new Date().toISOString()
    const db = await getDb()
    const items = await db.collection('posts')
      .find(
        { $or: [
          { status: 'published' },
          { status: 'scheduled', scheduledAt: { $lte: now } },
          { status: { $exists: false }, published: true },
        ] },
        { projection: { content: 0, blocks: 0 } },
      )
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .toArray()
    return items.map(plain)
  } catch {
    return null
  }
}
