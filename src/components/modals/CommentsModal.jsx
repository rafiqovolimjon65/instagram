import { useState, useRef, useEffect } from 'react'
import { X, Heart } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { timeAgo } from '../../utils/timeAgo'

export default function CommentsModal({ post, onClose }) {
  const { state, dispatch } = useApp()
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [post.comments.length])

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch({
      type: 'ADD_COMMENT',
      postId: post.id,
      comment: {
        id: `c_${Date.now()}`,
        userId: state.currentUser.id,
        username: state.currentUser.username,
        avatar: state.currentUser.avatar,
        text: text.trim(),
        timestamp: new Date().toISOString(),
      },
    })
    setText('')
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-end lg:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[#262626] w-full max-w-lg rounded-t-2xl lg:rounded-2xl max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#363636]">
          <span className="text-white font-semibold">Izohlar</span>
          <button onClick={onClose} className="text-white">
            <X size={20} />
          </button>
        </div>

        {/* Comments list */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          {post.comments.length === 0 && (
            <p className="text-[#a8a8a8] text-sm text-center py-8">
              Hali izoh yo'q. Birinchi bo'ling!
            </p>
          )}
          {post.comments.map(c => (
            <div key={c.id} className="flex items-start gap-3">
              <img
                src={c.avatar}
                alt={c.username}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <p className="text-white text-sm">
                  <span className="font-semibold mr-1">{c.username}</span>
                  {c.text}
                </p>
                <p className="text-[#a8a8a8] text-xs mt-1">{timeAgo(c.timestamp)} oldin</p>
              </div>
              <button className="text-[#a8a8a8]">
                <Heart size={14} />
              </button>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3 border-t border-[#363636]"
        >
          <img
            src={state.currentUser.avatar}
            alt="me"
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Izoh qo'shish..."
            className="flex-1 bg-transparent text-white text-sm placeholder-[#737373] outline-none"
            autoFocus
          />
          {text.trim() && (
            <button type="submit" className="text-[#0095f6] text-sm font-semibold">
              Post
            </button>
          )}
        </form>
      </div>
    </div>
  )
}
