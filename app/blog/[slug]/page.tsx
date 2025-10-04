import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { getBlogPost, getBlogPosts } from '@/lib/content'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Calendar, Clock, User, Tag, Twitter, Linkedin, Facebook } from 'lucide-react'
import AdSlot from '@/components/ui/AdSlot'
import Link from 'next/link'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    }
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: ['AI Prompt Journal'],
      tags: post.tags,
      images: [post.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  }
}

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 className="text-4xl font-bold text-white mb-6" {...props} />,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 className="text-3xl font-bold text-white mb-4 mt-8" {...props} />,
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className="text-2xl font-bold text-white mb-3 mt-6" {...props} />,
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p className="text-gray-300 mb-4 leading-relaxed" {...props} />,
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2" {...props} />,
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => <ol className="list-decimal list-inside text-gray-300 mb-4 space-y-2" {...props} />,
  li: (props: React.HTMLAttributes<HTMLLIElement>) => <li className="text-gray-300" {...props} />,
  code: (props: React.HTMLAttributes<HTMLElement>) => <code className="bg-dark-card px-2 py-1 rounded text-primary-400 text-sm" {...props} />,
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-dark-card border border-dark-border rounded-lg p-4 overflow-x-auto mb-6" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-primary-500 bg-dark-card pl-6 py-4 my-6 italic text-gray-300" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-primary-400 hover:text-primary-300 underline" {...props} />
  ),
}

export default async function BlogPost({ params }: Props) {
  const post = await getBlogPost(params.slug)
  
  if (!post) {
    notFound()
  }

  const allPosts = await getBlogPosts()
  const relatedPosts = allPosts
    .filter(p => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3)

  const shareUrl = `https://aipromptjournal.com/blog/${post.slug}`
  const shareTitle = encodeURIComponent(post.title)

  return (
    <article className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-6">
            <Link 
              href="/blog"
              className="text-primary-400 hover:text-primary-300 text-sm font-medium"
            >
              ← Back to Blog
            </Link>
          </div>
          
          <div className="mb-6">
            <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>AI Expert</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readingTime}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-xs text-gray-400 bg-dark-card px-2 py-1 rounded"
              >
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* AdSense - After Header */}
        <div className="mb-8">
          <AdSlot slot="blog-post-top" format="leaderboard" />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <MDXRemote source={post.content} components={components} />
        </div>

        {/* AdSense - Mid Content */}
        <div className="my-12">
          <AdSlot slot="blog-post-middle" format="rectangle" className="mx-auto" />
        </div>

        {/* Share Buttons */}
        <div className="border-t border-dark-border pt-8 mt-12">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 font-medium">Share this article:</span>
            <div className="flex items-center gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-dark-card hover:bg-primary-600 rounded-lg transition-colors"
              >
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-dark-card hover:bg-primary-600 rounded-lg transition-colors"
              >
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-dark-card hover:bg-primary-600 rounded-lg transition-colors"
              >
                <Facebook className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 my-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want More AI Insights?
            </h3>
            <p className="text-primary-100 mb-6">
              Join 10,000+ professionals getting weekly AI updates, prompts, and tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                Subscribe Free
              </button>
            </div>
            <p className="text-primary-200 text-sm mt-3">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h3 className="text-2xl font-bold text-white mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <article key={relatedPost.slug} className="bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-primary-500 transition-colors">
                  <div className="aspect-video bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{relatedPost.category}</span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-white mb-2 text-sm line-clamp-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                      {relatedPost.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{relatedPost.readingTime}</span>
                      <Link 
                        href={`/blog/${relatedPost.slug}`}
                        className="text-primary-400 hover:text-primary-300 text-xs font-medium"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}