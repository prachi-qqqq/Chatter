import React, { useState } from 'react'
import { FaEdit, FaTrash, FaCheck, FaCheckDouble } from 'react-icons/fa'

interface Message {
  id: string
  text: string
  from: string
  ts: number
  status?: 'sending' | 'sent' | 'delivered' | 'read'
}

interface Props {
  message: Message
  onEdit?: (id: string, newText: string) => void
  onDelete?: (id: string) => void
}

const MessageBubble: React.FC<Props> = ({ message, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(message.text)
  const isMe = message.from === 'me'

  const handleSaveEdit = () => {
    if (onEdit && editText.trim()) {
      onEdit(message.id, editText)
    }
    setEditing(false)
  }

  const statusIcon = () => {
    switch (message.status) {
      case 'sending':
        return <span className="text-xs text-slate-400">...</span>
      case 'sent':
        return <FaCheck className="text-xs text-slate-400" />
      case 'delivered':
        return <FaCheckDouble className="text-xs text-slate-400" />
      case 'read':
        return <FaCheckDouble className="text-xs text-blue-400" />
      default:
        return null
    }
  }

  return (
    <div className={`mb-2 flex ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[70%] p-3 rounded-lg ${
          isMe ? 'bg-blue-500 text-white' : 'bg-slate-100 dark:bg-slate-700'
        }`}
      >
        {editing ? (
          <div className="flex gap-2">
            <input
              className="flex-1 px-2 py-1 text-sm rounded text-slate-900"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
            />
            <button onClick={handleSaveEdit} className="text-sm underline">
              Save
            </button>
          </div>
        ) : (
          <>
            <div className="text-sm whitespace-pre-wrap">{message.text}</div>
            <div className="flex items-center justify-between mt-1 gap-2">
              <span className="text-xs opacity-70">
                {new Date(message.ts).toLocaleTimeString()}
              </span>
              <div className="flex items-center gap-1">
                {statusIcon()}
                {isMe && onEdit && (
                  <button
                    onClick={() => setEditing(true)}
                    className="ml-2 opacity-70 hover:opacity-100"
                    aria-label="Edit message"
                  >
                    <FaEdit className="text-xs" />
                  </button>
                )}
                {isMe && onDelete && (
                  <button
                    onClick={() => onDelete(message.id)}
                    className="opacity-70 hover:opacity-100"
                    aria-label="Delete message"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
