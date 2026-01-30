'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Editor from '@/components/editor/Editor'
import { Save, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [contentJson, setContentJson] = useState<any>(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [previewMode, setPreviewMode] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchPost(params.id as string)
    }
  }, [params.id])

  const fetchPost = async (id: string) => {
    try {
      const response = await fetch(`/api/posts/${id}`)
      if (!response.ok) {
        throw new Error('Post not found')
      }
      const data = await response.json()
      setTitle(data.title)
      setContent(data.content)
      setContentJson(data.contentJson)
    } catch (error) {
      console.error('Failed to fetch post:', error)
      alert('Post not found')
      router.push('/posts')
    } finally {
      setLoading(false)
    }
  }

  const handleEditorChange = (html: string, json: any) => {
    setContent(html)
    setContentJson(json)
  }

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please enter a title')
      return
    }

    if (!content.trim() || content === '<p></p>') {
      alert('Please write some content')
      return
    }

    setSaving(true)

    try {
      const response = await fetch(`/api/posts/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          content,
          contentJson,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to update post')
      }

      alert('Post updated successfully!')
      router.push('/')
    } catch (error) {
      alert('Failed to update post. Please try again.')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-gray-600 text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href={`/posts/${params.id}`}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Post
          </Link>
          <div className="flex gap-3">
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Eye size={20} />
              {previewMode ? 'Edit' : 'Preview'}
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={20} />
              {saving ? 'Saving...' : 'Update Post'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full text-4xl font-bold border-none outline-none focus:ring-0 placeholder-gray-300"
            disabled={previewMode}
          />
        </div>

        {previewMode ? (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold mb-6">{title}</h1>
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        ) : (
          <Editor
            content={content}
            onChange={handleEditorChange}
            placeholder="Write here. You can also include @mentions."
          />
        )}
      </div>
    </div>
  )
}