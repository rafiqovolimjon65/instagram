import { useApp } from '../context/AppContext'

export default function Notifications() {
  const { state } = useApp()

  return (
    <div className="max-w-[470px] pt-4 pb-20 lg:pb-4 px-4 lg:px-8 mx-auto lg:mx-0 lg:ml-8">
      <h1 className="text-white font-semibold text-base mb-4">Bildirishnomalar</h1>

      <div className="space-y-1">
        {state.notifications.map(n => (
          <div key={n.id} className="flex items-center gap-3 py-2 hover:bg-[#1a1a1a] rounded-lg px-2 cursor-pointer">
            <img
              src={n.avatar}
              alt={n.username}
              className="w-11 h-11 rounded-full object-cover flex-shrink-0"
            />
            <p className="text-white text-sm flex-1">
              <span className="font-semibold">{n.username}</span>{' '}
              {n.action}{' '}
              <span className="text-[#a8a8a8]">{n.time}</span>
            </p>
            {n.postImage && (
              <img
                src={n.postImage}
                alt="post"
                className="w-11 h-11 object-cover flex-shrink-0"
              />
            )}
            {!n.postImage && (
              <button className="bg-[#0095f6] text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex-shrink-0">
                Kuzatish
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
