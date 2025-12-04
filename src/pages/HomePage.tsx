import React from 'react'
import Header from '../shared/Header'
import Sidebar from '../shared/Sidebar'
import EmptyState from '../ui/EmptyState'

const HomePage: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-white dark:bg-slate-900">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center">
          <EmptyState message="Select a conversation to start chatting" />
        </main>
      </div>
    </div>
  )
}

export default HomePage
