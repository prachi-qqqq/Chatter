import React from 'react'
import Avatar from '../ui/Avatar'
import { useStore } from '../store/useStore'

interface Props {
  isOpen: boolean
  onClose: () => void
  userId: string
}

const ProfileModal: React.FC<Props> = ({ isOpen, onClose, userId }) => {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 p-6 rounded w-80" onClick={(e) => e.stopPropagation()}>
        <Avatar size="lg" />
        <h2 className="mt-4 text-lg font-semibold">User {userId}</h2>
        <p className="text-sm text-slate-500">Profile details here</p>
        <button onClick={onClose} className="mt-4 w-full py-2 bg-blue-500 text-white rounded">Close</button>
      </div>
    </div>
  )
}

export default ProfileModal
