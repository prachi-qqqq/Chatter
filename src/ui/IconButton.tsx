import React from 'react'
import { IconType } from 'react-icons'

interface Props {
  Icon: IconType
  onClick?: () => void
  label?: string
}

const IconButton: React.FC<Props> = ({ Icon, onClick, label }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition"
  >
    <Icon />
  </button>
)

export default IconButton
