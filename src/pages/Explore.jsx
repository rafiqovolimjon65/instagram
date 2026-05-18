import { useState } from 'react'
import { Heart, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatCount } from '../utils/timeAgo'
import PostModal from '../components/modals/PostModal'

export default function Explore() {
  const { state } = useApp()
  const [selectedPost, setSelectedPost] = useState(null)

  // Mix explore images with posts
  const items = state.exploreImages

  return (
    <div className="max-w-[935px] mx-auto pt-4 pb-20 lg:pb-4 px-4 lg:px-8">
      {/* Grid */}
      <div className="grid grid-cols-3 gap-[2px]">
        {items.map((item, i) => {
          const isLarge = item.large
          return (
            <div
              key={item.id}
              className={`relative cursor-pointer group overflow-hidden ${
                isLarge ? 'col-span-1 row-span-2' : ''
              }`}
              style={{ aspectRatio: isLarge ? '1/2' : '1/1' }}
              onClick={() => setSelectedPost(item)}
            >
              <img
                src={item.image}
                alt="explore"
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <span className="text-white font-bold flex items-center gap-1">
                  <Heart size={18} className="fill-white" />
                  {formatCount(item.likes)}
                </span>
                <span className="text-white font-bold flex items-center gap-1">
                  <MessageCircle size={18} className="fill-white" />
                  {item.comments}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {selectedPost && (
        <PostModal item={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </div>
  )
}
