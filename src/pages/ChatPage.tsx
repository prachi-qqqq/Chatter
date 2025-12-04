import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../shared/Header'
import Sidebar from '../shared/Sidebar'
import ChatWindow from '../shared/ChatWindow'
import { connectSocket, disconnectSocket } from '../services/socket'
import { useStore } from '../store/useStore'

const ChatPage: React.FC = () => {
  const { conversationId } = useParams<{ conversationId: string }>()
  const setActiveConversation = useStore((s) => s.setActiveConversation)

  useEffect(() => {
    connectSocket()
    return () => {
      disconnectSocket()
    }
  }, [])

  useEffect(() => {
    setActiveConversation(conversationId)
  }, [conversationId, setActiveConversation])

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-slate-900">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col">
          {conversationId ? (
            <ChatWindow conversationId={conversationId} />
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500">
              Select a conversation
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default ChatPage
