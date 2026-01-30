'use client'

import Link from 'next/link'
import { PenTool, FileText, Zap, Image, Type, List } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            Blog Editor
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A powerful rich text editor for writing beautiful blogs
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/new"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold shadow-lg"
            >
              Start Writing
            </Link>
            <Link
              href="/posts"
              className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors text-lg font-semibold shadow-lg"
            >
              View Posts
            </Link>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Type className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Rich Formatting</h3>
            <p className="text-gray-600">
              Bold, italic, underline, headings, and more formatting options at your fingertips
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Image className="text-purple-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Image Support</h3>
            <p className="text-gray-600">
              Add images directly to your content with easy upload and delete functionality
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <List className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lists & Structure</h3>
            <p className="text-gray-600">
              Create bullet lists, numbered lists, and organize your content beautifully
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Real-time Editing</h4>
                <p className="text-gray-600">See your formatting changes instantly as you type</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Image Management</h4>
                <p className="text-gray-600">Upload images and delete them with a single click</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Clean Interface</h4>
                <p className="text-gray-600">Distraction-free writing environment</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-orange-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Auto-save</h4>
                <p className="text-gray-600">Your work is saved automatically as JSON</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-red-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Link Support</h4>
                <p className="text-gray-600">Add hyperlinks to your content easily</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></div>
              <div>
                <h4 className="font-semibold mb-1">Preview Mode</h4>
                <p className="text-gray-600">See how your post will look before publishing</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center mt-16 text-gray-600">
          <p>Built with Next.js, TypeScript, and TipTap</p>
        </footer>
      </div>
    </div>
  )
}