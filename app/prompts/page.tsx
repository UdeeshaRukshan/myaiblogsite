import { Metadata } from 'next'
import { Search, Star, Filter, Tag } from 'lucide-react'
import CopyButton from '@/components/ui/CopyButton'
import AdSlot from '@/components/ui/AdSlot'

export const metadata: Metadata = {
  title: 'AI Prompts Library - 500+ Professional Prompts',
  description: 'Discover our comprehensive collection of AI prompts for ChatGPT, Claude, and other AI tools. Boost your productivity with proven prompts.',
}

const promptCategories = [
  'All Categories',
  'Business & Marketing',
  'Creative Writing',
  'Code Generation',
  'Data Analysis',
  'Content Creation',
  'Learning & Education',
  'Productivity',
  'Research & Analysis'
]

const prompts = [
  {
    id: 1,
    title: 'Business Strategy Consultant',
    description: 'Get expert business strategy advice for any industry or situation',
    category: 'Business & Marketing',
    prompt: `Act as a senior business consultant with 20+ years of experience. Analyze [BUSINESS/SITUATION] and provide:

1. Strategic assessment of current position
2. Market opportunity analysis
3. Three specific actionable recommendations
4. Implementation timeline with milestones
5. Key performance indicators to track success
6. Potential risks and mitigation strategies

Focus on practical, implementable solutions that can show results within 90 days. Use data-driven insights and industry best practices.`,
    tags: ['Strategy', 'Business', 'Consulting'],
    rating: 4.9,
    useCount: 1247
  },
  {
    id: 2,
    title: 'Content Marketing Master',
    description: 'Create comprehensive content strategies and high-quality content',
    category: 'Content Creation',
    prompt: `You are a content marketing expert. Create a comprehensive content strategy for [NICHE/INDUSTRY] that includes:

1. Target audience analysis and personas
2. 20 high-value blog post topics with SEO keywords
3. Content calendar for 30 days across all platforms
4. 5 lead magnet ideas with compelling titles
5. Email nurture sequence (7-part series)
6. Social media content themes and posting schedule
7. Content repurposing strategy
8. Performance metrics and KPIs to track

Ensure all content provides genuine value while building authority and trust in the space.`,
    tags: ['Marketing', 'Content', 'SEO'],
    rating: 4.8,
    useCount: 892
  },
  {
    id: 3,
    title: 'Code Review Specialist',
    description: 'Get thorough code reviews and optimization suggestions',
    category: 'Code Generation',
    prompt: `Act as a senior software engineer conducting a code review. Analyze the following code and provide:

1. Code quality assessment (1-10 scale with explanation)
2. Security vulnerabilities and fixes
3. Performance optimization opportunities
4. Best practices violations and corrections
5. Refactoring suggestions for better maintainability
6. Documentation improvements needed
7. Test coverage recommendations
8. Alternative approaches or design patterns

Code to review:
[PASTE YOUR CODE HERE]

Provide specific, actionable feedback with code examples where applicable.`,
    tags: ['Programming', 'Code Review', 'Best Practices'],
    rating: 4.7,
    useCount: 634
  },
  {
    id: 4,
    title: 'Creative Story Generator',
    description: 'Generate engaging stories, characters, and plot developments',
    category: 'Creative Writing',
    prompt: `You are a master storyteller and creative writing coach. Create an engaging story based on these elements:

Genre: [SPECIFY GENRE]
Setting: [TIME/PLACE]
Main character: [CHARACTER DESCRIPTION]
Conflict/Challenge: [CENTRAL CONFLICT]

Provide:
1. A compelling opening paragraph that hooks readers
2. Character development and backstory
3. Plot outline with 5 major story beats
4. Dialogue samples showing character voice
5. Descriptive scene setting (visual, sensory details)
6. Conflict resolution approach
7. Potential plot twists or surprises
8. Ending that satisfies the story arc

Write in [TONE: dramatic/humorous/mysterious/etc.] tone and aim for [TARGET AUDIENCE].`,
    tags: ['Writing', 'Storytelling', 'Fiction'],
    rating: 4.6,
    useCount: 756
  },
  {
    id: 5,
    title: 'Data Analysis Expert',
    description: 'Analyze data patterns and generate actionable insights',
    category: 'Data Analysis',
    prompt: `Act as a data analyst with expertise in statistical analysis and business intelligence. Analyze the following dataset/information and provide:

Data: [DESCRIBE YOUR DATA OR PASTE DATASET]

Analysis needed:
1. Data quality assessment and cleaning recommendations
2. Key patterns, trends, and anomalies identified
3. Statistical significance of findings
4. Correlation analysis between key variables
5. Predictive insights and forecasting
6. Business implications and recommendations
7. Visualization suggestions for key insights
8. Next steps for deeper analysis

Present findings in executive summary format with supporting details. Include confidence levels where appropriate.`,
    tags: ['Analytics', 'Statistics', 'Business Intelligence'],
    rating: 4.8,
    useCount: 423
  },
  {
    id: 6,
    title: 'Email Marketing Sequence',
    description: 'Create high-converting email sequences for any purpose',
    category: 'Business & Marketing',
    prompt: `Create a high-converting email sequence for [PRODUCT/SERVICE/GOAL]. 

Target audience: [DESCRIBE AUDIENCE]
Goal: [CONVERSION GOAL]
Sequence length: [NUMBER] emails over [TIMEFRAME]

For each email, provide:
1. Compelling subject line (with 2-3 alternatives)  
2. Email content with clear value proposition
3. Storytelling elements that build connection
4. Social proof or credibility markers
5. Clear call-to-action with urgency/scarcity
6. PS line that reinforces main message

Overall sequence should:
- Build trust and rapport progressively
- Address common objections
- Provide genuine value before asking
- Create anticipation for next email
- Maintain consistent brand voice: [DESCRIBE VOICE]

Include recommended send timing and segmentation suggestions.`,
    tags: ['Email Marketing', 'Sales', 'Automation'],
    rating: 4.9,
    useCount: 1089
  }
]

export default function PromptsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Prompts Library
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover 500+ professional-grade prompts for ChatGPT, Claude, and other AI tools. 
            Save time and get better results with our battle-tested prompt collection.
          </p>
        </div>

        {/* AdSense - Top */}
        <div className="mb-12">
          <AdSlot slot="prompts-top" format="leaderboard" />
        </div>

        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search prompts..."
                className="w-full bg-dark-card border border-dark-border rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            {/* Filter Button */}
            <button className="flex items-center gap-2 bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white hover:border-primary-500 transition-colors">
              <Filter className="h-5 w-5" />
              Filters
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {promptCategories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === 'All Categories'
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-card text-gray-300 hover:bg-dark-border hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Prompts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {prompts.map((prompt) => (
                <div key={prompt.id} className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">{prompt.title}</h3>
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="text-sm font-medium">{prompt.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 mb-3">{prompt.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                          {prompt.category}
                        </span>
                        <span>{prompt.useCount.toLocaleString()} uses</span>
                      </div>
                    </div>
                  </div>

                  {/* Prompt Content */}
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4 mb-4">
                    <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                      {prompt.prompt}
                    </pre>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {prompt.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-xs text-gray-400">
                          <Tag className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <CopyButton text={prompt.prompt} />
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Load More Prompts
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* AdSense - Sidebar */}
              <AdSlot slot="prompts-sidebar" format="rectangle" />

              {/* Popular Prompts */}
              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">🔥 Most Popular</h3>
                <div className="space-y-4">
                  {prompts.slice(0, 5).map((prompt, index) => (
                    <div key={prompt.id} className="flex gap-3">
                      <span className="text-primary-400 font-bold text-lg">{index + 1}</span>
                      <div>
                        <h4 className="text-white font-medium text-sm leading-tight mb-1">
                          {prompt.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <span>{prompt.useCount.toLocaleString()} uses</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-current text-yellow-400" />
                            <span>{prompt.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}