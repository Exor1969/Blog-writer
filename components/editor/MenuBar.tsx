'use client'

import { Editor } from '@tiptap/react'
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  ImagePlus,
  Link,
  Minus,
  Underline,
  Video,
} from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import LinkModal from '../ui/LinkModal'
import YouTubeModal from '../ui/Youtubemodal'

interface MenuBarProps {
  editor: Editor | null
}

const MenuBar = ({ editor }: MenuBarProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [linkModalOpen, setLinkModalOpen] = useState(false)
  const [youtubeModalOpen, setYoutubeModalOpen] = useState(false)
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
  const [selectedText, setSelectedText] = useState('')
  const [existingUrl, setExistingUrl] = useState('')

  const addImage = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (!file || !editor) return

      const reader = new FileReader()
      reader.onload = (e) => {
        const src = e.target?.result as string
        editor.chain().focus().setImage({ src }).run()
      }
      reader.readAsDataURL(file)

      // Reset input
      event.target.value = ''
    },
    [editor]
  )

  const setLink = useCallback(() => {
    if (!editor) return

    // Get cursor position for modal
    const selection = window.getSelection()
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0)
      const rect = range.getBoundingClientRect()
      setModalPosition({ x: rect.left, y: rect.bottom + 10 })
    }

    // Get selected text if any
    const { from, to } = editor.state.selection
    const text = editor.state.doc.textBetween(from, to, '')
    setSelectedText(text)

    // Get existing URL if cursor is on a link
    const previousUrl = editor.getAttributes('link').href || ''
    setExistingUrl(previousUrl)

    setLinkModalOpen(true)
  }, [editor])

  const handleLinkSave = useCallback(
    (text: string, url: string) => {
      if (!editor) return

      if (url === '') {
        editor.chain().focus().extendMarkRange('link').unsetLink().run()
        return
      }

      // If we have selected text, just add the link
      if (selectedText) {
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
      } else {
        // Insert new text with link
        editor
          .chain()
          .focus()
          .insertContent({
            type: 'text',
            text: text,
            marks: [{ type: 'link', attrs: { href: url } }],
          })
          .run()
      }
    },
    [editor, selectedText]
  )

  const addYouTubeVideo = useCallback(() => {
    if (!editor) return

    // Get cursor position for modal
    const selection = window.getSelection()
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0)
      const rect = range.getBoundingClientRect()
      setModalPosition({ x: rect.left, y: rect.bottom + 10 })
    }

    setYoutubeModalOpen(true)
  }, [editor])

  const handleYouTubeSave = useCallback(
    (url: string) => {
      if (!editor) return
      editor.chain().focus().setYoutubeVideo({ src: url }).run()
    },
    [editor]
  )

  if (!editor) {
    return null
  }

  const buttonClass = (isActive: boolean) =>
    `p-2 rounded hover:bg-gray-200 transition-colors ${
      isActive ? 'bg-gray-300 text-blue-600' : 'text-gray-700'
    }`

  return (
    <div className="border-b border-gray-300 bg-white sticky top-0 z-10">
      <div className="flex flex-wrap gap-1 p-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
          className={buttonClass(editor.isActive('bold'))}
          title="Bold (Ctrl+B)"
        >
          <Bold size={20} />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          className={buttonClass(editor.isActive('italic'))}
          title="Italic (Ctrl+I)"
        >
          <Italic size={20} />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editor.can().chain().focus().toggleUnderline().run()}
          className={buttonClass(editor.isActive('underline'))}
          title="Underline (Ctrl+U)"
        >
          <Underline size={20} />
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={buttonClass(editor.isActive('heading', { level: 1 }))}
          title="Heading 1"
        >
          <Heading1 size={20} />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={buttonClass(editor.isActive('heading', { level: 2 }))}
          title="Heading 2"
        >
          <Heading2 size={20} />
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={buttonClass(editor.isActive('bulletList'))}
          title="Bullet List"
        >
          <List size={20} />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={buttonClass(editor.isActive('orderedList'))}
          title="Numbered List"
        >
          <ListOrdered size={20} />
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        <button
          onClick={setLink}
          className={buttonClass(editor.isActive('link'))}
          title="Add Link"
        >
          <Link size={20} />
        </button>

        <button onClick={addImage} className={buttonClass(false)} title="Add Image">
          <ImagePlus size={20} />
        </button>

        <button
          onClick={addYouTubeVideo}
          className={buttonClass(false)}
          title="Embed YouTube Video"
        >
          <Video size={20} />
        </button>

        <div className="w-px bg-gray-300 mx-1" />

        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={buttonClass(false)}
          title="Horizontal Line"
        >
          <Minus size={20} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Modals */}
      <LinkModal
        isOpen={linkModalOpen}
        onClose={() => setLinkModalOpen(false)}
        onSave={handleLinkSave}
        initialText={selectedText}
        initialUrl={existingUrl}
        position={modalPosition}
      />

      <YouTubeModal
        isOpen={youtubeModalOpen}
        onClose={() => setYoutubeModalOpen(false)}
        onSave={handleYouTubeSave}
        position={modalPosition}
      />
    </div>
  )
}

export default MenuBar