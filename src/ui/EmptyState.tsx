import React from 'react'

interface Props {
  message: string
}

const EmptyState: React.FC<Props> = ({ message }) => (
  <div className="flex items-center justify-center h-full text-slate-500">
    {message}
  </div>
)

export default EmptyState
