import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function StoryModal({ story, onClose }) {
  const { dispatch } = useApp()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    dispatch({ type: 'MARK_STORY_SEEN', storyId: story.id })
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(onClose, 100)
          return 100
        }
        return p + 2
      })
    }, 100)
    return () => clearInterval(interval)
  }, [story.id])

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm h-[85vh] rounded-xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Progress bar */}
        <div className="absolute top-2 left-2 right-2 z-10 h-[2px] bg-white/30 rounded-full">
          <div
            className="h-full bg-white rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Header */}
        <div className="absolute top-5 left-3 right-3 z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={story.avatar}
              alt={story.username}
              className="w-9 h-9 rounded-full object-cover border-2 border-white"
            />
            <span className="text-white text-sm font-semibold">{story.username}</span>
          </div>
          <button onClick={onClose} className="text-white">
            <X size={22} />
          </button>
        </div>

        {/* Story image */}
        <img
          src={story.image}
          alt="story"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
