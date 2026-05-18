import { useState, useMemo } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useDebounce } from '../hooks/useDebounce'

export default function Search() {
  const { state } = useApp()
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState(
    state.users.slice(0, 4) // boshlang'ich "so'nggi qidiruvlar"
  )
  const debouncedQuery = useDebounce(query, 300)

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return []
    return state.users.filter(u =>
      u.username.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      u.fullName.toLowerCase().includes(debouncedQuery.toLowerCase())
    )
  }, [debouncedQuery, state.users])

  function handleSelectUser(user) {
    setRecentSearches(prev => {
      const filtered = prev.filter(u => u.id !== user.id)
      return [user, ...filtered].slice(0, 6)
    })
    setQuery('')
  }

  function removeRecent(userId) {
    setRecentSearches(prev => prev.filter(u => u.id !== userId))
  }

  return (
    <div className="pt-4 pb-20 lg:pb-4" style={{ paddingLeft: '24px', paddingRight: '24px', maxWidth: '500px' }}>
      {/* Search input */}
      <div className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Qidirish"
          className="w-full bg-[#262626] text-white text-sm rounded-lg px-4 py-2.5 outline-none placeholder-[#737373]"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Qidiruv natijalari */}
      {debouncedQuery ? (
        <div className="space-y-2">
          {results.length === 0 ? (
            <p className="text-[#a8a8a8] text-sm text-center py-8">
              Foydalanuvchi topilmadi
            </p>
          ) : (
            results.map(user => (
              <div
                key={user.id}
                onClick={() => handleSelectUser(user)}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-[#1a1a1a] cursor-pointer"
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold">{user.username}</p>
                  <p className="text-[#a8a8a8] text-sm">{user.fullName}</p>
                  <p className="text-[#737373] text-xs">{user.followers.toLocaleString()} ta kuzatuvchi</p>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* So'nggi qidiruvlar */
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-white font-semibold">So'nggi qidiruvlar</p>
            {recentSearches.length > 0 && (
              <button
                onClick={() => setRecentSearches([])}
                className="text-[#0095f6] text-sm"
              >
                Hammasini o'chirish
              </button>
            )}
          </div>

          {recentSearches.length === 0 ? (
            <p className="text-[#a8a8a8] text-sm text-center py-8">
              So'nggi qidiruvlar yo'q
            </p>
          ) : (
            <div className="space-y-2">
              {recentSearches.map(user => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-[#1a1a1a] cursor-pointer group"
                >
                  <img
                    src={user.avatar}
                    alt={user.username}
                    onClick={() => setQuery(user.username)}
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                  />
                  <div
                    className="flex-1 min-w-0"
                    onClick={() => setQuery(user.username)}
                  >
                    <p className="text-white text-sm font-semibold">{user.username}</p>
                    <p className="text-[#a8a8a8] text-sm">{user.fullName}</p>
                    <p className="text-[#737373] text-xs">{user.followers.toLocaleString()} ta kuzatuvchi</p>
                  </div>
                  <button
                    onClick={() => removeRecent(user.id)}
                    className="text-[#737373] hover:text-white p-1 flex-shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
