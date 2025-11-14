// frontend/src/components/Navbar.jsx
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Navbar(){
  const [user, setUser] = useState(null)
  const nav = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return
    axios.get('http://localhost:4000/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUser(res.data.user))
      .catch(() => { setUser(null) })
  }, [])

  function handleLogout(){
    localStorage.removeItem('token')
    sessionStorage.removeItem('user')
    setUser(null)
    nav('/')
  }

  return (
    <nav className="sticky top-0 bg-black text-white z-40">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">HOODIE</Link>
        <div className="flex gap-4 items-center">
          <Link to="/" className="text-white/90 hover:underline">Home</Link>
          <Link to="/gallery" className="text-white/90 hover:underline">Gallery</Link>
          <Link to="/customize" className="text-white/90 hover:underline">Customize</Link>
          <Link to="/bag" className="text-white/90 hover:underline">Bag</Link>
          {user ? (
            <>
              <span className="px-3 py-1 bg-white text-black rounded">Hi, {user.name}</span>
              <button onClick={handleLogout} className="text-sm text-white/80">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-white/90 hover:underline">Login</Link>
              <Link to="/signup" className="text-white/90 hover:underline">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
