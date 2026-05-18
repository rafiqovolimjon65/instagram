import { NavLink, useNavigate } from 'react-router-dom'
import {
  Home, Search, Compass, Film, MessageCircle,
  Heart, PlusSquare, Menu
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import CreatePostModal from '../modals/CreatePostModal'
import MoreMenu from './MoreMenu'

const navItems = [
  { to: '/', icon: Home, label: 'Asosiy' },
  { to: '/search', icon: Search, label: 'Qidirish' },
  { to: '/explore', icon: Compass, label: 'Explore' },
  { to: '/reels', icon: Film, label: 'Reels' },
  { to: '/messages', icon: MessageCircle, label: 'Xabarlar' },
  { to: '/notifications', icon: Heart, label: 'Bildirishnomalar' },
]

export default function Sidebar({ onLogout }) {
  const { state } = useApp()
  const [showCreate, setShowCreate] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full bg-black border-r border-[#262626] px-3 py-6 z-40" style={{ width: '244px' }}>
        {/* Logo */}
        <div
          className="px-3 mb-8 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <span className="text-white font-bold text-2xl tracking-tight" style={{ fontFamily: 'Billabong, cursive, sans-serif' }}>
            KiroGram
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-[10px] flex-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-[#1a1a1a] ${
                  isActive ? 'font-bold' : 'font-normal'
                } text-white`
              }
            >
              <Icon size={26} strokeWidth={isActive => isActive ? 2.5 : 1.5} />
              <span className="text-[15px]">{label}</span>
            </NavLink>
          ))}

          {/* Create */}
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-[#1a1a1a] text-white w-full text-left"
          >
            <PlusSquare size={26} strokeWidth={1.5} />
            <span className="text-[15px]">Yaratish</span>
          </button>

          {/* Profile */}
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-3 rounded-xl transition-colors hover:bg-[#1a1a1a] ${
                isActive ? 'font-bold' : 'font-normal'
              } text-white`
            }
          >
            <img
              src={state.currentUser.avatar}
              alt="profile"
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-[15px]">Profil</span>
          </NavLink>
        </nav>

        {/* More */}
        <button
          onClick={() => setShowMore(true)}
          className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-[#1a1a1a] text-white"
        >
          <Menu size={26} strokeWidth={1.5} />
          <span className="text-[15px]">Ko'proq</span>
        </button>
      </aside>

      {showCreate && <CreatePostModal onClose={() => setShowCreate(false)} />}
      {showMore && (
        <MoreMenu
          onClose={() => setShowMore(false)}
          onLogout={() => { setShowMore(false); onLogout?.() }}
        />
      )}
    </>
  )
}
