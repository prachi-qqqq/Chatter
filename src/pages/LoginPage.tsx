import React from 'react'
import { FaGoogle } from 'react-icons/fa'

const LoginPage: React.FC = () => {
  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || ''}/auth/google`
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="w-full max-w-md p-6 rounded-lg shadow-lg bg-white dark:bg-slate-800">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign in to Chatter</h1>
        <button
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 border rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <FaGoogle className="text-red-500" />
          Sign in with Google
        </button>
      </div>
    </div>
  )
}

export default LoginPage
