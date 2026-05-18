import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.username || !form.password) {
      setError("Iltimos, barcha maydonlarni to'ldiring")
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onLogin()
      navigate('/')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-white text-5xl font-bold" style={{ fontFamily: 'Billabong, cursive, sans-serif' }}>
            KiroGram
          </h1>
        </div>

        {/* Form */}
        <div className="border border-[#262626] rounded-sm p-10 mb-3">
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Telefon raqami, foydalanuvchi nomi yoki email"
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              className="w-full bg-[#121212] border border-[#363636] rounded-sm px-3 py-2.5 text-white text-sm placeholder-[#737373] outline-none focus:border-[#a8a8a8]"
            />
            <input
              type="password"
              placeholder="Parol"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              className="w-full bg-[#121212] border border-[#363636] rounded-sm px-3 py-2.5 text-white text-sm placeholder-[#737373] outline-none focus:border-[#a8a8a8]"
            />
            {error && <p className="text-red-400 text-xs text-center">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0095f6] hover:bg-[#1877f2] disabled:opacity-60 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
            >
              {loading ? 'Kirish...' : 'Kirish'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-[#363636]" />
            <span className="text-[#a8a8a8] text-xs font-semibold">YOKI</span>
            <div className="flex-1 h-px bg-[#363636]" />
          </div>

          {/* Facebook login */}
          <button className="w-full flex items-center justify-center gap-2 text-[#0095f6] font-semibold text-sm py-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#0095f6">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook orqali kirish
          </button>

          <div className="text-center mt-4">
            <a href="#" className="text-[#0095f6] text-xs">Parolni unutdingizmi?</a>
          </div>
        </div>

        {/* Register */}
        <div className="border border-[#262626] rounded-sm p-5 text-center">
          <p className="text-white text-sm">
            Akkauntingiz yo'qmi?{' '}
            <a href="#" className="text-[#0095f6] font-semibold">Ro'yxatdan o'ting</a>
          </p>
        </div>

        {/* App download */}
        <div className="text-center mt-5">
          <p className="text-white text-sm mb-4">Ilovani yuklab oling</p>
          <div className="flex justify-center gap-2">
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png" alt="App Store" className="h-10 object-contain" />
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png" alt="Google Play" className="h-10 object-contain" />
          </div>
        </div>
      </div>
    </div>
  )
}
