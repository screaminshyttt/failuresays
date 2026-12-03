import BlogPage from '@/components/blog-page'
import { getPageContent, getPublicArticles } from '@/lib/page-content'

// Render on every request so saved CMS text and articles are in the HTML straight away.
export const dynamic = 'force-dynamic'

export default async function Blog() {
  const [initialPage, initialArticles] = await Promise.all([
    getPageContent('blog'),
    getPublicArticles(),
  ])
  return <BlogPage initialPage={initialPage} initialArticles={initialArticles} />
}
