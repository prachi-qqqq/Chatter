import React, { useEffect, useState, useRef } from 'react'
import MessageBubble from '../ui/MessageBubble'
import MessageComposer from '../ui/MessageComposer'
import { getSocket } from '../services/socket'
import api from '../services/api'

export interface Message {
  id: string
  text: string
  from: string
  ts: number
  status?: 'sending' | 'sent' | 'delivered' | 'read'
  attachments?: { name: string; url: string }[]
}

interface Props {
  conversationId: string
}

const ChatWindow: React.FC<Props> = ({ conversationId }) => {
  const [messages, setMessages] = useState<Message[]>([])
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Placeholder: load messages from API
    setMessages([
      { id: 'm1', text: 'Welcome to the conversation!', from: 'system', ts: Date.now() - 60000 }
    ])

    const socket = getSocket()
    if (socket) {
      socket.emit('join', conversationId)

      socket.on('message', (msg: Message) => {
        setMessages((prev) => [...prev, msg])
      })

      socket.on('receipt', ({ messageId, status }: { messageId: string; status: Message['status'] }) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === messageId ? { ...m, status } : m))
        )
      })

      return () => {
        socket.emit('leave', conversationId)
        socket.off('message')
        socket.off('receipt')
      }
    }
  }, [conversationId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (text: string, files: File[] | null) => {
    const tmpId = `tmp-${Date.now()}`
    const optimistic: Message = {
      id: tmpId,
      text,
      from: 'me',
      ts: Date.now(),
      status: 'sending'
    }
    setMessages((prev) => [...prev, optimistic])

    try {
      // Upload files first if any
      let attachments: { name: string; url: string }[] = []
      if (files && files.length > 0) {
        const formData = new FormData()
        files.forEach((f) => formData.append('files', f))
        const uploadRes = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        attachments = uploadRes.data.files
      }

      // Send message via socket
      const socket = getSocket()
      socket?.emit('sendMessage', { conversationId, text, attachments }, (ack: { id: string }) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === tmpId ? { ...m, id: ack.id, status: 'sent', attachments } : m))
        )
      })
    } catch (err) {
      // revert optimistic update
      setMessages((prev) => prev.filter((m) => m.id !== tmpId))
      console.error('Failed to send message', err)
    }
  }

  const handleEdit = (id: string, newText: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, text: newText } : m))
    )
    const socket = getSocket()
    socket?.emit('editMessage', { conversationId, messageId: id, text: newText })
  }

  const handleDelete = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id))
    const socket = getSocket()
    socket?.emit('deleteMessage', { conversationId, messageId: id })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4 space-y-2">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-500">
            No messages yet
          </div>
        ) : (
          messages.map((m) => (
            <MessageBubble
              key={m.id}
              message={m}
              onEdit={m.from === 'me' ? handleEdit : undefined}
              onDelete={m.from === 'me' ? handleDelete : undefined}
            />
          ))
        )}
        <div ref={bottomRef} />
      </div>
      <div className="p-4 border-t dark:border-slate-700 bg-white dark:bg-slate-800">
        <MessageComposer onSend={handleSend} conversationId={conversationId} />
      </div>
    </div>
  )
}

export default ChatWindow
