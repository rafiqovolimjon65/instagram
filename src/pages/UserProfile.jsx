import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Grid3X3, Film, ArrowLeft, UserPlus, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatCount } from '../utils/timeAgo'

export default function UserProfile() {
  const { username } = useParams()
  const { state } = useApp()
  const navigate = useNavigate()
  const [following, setFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState('posts')

  const user = state.users.find(u => u.username === username)
  const userPosts = state.posts.filter(p => p.username === username)

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-white text-lg">Foydalanuvchi topilmadi</p>
        <button onClick={() => navigate(-1)} className="text-[#0095f6] text-sm">Orqaga</button>
      </div>
    )
  }

  return (
    <div className="max-w-[935px] mx-auto pt-4 pb-20 lg:pb-4 px-4">
      {/* Back button (mobile) */}
      <button onClick={() => navigate(-1)} className="lg:hidden flex items-center gap-2 text-white mb-4">
        <ArrowLeft size={20} />
        <span className="font-semibold">{user.username}</span>
      </button>

      {/* Header */}
      <div className="flex items-start gap-6 mb-8">
        <div className="flex-shrink-0">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-20 h-20 lg:w-36 lg:h-36 rounded-full object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <h1 className="text-white text-xl font-light">{user.username}</h1>
            <button
              onClick={() => setFollowing(f => !f)}
              className={`text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors ${
                following
                  ? 'bg-[#363636] text-white'
                  : 'bg-[#0095f6] text-white'
              }`}
            >
              {following ? 'Kuzatilmoqda' : 'Kuzatish'}
            </button>
            <button
              onClick={() => navigate('/messages')}
              className="bg-[#363636] text-white text-sm font-semibold px-4 py-1.5 rounded-lg"
            >
              Xabar
            </button>
            <button className="text-white">
              <UserPlus size={20} />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mb-4">
            <div>
              <span className="text-white font-semibold">{userPosts.length}</span>
              <span className="text-white ml-1 text-sm">ta post</span>
            </div>
            <div>
              <span className="text-white font-semibold">{formatCount(user.followers + (following ? 1 : 0))}</span>
              <span className="text-white ml-1 text-sm">kuzatuvchi</span>
            </div>
            <div>
              <span className="text-white font-semibold">{formatCount(user.following)}</span>
              <span className="text-white ml-1 text-sm">kuzatilmoqda</span>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-white text-sm font-semibold">{user.fullName}</p>
            <p className="text-white text-sm">{user.bio}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-t border-[#262626]">
        {[
          { id: 'posts', icon: Grid3X3, label: 'POSTS' },
          { id: 'reels', icon: Film, label: 'REELS' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-semibold tracking-widest ${
              activeTab === tab.id ? 'text-white border-t border-white -mt-px' : 'text-[#737373]'
            }`}
          >
            <tab.icon size={14} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Posts grid */}
      {userPosts.length === 0 ? (
        <div className="text-center py-16 text-[#a8a8a8]">Hali post yo'q</div>
      ) : (
        <div className="grid grid-cols-3 gap-[2px] mt-1">
          {userPosts.map(post => (
            <div key={post.id} className="relative aspect-square overflow-hidden cursor-pointer group">
              <img src={post.image} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <span className="text-white font-bold">❤️ {formatCount(post.likes)}</span>
                <span className="text-white font-bold">💬 {post.comments.length}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
