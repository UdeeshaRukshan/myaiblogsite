import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Tag, User, Calendar } from 'lucide-react'
import AdSlot from '@/components/ui/AdSlot'

export const metadata: Metadata = {
  title: 'AI Blog - Latest Tutorials, Tips & Tools',
  description: 'Discover the latest AI tutorials, prompt engineering tips, tool reviews, and industry insights. Master ChatGPT, Claude, and other AI tools.',
}

const blogPosts = [
  {
    slug: "master-chatgpt-50-power-prompts",
    title: "Master ChatGPT: 50 Power Prompts for Business Success",
    description: "Unlock the full potential of ChatGPT with these carefully crafted prompts that will revolutionize your business workflow and productivity.",
    category: "ChatGPT Mastery",
    date: "2024-10-01",
    readTime: "8 min read",
    author: "AI Expert",
    tags: ["ChatGPT", "Business", "Productivity", "Prompts"],
    featured: true
  },
  {
    slug: "claude-vs-gpt4-comparison-guide",
    title: "Claude vs GPT-4: The Ultimate AI Comparison Guide 2024",
    description: "Comprehensive comparison of Claude and GPT-4, helping you choose the right AI assistant for your specific needs and use cases.",
    category: "AI Tool Reviews",
    date: "2024-09-28",
    readTime: "12 min read",
    author: "AI Expert",
    tags: ["Claude", "GPT-4", "Comparison", "AI Tools"],
    featured: true
  },
  {
    slug: "make-money-ai-generated-content",
    title: "Make $1000/Month with AI-Generated Content",
    description: "Learn proven strategies to monetize AI-generated content while maintaining quality, authenticity, and ethical standards.",
    category: "Monetization Guides",
    date: "2024-09-25",
    readTime: "10 min read",
    author: "AI Expert",
    tags: ["Monetization", "Content Creation", "AI Business"],
    featured: true
  },
  {
    slug: "build-python-ai-assistant",
    title: "Build a Python AI Assistant in 30 Minutes",
    description: "Step-by-step tutorial to create your own AI assistant using Python and OpenAI API. Perfect for beginners and developers.",
    category: "Automation Tutorials",
    date: "2024-09-22",
    readTime: "15 min read",
    author: "AI Expert",
    tags: ["Python", "OpenAI", "Tutorial", "Development"]
  },
  {
    slug: "midjourney-prompts-business-art",
    title: "Midjourney Prompts: Create Stunning AI Art for Your Business",
    description: "Master Midjourney with these powerful prompts for creating professional business graphics, logos, and marketing materials.",
    category: "AI Tool Reviews",
    date: "2024-09-20",
    readTime: "7 min read",
    author: "AI Expert",
    tags: ["Midjourney", "AI Art", "Business Graphics", "Design"]
  },
  {
    slug: "ai-content-detection-tools-guide",
    title: "Complete Guide to AI Content Detection Tools",
    description: "Everything you need to know about AI content detection tools, their accuracy, limitations, and how to use them effectively.",
    category: "AI Tool Reviews",
    date: "2024-09-18",
    readTime: "9 min read",
    author: "AI Expert",
    tags: ["AI Detection", "Content Quality", "Tools", "Analysis"]
  }
]

const categories = [
  "All Posts",
  "ChatGPT Mastery",
  "AI Tool Reviews", 
  "Automation Tutorials",
  "Monetization Guides",
  "Prompt Engineering",
  "AI News & Updates"
]

export default function BlogPage() {
  const featuredPosts = blogPosts.filter(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Blog & Tutorials
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Master AI tools with our comprehensive tutorials, reviews, and practical guides. 
            Stay ahead of the AI revolution with expert insights and proven strategies.
          </p>
        </div>

        {/* AdSense - Top Leaderboard */}
        <div className="mb-12">
          <AdSlot slot="blog-top" format="leaderboard" />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === "All Posts"
                  ? "bg-primary-600 text-white"
                  : "bg-dark-card text-gray-300 hover:bg-dark-border hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Posts */}
            {featuredPosts.length > 0 && (
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="text-yellow-400">⭐</span>
                  Featured Posts
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredPosts.map((post) => (
                    <article key={post.slug} className="bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20">
                      <div className="aspect-video bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-semibold">{post.category}</span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                          <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                            {post.category}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-400 mb-4 line-clamp-2">
                          {post.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <User className="h-3 w-3" />
                            <span>{post.author}</span>
                            <span>•</span>
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(post.date).toLocaleDateString()}</span>
                          </div>
                          <Link 
                            href={`/blog/${post.slug}`}
                            className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1"
                          >
                            Read More <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Regular Posts */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">All Posts</h2>
              <div className="space-y-6">
                {regularPosts.map((post) => (
                  <article key={post.slug} className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-48 flex-shrink-0">
                        <div className="aspect-video bg-gradient-to-br from-primary-600 to-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-semibold text-sm text-center">{post.category}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                          <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                            {post.category}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                          <span>•</span>
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">
                          {post.title}
                        </h3>
                        <p className="text-gray-400 mb-4">
                          {post.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="flex items-center gap-1 text-xs text-gray-400">
                                <Tag className="h-3 w-3" />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link 
                            href={`/blog/${post.slug}`}
                            className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1"
                          >
                            Read More <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-white hover:border-primary-500 transition-colors">
                  Previous
                </button>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">
                  1
                </button>
                <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-white hover:border-primary-500 transition-colors">
                  2
                </button>
                <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-white hover:border-primary-500 transition-colors">
                  3
                </button>
                <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-lg text-gray-400 hover:text-white hover:border-primary-500 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* AdSense - Sidebar */}
              <AdSlot slot="blog-sidebar" format="rectangle" />

              {/* Popular Posts */}
              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Popular Posts</h3>
                <div className="space-y-4">
                  {featuredPosts.slice(0, 3).map((post, index) => (
                    <div key={post.slug} className="flex gap-3">
                      <span className="text-primary-400 font-bold text-lg">{index + 1}</span>
                      <div>
                        <Link 
                          href={`/blog/${post.slug}`}
                          className="text-white hover:text-primary-400 font-medium text-sm leading-tight block mb-1"
                        >
                          {post.title}
                        </Link>
                        <span className="text-xs text-gray-400">{post.readTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Categories</h3>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category}
                      className="block w-full text-left text-gray-400 hover:text-primary-400 transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-3">Stay Updated</h3>
                <p className="text-primary-100 text-sm mb-4">
                  Get the latest AI insights delivered to your inbox
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                  <button className="w-full bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}