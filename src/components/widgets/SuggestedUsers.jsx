import { useState } from 'react'
import { useApp } from '../../context/AppContext'

export default function SuggestedUsers() {
  const { state, onLogout } = useApp()
  const [followed, setFollowed] = useState({})

  const suggested = state.users.filter(u => u.id !== state.currentUser.id).slice(0, 5)

  return (
    <div>
      {/* Current user */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <img
            src={state.currentUser.avatar}
            alt="me"
            className="w-11 h-11 rounded-full object-cover"
          />
          <div>
            <p className="text-white text-sm font-semibold">{state.currentUser.username}</p>
            <p className="text-[#a8a8a8] text-sm">{state.currentUser.fullName}</p>
          </div>
        </div>
        <button onClick={onLogout} className="text-[#0095f6] text-xs font-semibold">Chiqish</button>
      </div>

      {/* Suggested */}
      <div className="flex items-center justify-between mb-5 mt-5">
        <span className="text-[#a8a8a8] text-sm font-semibold">Tavsiya etilganlar</span>
        <button className="text-white text-xs font-semibold">Hammasini ko'rish</button>
      </div>

      <div className="space-y-[18px]">
        {suggested.map(user => (
          <div key={user.id} className="flex items-center justify-between py-1">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-white text-sm font-semibold leading-tight">{user.username}</p>
                <p className="text-[#a8a8a8] text-xs mt-0.5">{user.bio?.slice(0, 22)}...</p>
              </div>
            </div>
            <button
              onClick={() => setFollowed(f => ({ ...f, [user.id]: !f[user.id] }))}
              className={`text-xs font-semibold ${
                followed[user.id] ? 'text-white' : 'text-[#0095f6]'
              }`}
            >
              {followed[user.id] ? 'Kuzatilmoqda' : 'Kuzatish'}
            </button>
          </div>
        ))}
      </div>

      <p className="text-[#737373] text-xs mt-6">
        © 2025 KIROGRAMMER. Barcha huquqlar himoyalangan.
      </p>
    </div>
  )
}
