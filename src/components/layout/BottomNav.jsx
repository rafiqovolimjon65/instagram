import { NavLink } from 'react-router-dom'
import { Home, Search, Compass, Film, MessageCircle, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const navItems = [
  { to: '/', icon: Home },
  { to: '/search', icon: Search },
  { to: '/explore', icon: Compass },
  { to: '/reels', icon: Film },
  { to: '/messages', icon: MessageCircle },
]

export default function BottomNav() {
  const { state } = useApp()

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#262626] z-40 flex items-center justify-around px-2 py-2">
      {navItems.map(({ to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `p-2 rounded-lg ${isActive ? 'text-white' : 'text-[#737373]'}`
          }
        >
          {({ isActive }) => (
            <Icon size={26} strokeWidth={isActive ? 2.5 : 1.5} />
          )}
        </NavLink>
      ))}
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `p-2 rounded-lg ${isActive ? 'text-white' : 'text-[#737373]'}`
        }
      >
        {({ isActive }) => (
          <img
            src={state.currentUser.avatar}
            alt="profile"
            className={`w-7 h-7 rounded-full object-cover ${isActive ? 'ring-2 ring-white' : ''}`}
          />
        )}
      </NavLink>
    </nav>
  )
}
