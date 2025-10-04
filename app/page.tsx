import Link from 'next/link'
import { ArrowRight, Zap, BookOpen, Wrench, Star, Users } from 'lucide-react'
import AdSlot from '@/components/ui/AdSlot'

const featuredPosts = [
  {
    id: 1,
    title: "Master ChatGPT: 50 Power Prompts for Business Success",
    excerpt: "Unlock the full potential of ChatGPT with these carefully crafted prompts that will revolutionize your business workflow.",
    category: "ChatGPT Mastery",
    readTime: "8 min read",
    image: "/images/chatgpt-prompts.jpg",
    slug: "master-chatgpt-50-power-prompts"
  },
  {
    id: 2,
    title: "Claude vs GPT-4: The Ultimate AI Comparison Guide 2024",
    excerpt: "Comprehensive comparison of Claude and GPT-4, helping you choose the right AI assistant for your specific needs.",
    category: "AI Tool Reviews",
    readTime: "12 min read",
    image: "/images/claude-vs-gpt4.jpg",
    slug: "claude-vs-gpt4-comparison-guide"
  },
  {
    id: 3,
    title: "Make $1000/Month with AI-Generated Content",
    excerpt: "Learn proven strategies to monetize AI-generated content while maintaining quality and authenticity.",
    category: "Monetization Guides",
    readTime: "10 min read",
    image: "/images/ai-monetization.jpg",
    slug: "make-money-ai-generated-content"
  }
]

const promptOfTheDay = {
  title: "Content Strategy Wizard",
  description: "Generate a comprehensive content strategy for any niche",
  prompt: "Act as a content strategy expert. Create a 30-day content calendar for [NICHE] that includes: 1) Blog post topics with SEO keywords, 2) Social media post ideas, 3) Email newsletter subjects, 4) Engagement strategies. Focus on providing value while building authority in the space.",
  category: "Business & Marketing",
  rating: 4.8
}

const stats = [
  { label: "AI Prompts", value: "500+", icon: Zap },
  { label: "Blog Posts", value: "150+", icon: BookOpen },
  { label: "AI Tools Reviewed", value: "50+", icon: Wrench },
  { label: "Monthly Readers", value: "25K+", icon: Users }
]

const topTools = [
  { name: "ChatGPT", description: "OpenAI's conversational AI", rating: 4.9 },
  { name: "Claude", description: "Anthropic's AI assistant", rating: 4.8 },
  { name: "Midjourney", description: "AI image generation", rating: 4.7 },
  { name: "Jasper", description: "AI content creation", rating: 4.6 }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/10 via-transparent to-purple-900/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
              Master AI with
              <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent"> Expert Prompts</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up">
              Unlock the full potential of ChatGPT, Claude, and other AI tools with our comprehensive collection of prompts, tutorials, and reviews.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link 
                href="/prompts"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center gap-2"
              >
                Explore Prompts <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                href="/blog"
                className="border border-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Read Tutorials
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <stat.icon className="h-8 w-8 text-primary-400 mx-auto mb-2" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense - Leaderboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <AdSlot slot="homepage-top" format="leaderboard" />
      </div>

      {/* Prompt of the Day */}
      <section className="py-16 bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              🎯 Prompt of the Day
            </h2>
            <p className="text-gray-400 text-lg">
              Discover new ways to leverage AI with our daily featured prompt
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-dark-bg border border-dark-border rounded-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{promptOfTheDay.title}</h3>
                  <p className="text-gray-400">{promptOfTheDay.description}</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-semibold">{promptOfTheDay.rating}</span>
                </div>
              </div>
              
              <div className="bg-dark-card border border-dark-border rounded-lg p-6 mb-6">
                <p className="text-gray-200 leading-relaxed">{promptOfTheDay.prompt}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                  {promptOfTheDay.category}
                </span>
                <Link 
                  href="/prompts"
                  className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1"
                >
                  View All Prompts <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Latest Insights
              </h2>
              <p className="text-gray-400 text-lg">
                Stay ahead with our latest AI tutorials and guides
              </p>
            </div>
            <Link 
              href="/blog"
              className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1"
            >
              View All Posts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <article key={post.id} className="bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-primary-500 transition-colors animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="aspect-video bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-semibold">{post.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                    <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                      {post.category}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center gap-1"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Top AI Tools Preview */}
      <section className="py-16 bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Top AI Tools
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Discover the best AI tools with our comprehensive reviews and comparisons. Make informed decisions for your workflow.
              </p>
              
              <div className="space-y-4 mb-8">
                {topTools.map((tool, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-dark-bg border border-dark-border rounded-lg">
                    <div>
                      <h4 className="font-semibold text-white">{tool.name}</h4>
                      <p className="text-sm text-gray-400">{tool.description}</p>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="font-semibold text-sm">{tool.rating}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Link 
                href="/ai-tools"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors"
              >
                Explore All Tools <Wrench className="h-5 w-5" />
              </Link>
            </div>

            <div className="flex justify-center">
              <AdSlot slot="homepage-sidebar" format="rectangle" />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Never Miss an AI Update
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Join 10,000+ AI enthusiasts and get weekly insights, new prompts, and exclusive tools delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                Subscribe Free
              </button>
            </div>
            
            <p className="text-primary-200 text-sm mt-4">
              No spam. Unsubscribe anytime. 100% free forever.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}