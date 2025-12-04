import React from 'react'

interface Props {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  online?: boolean
}

const Avatar: React.FC<Props> = ({ src, alt = 'User', size = 'md', online }) => {
  const sizeClass = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' }[size]
  return (
    <div className="relative inline-block">
      {src ? (
        <img src={src} alt={alt} className={`${sizeClass} rounded-full object-cover`} />
      ) : (
        <div className={`${sizeClass} rounded-full bg-slate-300 flex items-center justify-center text-sm font-semibold`}>{alt[0]}</div>
      )}
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 block w-3 h-3 rounded-full border-2 border-white ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
      )}
    </div>
  )
}

export default Avatar
