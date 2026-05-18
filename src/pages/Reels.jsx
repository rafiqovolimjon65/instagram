import { useRef, useState } from 'react'
import { Heart, MessageCircle, Send, Music, Volume2, VolumeX } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatCount } from '../utils/timeAgo'

export default function Reels() {
  const { state, dispatch } = useApp()
  const [muted, setMuted] = useState(true)

  return (
    <div className="flex justify-center pt-4 pb-20 lg:pb-4 px-4">
      <div className="w-full max-w-[400px]">
        <div className="space-y-6">
          {state.reels.map(reel => (
            <ReelItem
              key={reel.id}
              reel={reel}
              muted={muted}
              onToggleMute={() => setMuted(m => !m)}
              onLike={() => dispatch({ type: 'TOGGLE_REEL_LIKE', reelId: reel.id })}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ReelItem({ reel, muted, onToggleMute, onLike }) {
  const videoRef = useRef(null)

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#121212]" style={{ height: '600px' }}>
      {/* Video */}
      <video
        ref={videoRef}
        src={reel.video}
        poster={reel.thumbnail}
        className="w-full h-full object-cover"
        loop
        autoPlay
        muted={muted}
        playsInline
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 pointer-events-none" />

      {/* Mute button */}
      <button
        onClick={onToggleMute}
        className="absolute top-3 right-3 bg-black/50 rounded-full p-2 text-white z-10"
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      {/* Right actions */}
      <div className="absolute right-3 bottom-20 flex flex-col items-center gap-5 z-10">
        <button onClick={onLike} className="flex flex-col items-center gap-1">
          <Heart
            size={26}
            strokeWidth={1.5}
            className={reel.liked ? 'fill-red-500 text-red-500' : 'text-white'}
          />
          <span className="text-white text-xs">{formatCount(reel.likes)}</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <MessageCircle size={26} strokeWidth={1.5} className="text-white" />
          <span className="text-white text-xs">{formatCount(reel.comments)}</span>
        </button>
        <button className="text-white">
          <Send size={26} strokeWidth={1.5} />
        </button>
        <img
          src={reel.avatar}
          alt={reel.username}
          className="w-8 h-8 rounded-full object-cover border-2 border-white"
        />
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-4 left-3 right-16 z-10">
        <p className="text-white font-semibold text-sm mb-1">@{reel.username}</p>
        <p className="text-white text-sm mb-2 line-clamp-2">{reel.caption}</p>
        <div className="flex items-center gap-2">
          <Music size={13} className="text-white flex-shrink-0" />
          <p className="text-white text-xs truncate">{reel.audio}</p>
        </div>
      </div>
    </div>
  )
}
