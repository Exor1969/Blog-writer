import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const POSTS_FILE = path.join(DATA_DIR, 'posts.json')

async function readPosts() {
  try {
    const data = await fs.readFile(POSTS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function writePosts(posts: any[]) {
  await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2))
}

// GET single post
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    // Handle both sync and async params for Next.js compatibility
    const params = 'then' in context.params ? await context.params : context.params
    
    const posts = await readPosts()
    const post = posts.find((p: any) => p.id === params.id)

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    return NextResponse.json(post)
  } catch (error) {
    console.error('Error fetching post:', error)
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    )
  }
}

// PUT update post
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    // Handle both sync and async params for Next.js compatibility
    const params = 'then' in context.params ? await context.params : context.params
    
    const body = await request.json()
    const { title, content, contentJson } = body

    const posts = await readPosts()
    const postIndex = posts.findIndex((p: any) => p.id === params.id)

    if (postIndex === -1) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    posts[postIndex] = {
      ...posts[postIndex],
      title,
      content,
      contentJson,
      updatedAt: new Date().toISOString(),
    }

    await writePosts(posts)

    return NextResponse.json(posts[postIndex])
  } catch (error) {
    console.error('Error updating post:', error)
    return NextResponse.json(
      { error: 'Failed to update post' },
      { status: 500 }
    )
  }
}

// DELETE post
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    // Handle both sync and async params for Next.js compatibility
    const params = 'then' in context.params ? await context.params : context.params
    
    const posts = await readPosts()
    const filteredPosts = posts.filter((p: any) => p.id !== params.id)

    if (posts.length === filteredPosts.length) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    await writePosts(filteredPosts)

    return NextResponse.json({ message: 'Post deleted successfully' })
  } catch (error) {
    console.error('Error deleting post:', error)
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    )
  }
}