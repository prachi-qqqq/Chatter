import React from 'react'

const Timestamp: React.FC<{ date: number | Date }> = ({ date }) => {
  const d = new Date(date)
  return <span className="text-xs text-slate-400">{d.toLocaleTimeString()}</span>
}

export default Timestamp
