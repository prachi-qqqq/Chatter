import React, { useState, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import EmojiPicker from 'emoji-picker-react'
import { FaSmile, FaPaperclip, FaPaperPlane, FaTrash, FaEdit } from 'react-icons/fa'
import { useStore } from '../store/useStore'

interface ComposerProps {
  onSend: (text: string, files: File[] | null) => void
  conversationId: string
}

const MessageComposer: React.FC<ComposerProps> = ({ onSend, conversationId }) => {
  const draft = useStore((s) => s.drafts[conversationId] || '')
  const setDraft = useStore((s) => s.setDraft)
  const [showEmoji, setShowEmoji] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const { getRootProps, getInputProps, open } = useDropzone({
    noClick: true,
    noKeyboard: true,
    onDrop: (accepted) => {
      setFiles((prev) => [...prev, ...accepted])
    }
  })

  const handleSubmit = () => {
    if (!draft.trim() && files.length === 0) return
    onSend(draft, files.length > 0 ? files : null)
    setDraft(conversationId, '')
    setFiles([])
  }

  const handleEmoji = (ev: any) => {
    setDraft(conversationId, draft + ev.emoji)
    setShowEmoji(false)
  }

  return (
    <div {...getRootProps()} className="relative">
      <input {...getInputProps()} />
      {files.length > 0 && (
        <div className="mb-2 flex gap-2">
          {files.map((f, i) => (
            <div key={i} className="text-xs border rounded p-1">
              {f.name}
              <button className="ml-1 text-red-500" onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button>
            </div>
          ))}
        </div>
      )}
      <div className="flex items-center gap-2">
        <button onClick={() => setShowEmoji(!showEmoji)} className="p-2 border rounded" aria-label="Emoji">
          <FaSmile />
        </button>
        <button onClick={open} className="p-2 border rounded" aria-label="Attach file">
          <FaPaperclip />
        </button>
        <input
          className="flex-1 border rounded px-3 py-2 text-sm"
          value={draft}
          placeholder="Type a message..."
          onChange={(e) => setDraft(conversationId, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) handleSubmit()
          }}
        />
        <button onClick={handleSubmit} className="p-2 bg-blue-500 text-white rounded" aria-label="Send">
          <FaPaperPlane />
        </button>
      </div>
      {showEmoji && (
        <div className="absolute bottom-12 left-0 z-10">
          <EmojiPicker onEmojiClick={handleEmoji} />
        </div>
      )}
    </div>
  )
}

export default MessageComposer
