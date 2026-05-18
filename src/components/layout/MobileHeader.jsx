import { Heart, MessageCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function MobileHeader() {
  const navigate = useNavigate()

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 bg-black border-b border-[#262626] z-40 flex items-center justify-between px-4 py-3">
      <span
        className="text-white font-bold text-2xl cursor-pointer"
        style={{ fontFamily: 'Billabong, cursive, sans-serif' }}
        onClick={() => navigate('/')}
      >
        KiroGram
      </span>
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/notifications')}
          className="text-white"
        >
          <Heart size={24} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => navigate('/messages')}
          className="text-white"
        >
          <MessageCircle size={24} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  )
}
