'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import { CustomImage } from './extensions/CustomImage'
import { YouTube } from './extensions/Youtube'
import MenuBar from './MenuBar'
import { useEffect } from 'react'

interface EditorProps {
  content?: string
  onChange?: (content: string, json: any) => void
  editable?: boolean
  placeholder?: string
}

const Editor = ({
  content = '',
  onChange,
  editable = true,
  placeholder = 'Write here. You can also include @mentions.',
}: EditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      CustomImage,
      YouTube.configure({
        controls: true,
        nocookie: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline cursor-pointer',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    editable,
    editorProps: {
      attributes: {
        class:
          'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[500px] px-4 py-3',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML()
      const json = editor.getJSON()
      onChange?.(html, json)
    },
  })

  useEffect(() => {
    if (editor && content && content !== editor.getHTML()) {
      // Only update if content is different and not empty
      const currentContent = editor.getHTML()
      // Avoid infinite loops by checking if content is actually different
      if (content !== currentContent && content !== '<p></p>') {
        editor.commands.setContent(content, false) // false = don't emit update event
      }
    }
  }, [content, editor])

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {editable && <MenuBar editor={editor} />}
      <div className="bg-white">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default Editor