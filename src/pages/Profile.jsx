import { useState } from 'react'
import { Grid3X3, Film, Bookmark, Settings, ChevronDown, Plus, Check, UserCircle2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatCount } from '../utils/timeAgo'
import PostCard from '../components/post/PostCard'

const TABS = [
  { id: 'posts', icon: Grid3X3, label: 'POSTS' },
  { id: 'reels', icon: Film, label: 'REELS' },
  { id: 'saved', icon: Bookmark, label: 'SAVED' },
]

// Mock akkauntlar ro'yxati
const MOCK_ACCOUNTS = [
  {
    id: 'u1',
    username: 'kirogrammer',
    fullName: 'Kiro Programmer',
    avatar: 'https://i.pravatar.cc/150?img=1',
    active: true,
  },
  {
    id: 'u3',
    username: 'malika_uz',
    fullName: 'Malika Yusupova',
    avatar: 'https://i.pravatar.cc/150?img=5',
    active: false,
  },
  {
    id: 'u2',
    username: 'asilbek_dev',
    fullName: 'Asilbek Toshmatov',
    avatar: 'https://i.pravatar.cc/150?img=2',
    active: false,
  },
]

export default function Profile() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('posts')
  const [selectedPost, setSelectedPost] = useState(null)
  const [showAccounts, setShowAccounts] = useState(false)
  const [accounts, setAccounts] = useState(MOCK_ACCOUNTS)
  const { currentUser, posts, savedPosts } = state

  const activeAccount = accounts.find(a => a.active)
  const myPosts = posts.filter(p => p.userId === currentUser.id)
  const mySaved = posts.filter(p => savedPosts.includes(p.id))
  const myReels = state.reels.filter(r => r.userId === currentUser.id)

  const tabContent = { posts: myPosts, saved: mySaved, reels: [] }

  function switchAccount(id) {
    setAccounts(prev => prev.map(a => ({ ...a, active: a.id === id })))
    setShowAccounts(false)
  }

  return (
    <div className="max-w-[935px] mx-auto pt-4 pb-20 lg:pb-4 px-4">

      {/* Profile header */}
      <div className="flex items-start gap-6 mb-8">
        <div className="flex-shrink-0">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-20 h-20 lg:w-36 lg:h-36 rounded-full object-cover"
          />
        </div>

        <div className="flex-1">
          {/* Username + akkaunt switcher */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <button
              onClick={() => setShowAccounts(v => !v)}
              className="flex items-center gap-1 text-white text-xl font-light"
            >
              {activeAccount?.username || currentUser.username}
              <ChevronDown size={18} className={`transition-transform ${showAccounts ? 'rotate-180' : ''}`} />
            </button>
            <button className="bg-[#363636] text-white text-sm font-semibold px-4 py-1.5 rounded-lg">
              Profilni tahrirlash
            </button>
            <button className="bg-[#363636] text-white text-sm font-semibold px-4 py-1.5 rounded-lg">
              Arxiv
            </button>
            <button className="text-white">
              <Settings size={22} />
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mb-4">
            <div>
              <span className="text-white font-semibold">{myPosts.length}</span>
              <span className="text-white ml-1 text-sm">ta post</span>
            </div>
            <div>
              <span className="text-white font-semibold">{formatCount(currentUser.followers)}</span>
              <span className="text-white ml-1 text-sm">kuzatuvchi</span>
            </div>
            <div>
              <span className="text-white font-semibold">{formatCount(currentUser.following)}</span>
              <span className="text-white ml-1 text-sm">kuzatilmoqda</span>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="text-white text-sm font-semibold">{currentUser.fullName}</p>
            <p className="text-white text-sm whitespace-pre-line">{currentUser.bio}</p>
            {currentUser.website && (
              <a
                href={`https://${currentUser.website}`}
                className="text-[#0095f6] text-sm font-semibold"
                target="_blank"
                rel="noreferrer"
              >
                {currentUser.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Akkauntlar dropdown */}
      {showAccounts && (
        <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center" onClick={() => setShowAccounts(false)}>
          <div
            className="bg-[#262626] rounded-t-2xl lg:rounded-2xl w-full max-w-sm pb-4 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-4 py-4 border-b border-[#363636]">
              <p className="text-white font-semibold text-center">Akkauntlar</p>
            </div>

            <div className="py-2">
              {accounts.map(acc => (
                <button
                  key={acc.id}
                  onClick={() => switchAccount(acc.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#363636] transition-colors"
                >
                  <div className="relative">
                    <img
                      src={acc.avatar}
                      alt={acc.username}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {acc.active && (
                      <div className="absolute -bottom-1 -right-1 bg-[#0095f6] rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#262626]">
                        <Check size={11} className="text-white" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-semibold ${acc.active ? 'text-white' : 'text-[#a8a8a8]'}`}>
                      {acc.username}
                    </p>
                    <p className="text-[#737373] text-xs">{acc.fullName}</p>
                  </div>
                  {acc.active && (
                    <span className="text-[#0095f6] text-xs font-semibold">Faol</span>
                  )}
                </button>
              ))}
            </div>

            {/* Akkaunt qo'shish */}
            <div className="border-t border-[#363636] pt-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#363636] transition-colors">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#737373] flex items-center justify-center">
                  <Plus size={20} className="text-[#737373]" />
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-semibold">Akkaunt qo'shish</p>
                  <p className="text-[#737373] text-xs">Mavjud akkauntga kirish</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#363636] transition-colors">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#737373] flex items-center justify-center">
                  <UserCircle2 size={20} className="text-[#737373]" />
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-semibold">Yangi akkaunt yaratish</p>
                  <p className="text-[#737373] text-xs">Ro'yxatdan o'tish</p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setShowAccounts(false)}
              className="w-full mt-2 py-3 text-white text-sm font-semibold border-t border-[#363636]"
            >
              Yopish
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-t border-[#262626]">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-semibold tracking-widest transition-colors ${
              activeTab === tab.id
                ? 'text-white border-t border-white -mt-px'
                : 'text-[#737373]'
            }`}
          >
            <tab.icon size={14} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {activeTab === 'reels' ? (
        <div className="grid grid-cols-3 gap-[2px] mt-1">
          {myReels.length === 0 && (
            <div className="col-span-3 text-center py-16 text-[#a8a8a8]">Hali reels yo'q</div>
          )}
          {myReels.map(r => (
            <div key={r.id} className="relative aspect-square overflow-hidden cursor-pointer">
              <img src={r.thumbnail} alt="" className="w-full h-full object-cover" />
              <Film size={16} className="absolute top-2 right-2 text-white" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {tabContent[activeTab].length === 0 ? (
            <div className="text-center py-16 text-[#a8a8a8]">
              {activeTab === 'saved' ? "Saqlangan postlar yo'q" : "Hali post yo'q"}
            </div>
          ) : (
            <>
              <div className="lg:hidden">
                {tabContent[activeTab].map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              <div className="hidden lg:grid grid-cols-3 gap-[2px] mt-1">
                {tabContent[activeTab].map(post => (
                  <div
                    key={post.id}
                    className="relative aspect-square overflow-hidden cursor-pointer group"
                    onClick={() => setSelectedPost(post)}
                  >
                    <img src={post.image} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <span className="text-white font-bold">❤️ {formatCount(post.likes)}</span>
                      <span className="text-white font-bold">💬 {post.comments.length}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Post detail modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#262626] rounded-xl overflow-hidden max-w-3xl w-full flex max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            <img src={selectedPost.image} alt="" className="w-1/2 object-cover" />
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="flex items-center gap-3 mb-4">
                <img src={selectedPost.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <span className="text-white font-semibold text-sm">{selectedPost.username}</span>
              </div>
              <p className="text-white text-sm mb-3">{selectedPost.caption}</p>
              <p className="text-[#a8a8a8] text-sm">❤️ {formatCount(selectedPost.likes)} ta like</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
