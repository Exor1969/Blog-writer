'use client'

import { useState, useEffect } from 'react'
import Modal from './Modal'

interface YouTubeModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (url: string) => void
  position?: { x: number; y: number }
}

export default function YouTubeModal({
  isOpen,
  onClose,
  onSave,
  position,
}: YouTubeModalProps) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setUrl('')
      setError('')
    }
  }, [isOpen])

  const isValidYouTubeUrl = (url: string) => {
    const youtubeRegex =
      /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    return youtubeRegex.test(url)
  }

  const handleSave = () => {
    const trimmedUrl = url.trim()

    if (!trimmedUrl) {
      setError('Please enter a YouTube URL')
      return
    }

    if (!isValidYouTubeUrl(trimmedUrl)) {
      setError('Please enter a valid YouTube URL')
      return
    }

    onSave(trimmedUrl)
    onClose()
    setUrl('')
    setError('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Embed YouTube Video" position={position}>
      <div className="space-y-4">
        {/* URL Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            YouTube URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value)
              setError('')
            }}
            onKeyPress={handleKeyPress}
            placeholder="https://www.youtube.com/watch?v=..."
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
            autoFocus
          />
          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>

        {/* Supported formats */}
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs font-medium text-gray-700 mb-1">Supported formats:</p>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• youtube.com/watch?v=VIDEO_ID</li>
            <li>• youtu.be/VIDEO_ID</li>
            <li>• youtube.com/shorts/VIDEO_ID</li>
            <li>• youtube.com/embed/VIDEO_ID</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Embed Video
          </button>
        </div>

        {/* Hint */}
        <p className="text-xs text-gray-400 text-center">
          Press Enter to embed
        </p>
      </div>
    </Modal>
  )
}