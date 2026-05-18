import { useState, useRef } from 'react'
import { X, Image } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function CreatePostModal({ onClose }) {
  const { state, dispatch } = useApp()
  const [step, setStep] = useState('upload') // upload | edit
  const [preview, setPreview] = useState(null)
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const fileRef = useRef(null)

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    setStep('edit')
  }

  function handleDrop(e) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    setStep('edit')
  }

  function handleShare() {
    const newPost = {
      id: `p_${Date.now()}`,
      userId: state.currentUser.id,
      username: state.currentUser.username,
      avatar: state.currentUser.avatar,
      image: preview || `https://picsum.photos/seed/${Date.now()}/600/600`,
      caption,
      location,
      likes: 0,
      liked: false,
      saved: false,
      timestamp: new Date().toISOString(),
      comments: [],
    }
    dispatch({ type: 'ADD_POST', post: newPost })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#262626] rounded-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#363636]">
          {step === 'edit' && (
            <button onClick={() => setStep('upload')} className="text-white text-sm">
              Orqaga
            </button>
          )}
          {step === 'upload' && <div />}
          <span className="text-white font-semibold">Yangi post</span>
          {step === 'edit' ? (
            <button
              onClick={handleShare}
              className="text-[#0095f6] font-semibold text-sm"
            >
              Ulashish
            </button>
          ) : (
            <button onClick={onClose} className="text-white">
              <X size={20} />
            </button>
          )}
        </div>

        {step === 'upload' ? (
          <div
            className="flex flex-col items-center justify-center py-16 px-8 cursor-pointer"
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => fileRef.current?.click()}
          >
            <div className="bg-[#363636] rounded-full p-5 mb-4">
              <Image size={40} className="text-white" />
            </div>
            <p className="text-white text-lg font-light mb-2">
              Rasm yoki videoni bu yerga tashlang
            </p>
            <p className="text-[#a8a8a8] text-sm mb-6">yoki</p>
            <button className="bg-[#0095f6] text-white px-4 py-2 rounded-lg text-sm font-semibold">
              Kompyuterdan tanlash
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row">
            <img
              src={preview}
              alt="preview"
              className="w-full lg:w-64 h-64 object-cover"
            />
            <div className="flex-1 p-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={state.currentUser.avatar}
                  alt="me"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-white text-sm font-semibold">
                  {state.currentUser.username}
                </span>
              </div>
              <textarea
                value={caption}
                onChange={e => setCaption(e.target.value)}
                placeholder="Tavsif yozing..."
                rows={4}
                className="bg-transparent text-white text-sm placeholder-[#737373] outline-none resize-none"
              />
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Joylashuv qo'shish"
                className="bg-transparent text-white text-sm placeholder-[#737373] outline-none border-t border-[#363636] pt-3"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
