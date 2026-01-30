'use client'

import { useState, useEffect } from 'react'
import Modal from './Modal'

interface LinkModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (text: string, url: string) => void
  initialText?: string
  initialUrl?: string
  position?: { x: number; y: number }
}

export default function LinkModal({
  isOpen,
  onClose,
  onSave,
  initialText = '',
  initialUrl = '',
  position,
}: LinkModalProps) {
  const [text, setText] = useState(initialText)
  const [url, setUrl] = useState(initialUrl)

  useEffect(() => {
    if (isOpen) {
      setText(initialText)
      setUrl(initialUrl)
    }
  }, [isOpen, initialText, initialUrl])

  const handleSave = () => {
    if (!url.trim()) {
      alert('Please enter a URL')
      return
    }

    // Add https:// if no protocol specified
    let finalUrl = url.trim()
    if (!finalUrl.match(/^https?:\/\//i)) {
      finalUrl = 'https://' + finalUrl
    }

    onSave(text.trim() || finalUrl, finalUrl)
    onClose()
    setText('')
    setUrl('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave()
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Insert Link" position={position}>
      <div className="space-y-4">
        {/* Text Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Link Text
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter text to display (optional)"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus={!initialText}
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to use URL as text
          </p>
        </div>

        {/* URL Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL <span className="text-red-500">*</span>
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="https://example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus={!!initialText}
          />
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
            Insert Link
          </button>
        </div>

        {/* Hint */}
        <p className="text-xs text-gray-400 text-center">
          Press Ctrl/Cmd + Enter to save
        </p>
      </div>
    </Modal>
  )
}