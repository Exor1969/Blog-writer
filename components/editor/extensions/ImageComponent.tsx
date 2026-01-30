import { NodeViewWrapper } from '@tiptap/react'
import { X } from 'lucide-react'
import { useState } from 'react'

const ImageComponent = ({ node, deleteNode, selected }: any) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <NodeViewWrapper className="react-component">
      <div
        className={`relative inline-block group ${selected ? 'ring-2 ring-blue-500 rounded' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={node.attrs.src}
          alt={node.attrs.alt || ''}
          title={node.attrs.title || ''}
          className="max-w-full h-auto rounded-lg"
          style={{
            width: node.attrs.width || 'auto',
            height: node.attrs.height || 'auto',
          }}
        />
        {(isHovered || selected) && (
          <button
            onClick={deleteNode}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg transition-all duration-200 transform hover:scale-110"
            title="Delete image"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </NodeViewWrapper>
  )
}

export default ImageComponent