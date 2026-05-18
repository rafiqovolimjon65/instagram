import { useState, useRef } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { timeAgo, formatCount } from '../../utils/timeAgo'
import CommentsModal from '../modals/CommentsModal'

export default function PostCard({ post }) {
  const { dispatch, state } = useApp()
  const navigate = useNavigate()
  const [showHeart, setShowHeart] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const lastTap = useRef(0)
  const inputRef = useRef(null)

  function handleDoubleTap(e) {
    const now = Date.now()
    if (now - lastTap.current < 300) {
      if (!post.liked) {
        dispatch({ type: 'TOGGLE_LIKE', postId: post.id })
      }
      setShowHeart(true)
      setTimeout(() => setShowHeart(false), 800)
    }
    lastTap.current = now
  }

  function handleLike() {
    dispatch({ type: 'TOGGLE_LIKE', postId: post.id })
  }

  function handleSave() {
    dispatch({ type: 'TOGGLE_SAVE', postId: post.id })
  }

  function handleComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return
    const newComment = {
      id: `c_${Date.now()}`,
      userId: state.currentUser.id,
      username: state.currentUser.username,
      avatar: state.currentUser.avatar,
      text: commentText.trim(),
      timestamp: new Date().toISOString(),
    }
    dispatch({ type: 'ADD_COMMENT', postId: post.id, comment: newComment })
    setCommentText('')
  }

  return (
    <>
      <article className="bg-black border-b border-[#262626] pb-2 mb-2 fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-3">
          <div className="flex items-center gap-3">
            <div
              className="story-gradient p-[2px] rounded-full cursor-pointer"
              onClick={() => navigate(`/u/${post.username}`)}
            >
              <img
                src={post.avatar}
                alt={post.username}
                className="w-9 h-9 rounded-full object-cover border-2 border-black"
              />
            </div>
            <div>
              <p
                className="text-white text-sm font-semibold leading-tight cursor-pointer hover:underline"
                onClick={() => navigate(`/u/${post.username}`)}
              >
                {post.username}
              </p>
              {post.location && (
                <p className="text-[#a8a8a8] text-xs">{post.location}</p>
              )}
            </div>
          </div>
          <button className="text-white p-1">
            <MoreHorizontal size={20} />
          </button>
        </div>

        {/* Image */}
        <div className="relative select-none" onClick={handleDoubleTap}>
          <img
            src={post.image}
            alt="post"
            className="w-full object-cover"
            style={{ maxHeight: '600px' }}
            draggable={false}
          />
          {showHeart && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Heart
                size={90}
                className="heart-pop text-white fill-white drop-shadow-lg"
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between px-3 pt-3 pb-1">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="transition-transform active:scale-90">
              <Heart
                size={26}
                strokeWidth={1.5}
                className={post.liked ? 'fill-red-500 text-red-500' : 'text-white'}
              />
            </button>
            <button
              onClick={() => { setShowComments(true) }}
              className="text-white"
            >
              <MessageCircle size={26} strokeWidth={1.5} />
            </button>
            <button className="text-white">
              <Send size={26} strokeWidth={1.5} />
            </button>
          </div>
          <button onClick={handleSave} className="transition-transform active:scale-90">
            <Bookmark
              size={26}
              strokeWidth={1.5}
              className={post.saved ? 'fill-white text-white' : 'text-white'}
            />
          </button>
        </div>

        {/* Likes */}
        <div className="px-3 pb-1">
          <p className="text-white text-sm font-semibold">
            {formatCount(post.likes)} ta like
          </p>
        </div>

        {/* Caption */}
        <div className="px-3 pb-1">
          <p className="text-white text-sm">
            <span className="font-semibold mr-1">{post.username}</span>
            {post.caption}
          </p>
        </div>

        {/* Comments preview */}
        {post.comments.length > 0 && (
          <div className="px-3 pb-1">
            {post.comments.length > 2 && (
              <button
                onClick={() => setShowComments(true)}
                className="text-[#a8a8a8] text-sm mb-1 block"
              >
                {post.comments.length} ta izohni ko'rish
              </button>
            )}
            {post.comments.slice(-2).map(c => (
              <p key={c.id} className="text-white text-sm">
                <span className="font-semibold mr-1">{c.username}</span>
                {c.text}
              </p>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="px-3 pb-2">
          <p className="text-[#a8a8a8] text-xs uppercase tracking-wide">
            {timeAgo(post.timestamp)} oldin
          </p>
        </div>

        {/* Add comment */}
        <form onSubmit={handleComment} className="flex items-center gap-3 px-3 pt-2 border-t border-[#262626]">
          <img
            src={state.currentUser.avatar}
            alt="me"
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <input
            ref={inputRef}
            type="text"
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            placeholder="Izoh qo'shish..."
            className="flex-1 bg-transparent text-white text-sm placeholder-[#737373] outline-none py-2"
          />
          {commentText.trim() && (
            <button
              type="submit"
              className="text-[#0095f6] text-sm font-semibold"
            >
              Post
            </button>
          )}
        </form>
      </article>

      {showComments && (
        <CommentsModal post={post} onClose={() => setShowComments(false)} />
      )}
    </>
  )
}
