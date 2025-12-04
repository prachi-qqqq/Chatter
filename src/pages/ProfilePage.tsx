import React from 'react'
import { useParams } from 'react-router-dom'
import Header from '../shared/Header'
import Avatar from '../ui/Avatar'

const ProfilePage: React.FC = () => {
  const { id } = useParams()
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header />
      <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-slate-800 rounded-lg shadow">
        <div className="flex flex-col items-center">
          <Avatar size="lg" alt={`User ${id}`} />
          <h2 className="mt-4 text-xl font-semibold">User {id}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Profile details placeholder</p>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
