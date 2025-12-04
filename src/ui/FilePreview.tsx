import React from 'react'

interface Props {
  file: File
  progress?: number
  onRemove?: () => void
}

const FilePreview: React.FC<Props> = ({ file, progress, onRemove }) => {
  const isImage = file.type.startsWith('image/')
  return (
    <div className="border rounded p-2 mb-2 flex items-center gap-2">
      {isImage ? (
        <img src={URL.createObjectURL(file)} alt={file.name} className="w-12 h-12 object-cover rounded" />
      ) : (
        <div className="w-12 h-12 bg-slate-200 rounded flex items-center justify-center text-xs">FILE</div>
      )}
      <div className="flex-1">
        <div className="text-sm truncate">{file.name}</div>
        {progress !== undefined && (
          <div className="h-1 bg-slate-200 rounded mt-1">
            <div className="h-1 bg-blue-500 rounded" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
      {onRemove && (
        <button onClick={onRemove} className="text-red-500 text-sm">×</button>
      )}
    </div>
  )
}

export default FilePreview
