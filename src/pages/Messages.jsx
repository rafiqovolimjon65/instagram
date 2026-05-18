import { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Send, Phone, Video, Info } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { timeAgo } from '../utils/timeAgo'

export default function Messages() {
  const { state } = useApp()
  const [activeChat, setActiveChat] = useState(null)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024

  return (
    <div className="flex h-[calc(100vh-56px)] lg:h-screen max-w-[935px] mx-auto lg:border-x border-[#262626]">
      {/* Conversations list */}
      <div
        className={`${
          activeChat && isMobile ? 'hidden' : 'flex'
        } lg:flex flex-col w-full lg:w-80 border-r border-[#262626] flex-shrink-0`}
      >
        <div className="px-4 py-4 border-b border-[#262626]">
          <p className="text-white font-semibold text-base">{state.currentUser.username}</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {state.messages.map(conv => (
            <button
              key={conv.id}
              onClick={() => setActiveChat(conv)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1a1a1a] transition-colors ${
                activeChat?.id === conv.id ? 'bg-[#1a1a1a]' : ''
              }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={conv.avatar}
                  alt={conv.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {conv.unread > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#0095f6] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {conv.unread}
                  </span>
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-white text-sm font-semibold truncate">{conv.username}</p>
                <p className={`text-xs truncate ${conv.unread > 0 ? 'text-white font-semibold' : 'text-[#a8a8a8]'}`}>
                  {conv.lastMessage} · {timeAgo(conv.lastMessageTime)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat window */}
      {activeChat ? (
        <ChatWindow
          conversation={activeChat}
          onBack={() => setActiveChat(null)}
        />
      ) : (
        <div className="hidden lg:flex flex-1 items-center justify-center flex-col gap-3">
          <div className="border-2 border-white rounded-full p-5">
            <Send size={40} className="text-white" />
          </div>
          <p className="text-white font-semibold text-xl">Xabarlaringiz</p>
          <p className="text-[#a8a8a8] text-sm text-center max-w-xs">
            Do'stlaringizga shaxsiy rasmlar va xabarlar yuboring
          </p>
        </div>
      )}
    </div>
  )
}

function ChatWindow({ conversation, onBack }) {
  const { state, dispatch } = useApp()
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation.chat.length])

  function handleSend(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch({
      type: 'SEND_MESSAGE',
      conversationId: conversation.id,
      message: {
        id: `msg_${Date.now()}`,
        senderId: state.currentUser.id,
        text: text.trim(),
        timestamp: new Date().toISOString(),
      },
    })
    setText('')
  }

  // Get latest chat from state
  const currentConv = state.messages.find(m => m.id === conversation.id)

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#262626]">
        <button onClick={onBack} className="lg:hidden text-white mr-1">
          <ArrowLeft size={22} />
        </button>
        <img
          src={conversation.avatar}
          alt={conversation.username}
          className="w-9 h-9 rounded-full object-cover"
        />
        <p className="text-white font-semibold flex-1">{conversation.username}</p>
        <div className="flex items-center gap-4 text-white">
          <button><Phone size={22} strokeWidth={1.5} /></button>
          <button><Video size={22} strokeWidth={1.5} /></button>
          <button><Info size={22} strokeWidth={1.5} /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {currentConv?.chat.map(msg => {
          const isMe = msg.senderId === state.currentUser.id
          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              {!isMe && (
                <img
                  src={conversation.avatar}
                  alt=""
                  className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                />
              )}
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                  isMe
                    ? 'bg-[#0095f6] text-white rounded-br-sm'
                    : 'bg-[#262626] text-white rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-[#737373]'}`}>
                  {timeAgo(msg.timestamp)} oldin
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-3 px-4 py-3 border-t border-[#262626]"
      >
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Xabar yozing..."
          className="flex-1 bg-transparent text-white text-sm placeholder-[#737373] outline-none"
        />
        {text.trim() ? (
          <button type="submit" className="text-[#0095f6]">
            <Send size={22} />
          </button>
        ) : (
          <span className="text-[#737373] text-sm">❤️</span>
        )}
      </form>
    </div>
  )
}
