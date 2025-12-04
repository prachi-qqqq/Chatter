import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaPlus, FaCircle } from 'react-icons/fa'
import Avatar from '../ui/Avatar'
import api from '../services/api'

interface Conversation {
  id: string
  title: string
  lastMessage?: string
  unread?: number
  online?: boolean
}

const Sidebar: React.FC = () => {
  const { conversationId } = useParams<{ conversationId?: string }>()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    // placeholder data - replace with actual API call
    setConversations([
      { id: '1', title: 'General', lastMessage: 'Hello world', unread: 2, online: true },
      { id: '2', title: 'Team Chat', lastMessage: 'Meeting at 3pm', unread: 0, online: false },
      { id: '3', title: 'Support', lastMessage: 'How can I help?', unread: 5, online: true }
    ])
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return conversations
    const q = search.toLowerCase()
    return conversations.filter((c) =>
      c.title.toLowerCase().includes(q) || c.lastMessage?.toLowerCase().includes(q)
    )
  }, [conversations, search])

  return (
    <aside className="w-80 border-r dark:border-slate-700 flex flex-col bg-slate-50 dark:bg-slate-800">
      <div className="p-4 border-b dark:border-slate-700 flex items-center justify-between">
        <h2 className="font-semibold">Conversations</h2>
        <button className="p-2 rounded bg-blue-500 text-white hover:bg-blue-600" aria-label="New chat">
          <FaPlus />
        </button>
      </div>
      <div className="p-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversations..."
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600"
        />
      </div>
      <ul className="flex-1 overflow-auto">
        {filtered.map((c) => (
          <li key={c.id}>
            <Link
              to={`/chat/${c.id}`}
              className={`flex items-center gap-3 p-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition ${
                conversationId === c.id ? 'bg-slate-200 dark:bg-slate-700' : ''
              }`}
            >
              <div className="relative">
                <Avatar alt={c.title} size="md" />
                {c.online && (
                  <FaCircle className="absolute bottom-0 right-0 text-green-500 text-xs" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <span className="font-medium truncate">{c.title}</span>
                  {c.unread ? (
                    <span className="ml-2 px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
                      {c.unread}
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                  {c.lastMessage}
                </p>
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="p-4 text-center text-slate-500">No conversations found</li>
        )}
      </ul>
    </aside>
  )
}

export default Sidebar
