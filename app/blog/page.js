import BlogPage from '@/components/blog-page'
import { getPageContent, getPublicArticles } from '@/lib/page-content'

// Served from cache and refreshed in the background every minute; saving in
// the CMS refreshes it immediately (see revalidatePath in the API route).
export const revalidate = 60

export default async function Blog() {
  const [initialPage, initialArticles] = await Promise.all([
    getPageContent('blog'),
    getPublicArticles(),
  ])
  return <BlogPage initialPage={initialPage} initialArticles={initialArticles} />
}
