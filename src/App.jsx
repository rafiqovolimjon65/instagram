import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/layout/Sidebar'
import BottomNav from './components/layout/BottomNav'
import MobileHeader from './components/layout/MobileHeader'
import Home from './pages/Home'
import Search from './pages/Search'
import Explore from './pages/Explore'
import Reels from './pages/Reels'
import Messages from './pages/Messages'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import UserProfile from './pages/UserProfile'
import Login from './pages/Login'

function AppLayout({ onLogout }) {
  return (
    <div className="min-h-screen bg-black">
      <Sidebar onLogout={onLogout} />
      <MobileHeader />
      <main className="pt-14 lg:pt-0 min-h-screen" style={{ marginLeft: 'var(--sidebar-width, 0)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/reels" element={<Reels />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/u/:username" element={<UserProfile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <AppProvider onLogout={() => setIsLoggedIn(false)}>
      <BrowserRouter>
        {isLoggedIn ? (
          <AppLayout onLogout={() => setIsLoggedIn(false)} />
        ) : (
          <Routes>
            <Route path="*" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
          </Routes>
        )}
      </BrowserRouter>
    </AppProvider>
  )
}
