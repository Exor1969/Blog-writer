import { NodeViewWrapper } from '@tiptap/react'
import { X, Play } from 'lucide-react'
import { useState } from 'react'

const YouTubeComponent = ({ node, deleteNode, selected }: any) => {
  const [isHovered, setIsHovered] = useState(false)

  const { src } = node.attrs

  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
    return match ? match[1] : null
  }

  const videoId = getVideoId(src)
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : ''

  return (
    <NodeViewWrapper className="youtube-component">
      <div
        className={`relative my-4 ${
          selected ? 'ring-2 ring-blue-500 rounded-lg' : ''
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ maxWidth: '800px', margin: '1.5rem auto' }}
      >
        {/* Show thumbnail with play button in editor */}
        <div 
          className="relative w-full rounded-lg overflow-hidden bg-gray-900"
          style={{ 
            paddingBottom: '56.25%', // 16:9 aspect ratio
            height: 0
          }}
        >
          {thumbnailUrl ? (
            <div className="absolute top-0 left-0 w-full h-full">
              <img 
                src={thumbnailUrl}
                alt="YouTube video thumbnail"
                className="w-full h-full object-cover"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                <div className="bg-red-600 rounded-full p-4 transform transition-transform hover:scale-110">
                  <Play size={40} fill="white" color="white" />
                </div>
              </div>
              {/* Video ID label */}
              <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                YouTube: {videoId}
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-white">
              <div className="text-center">
                <Play size={40} className="mx-auto mb-2" />
                <p>YouTube Video</p>
              </div>
            </div>
          )}
        </div>
        
        {(isHovered || selected) && (
          <button
            onClick={deleteNode}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
            title="Delete video"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </NodeViewWrapper>
  )
}

export default YouTubeComponent