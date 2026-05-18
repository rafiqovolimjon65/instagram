import { createContext, useContext, useReducer } from 'react'
import db from '../data/db.json'

const AppContext = createContext(null)

const initialState = {
  currentUser: db.currentUser,
  users: db.users,
  posts: db.posts,
  stories: db.stories,
  reels: db.reels,
  messages: db.messages,
  exploreImages: db.exploreImages,
  savedPosts: db.posts.filter(p => p.saved).map(p => p.id),
  notifications: [
    { id: 'n1', userId: 'u3', avatar: 'https://i.pravatar.cc/150?img=5', username: 'malika_uz', action: 'postingizga like bosdi.', time: '2 daqiqa', postImage: 'https://picsum.photos/seed/post1/60/60' },
    { id: 'n2', userId: 'u5', avatar: 'https://i.pravatar.cc/150?img=9', username: 'nilufar_photo', action: 'sizni kuzata boshladi.', time: '15 daqiqa', postImage: null },
    { id: 'n3', userId: 'u2', avatar: 'https://i.pravatar.cc/150?img=2', username: 'asilbek_dev', action: 'izoh qoldirdi: "Zo\'r post!"', time: '1 soat', postImage: 'https://picsum.photos/seed/post3/60/60' },
    { id: 'n4', userId: 'u6', avatar: 'https://i.pravatar.cc/150?img=4', username: 'bobur_tech', action: 'postingizni saqladi.', time: '3 soat', postImage: 'https://picsum.photos/seed/post5/60/60' },
  ],
}

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_LIKE': {
      return {
        ...state,
        posts: state.posts.map(p =>
          p.id === action.postId
            ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
            : p
        ),
      }
    }
    case 'TOGGLE_SAVE': {
      const post = state.posts.find(p => p.id === action.postId)
      const isSaved = !post.saved
      return {
        ...state,
        posts: state.posts.map(p =>
          p.id === action.postId ? { ...p, saved: isSaved } : p
        ),
        savedPosts: isSaved
          ? [...state.savedPosts, action.postId]
          : state.savedPosts.filter(id => id !== action.postId),
      }
    }
    case 'ADD_COMMENT': {
      return {
        ...state,
        posts: state.posts.map(p =>
          p.id === action.postId
            ? { ...p, comments: [...p.comments, action.comment] }
            : p
        ),
      }
    }
    case 'ADD_POST': {
      return {
        ...state,
        posts: [action.post, ...state.posts],
      }
    }
    case 'MARK_STORY_SEEN': {
      return {
        ...state,
        stories: state.stories.map(s =>
          s.id === action.storyId ? { ...s, seen: true } : s
        ),
      }
    }
    case 'SEND_MESSAGE': {
      return {
        ...state,
        messages: state.messages.map(m =>
          m.id === action.conversationId
            ? {
                ...m,
                chat: [...m.chat, action.message],
                lastMessage: action.message.text,
                lastMessageTime: action.message.timestamp,
                unread: 0,
              }
            : m
        ),
      }
    }
    case 'TOGGLE_REEL_LIKE': {
      return {
        ...state,
        reels: state.reels.map(r =>
          r.id === action.reelId
            ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 }
            : r
        ),
      }
    }
    default:
      return state
  }
}

export function AppProvider({ children, onLogout }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch, onLogout }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
