import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch, FaMoon, FaSun, FaSignOutAlt } from 'react-icons/fa'
import { useStore } from '../store/useStore'
import Avatar from '../ui/Avatar'
import api from '../services/api'

const Header: React.FC = () => {
  const user = useStore((s) => s.user)
  const theme = useStore((s) => s.theme)
  const toggleTheme = useStore((s) => s.toggleTheme)
  const setUser = useStore((s) => s.setUser)
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // ignore
    }
    setUser(null)
    navigate('/login')
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b dark:border-slate-700 bg-white dark:bg-slate-800">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">Chatter</h1>
        <div className="relative">
          <FaSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="pl-8 pr-3 py-1.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
        <button
          onClick={handleLogout}
          className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Logout"
        >
          <FaSignOutAlt />
        </button>
        {user && (
          <Avatar src={user.avatar} alt={user.name} size="sm" online />
        )}
      </div>
    </header>
  )
}

export default Header
