import { X, Heart, MessageCircle } from 'lucide-react'
import { formatCount } from '../../utils/timeAgo'

export default function PostModal({ item, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button className="absolute top-4 right-4 text-white z-10">
        <X size={28} />
      </button>
      <div
        className="relative max-w-lg w-full rounded-xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <img src={item.image} alt="post" className="w-full object-cover" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex gap-4">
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
    </div>
  )
}
