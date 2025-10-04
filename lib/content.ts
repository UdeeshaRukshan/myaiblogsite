import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const contentDirectory = path.join(process.cwd(), 'content')

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  category: string
  image: string
  tags: string[]
  content: string
  readingTime: string
}

export interface Prompt {
  id: string
  title: string
  description: string
  category: string
  prompt: string
  tags: string[]
  rating: number
  useCount: number
}

export interface Tool {
  id: string
  name: string
  description: string
  category: string
  website: string
  pricing: string
  rating: number
  pros: string[]
  cons: string[]
  tags: string[]
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const blogDirectory = path.join(contentDirectory, 'blog')
  
  if (!fs.existsSync(blogDirectory)) {
    return []
  }

  const filenames = fs.readdirSync(blogDirectory)
  const posts = filenames
    .filter(name => name.endsWith('.md'))
    .map(name => {
      const filePath = path.join(blogDirectory, name)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      const { data, content } = matter(fileContents)
      const slug = name.replace(/\.md$/, '')
      
      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        category: data.category,
        image: data.image,
        tags: data.tags || [],
        content,
        readingTime: readingTime(content).text,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const filePath = path.join(contentDirectory, 'blog', `${slug}.md`)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      title: data.title,
      description: data.description,
      date: data.date,
      category: data.category,
      image: data.image,
      tags: data.tags || [],
      content,
      readingTime: readingTime(content).text,
    }
  } catch {
    return null
  }
}

export async function getPrompts(): Promise<Prompt[]> {
  const promptsDirectory = path.join(contentDirectory, 'prompts')
  
  if (!fs.existsSync(promptsDirectory)) {
    return []
  }

  const filenames = fs.readdirSync(promptsDirectory)
  const prompts = filenames
    .filter(name => name.endsWith('.json'))
    .map(name => {
      const filePath = path.join(promptsDirectory, name)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      return JSON.parse(fileContents)
    })

  return prompts
}

export async function getTools(): Promise<Tool[]> {
  const toolsDirectory = path.join(contentDirectory, 'tools')
  
  if (!fs.existsSync(toolsDirectory)) {
    return []
  }

  const filenames = fs.readdirSync(toolsDirectory)
  const tools = filenames
    .filter(name => name.endsWith('.json'))
    .map(name => {
      const filePath = path.join(toolsDirectory, name)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      return JSON.parse(fileContents)
    })

  return tools
}

export function getCategories(posts: BlogPost[]): string[] {
  const categories = posts.map(post => post.category)
  return [...new Set(categories)]
}

export function getPostsByCategory(posts: BlogPost[], category: string): BlogPost[] {
  return posts.filter(post => post.category === category)
}