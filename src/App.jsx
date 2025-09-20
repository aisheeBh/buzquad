import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Chat from './components/Chat'
import Feed from './components/Feed'
import StatusStrip from './components/StatusStrip'
import JitsiCall from './components/JitsiCall'
import ProfileSwitcher from './components/ProfileSwitcher'
import { requestNotificationPermission } from './utils/notify'

export default function App() {
  useEffect(() => {
    requestNotificationPermission()
  }, [])

  return (
    <BrowserRouter>
      <div className="p-4 max-w-5xl mx-auto">
        <header className="flex items-center mb-4">
          <h2 className="flex-1 text-primary text-2xl font-bold">Buzquad</h2>
          <ProfileSwitcher />
        </header>

        <StatusStrip />

        <nav className="flex gap-4 mb-4">
          <Link to="/">Feed</Link>
          <Link to="/chat">Chat</Link>
          <Link to="/call">Calls</Link>
        </nav>

        <Routes>
          <Route path="/feed" element={<Feed />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/call" element={<JitsiCall />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
