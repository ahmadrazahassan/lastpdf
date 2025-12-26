'use client'

import { useCallback, useState, useRef } from 'react'
import { cn, formatBytes } from '@/lib/utils'

export interface FileUploadProps {
  accept: string[]
  maxSize: number
  maxFiles?: number
  onFilesSelected: (files: File[]) => void
  onError: (error: { type: string; message: string; filename?: string }) => void
  disabled?: boolean
}

export function FileUpload({
  accept,
  maxSize,
  maxFiles = 1,
  onFilesSelected,
  onError,
  disabled,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    if (file.size > maxSize) {
      onError({
        type: 'too-large',
        message: `File size exceeds ${formatBytes(maxSize)} limit`,
        filename: file.name,
      })
      return false
    }

    const fileExtension = file.name.split('.').pop()?.toLowerCase()
    const acceptedExtensions = accept.map((a) => a.replace('.', '').toLowerCase())

    if (fileExtension && !acceptedExtensions.includes(fileExtension)) {
      onError({
        type: 'invalid-type',
        message: `File type not supported. Accepted: ${accept.join(', ')}`,
        filename: file.name,
      })
      return false
    }

    return true
  }

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || disabled) return

      const fileArray = Array.from(files)

      if (fileArray.length > maxFiles) {
        onError({
          type: 'too-many',
          message: `Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed`,
        })
        return
      }

      const validFiles = fileArray.filter(validateFile)

      if (validFiles.length > 0) {
        setSelectedFiles(validFiles)
        onFilesSelected(validFiles)
      }
    },
    [accept, maxSize, maxFiles, onFilesSelected, onError, disabled, validateFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled) {
      setIsDragging(true)
    }
  }, [disabled])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)

      if (!disabled) {
        handleFiles(e.dataTransfer.files)
      }
    },
    [handleFiles, disabled]
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFiles(e.target.files)
    },
    [handleFiles]
  )

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    if (newFiles.length === 0) {
      onFilesSelected([])
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const getFileIcon = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase()
    
    if (ext === 'pdf') {
      return (
        <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
        </svg>
      )
    }
    
    if (ext === 'doc' || ext === 'docx') {
      return (
        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
        </svg>
      )
    }
    
    if (ext === 'xls' || ext === 'xlsx') {
      return (
        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      )
    }
    
    if (ext === 'ppt' || ext === 'pptx') {
      return (
        <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
        </svg>
      )
    }
    
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) {
      return (
        <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      )
    }
    
    return (
      <svg className="w-5 h-5 text-[#1a3a2e]/60" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
      </svg>
    )
  }

  return (
    <div className="space-y-3">
      {/* Show drag-drop only when no files selected */}
      {selectedFiles.length === 0 ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            'relative border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-200',
            isDragging
              ? 'border-[#a2e435] bg-[#a2e435]/10'
              : 'border-[#1a3a2e]/15 bg-white/40 hover:bg-white/50',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            id="file-upload-input"
            className="sr-only"
            accept={accept.join(',')}
            multiple={maxFiles > 1}
            onChange={handleFileInput}
            disabled={disabled}
          />

          <div className="space-y-4">
            {/* Icon */}
            <div className="mx-auto text-[#1a3a2e]/40">
              <svg
                className="w-10 h-10 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>

            <div className="space-y-1">
              <p className="text-base font-medium text-[#1a3a2e]">
                Drop your file{maxFiles > 1 ? 's' : ''} here
              </p>
              <p className="text-xs text-[#1a3a2e]/50">
                {accept.join(', ').toUpperCase()} • Max {formatBytes(maxSize)}
                {maxFiles > 1 && ` • Up to ${maxFiles} files`}
              </p>
            </div>

            <div className="flex items-center gap-3 max-w-xs mx-auto">
              <div className="flex-1 h-px bg-[#1a3a2e]/10" />
              <span className="text-xs font-medium text-[#1a3a2e]/30 uppercase tracking-wider">
                Or
              </span>
              <div className="flex-1 h-px bg-[#1a3a2e]/10" />
            </div>

            <div>
              <button
                type="button"
                onClick={handleButtonClick}
                disabled={disabled}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200',
                  'bg-[#1a3a2e] text-white hover:bg-[#1a3a2e]/90',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Choose File{maxFiles > 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* File List with Add More Button */
        <div className="space-y-3">
          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="group flex items-center justify-between p-3 rounded-2xl bg-white/50 border border-[#1a3a2e]/10 hover:bg-white/70 transition-all duration-200"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="text-[#1a3a2e]/60 flex-shrink-0">
                    {getFileIcon(file.name)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1a3a2e] truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-[#1a3a2e]/50 mt-0.5">
                      {formatBytes(file.size)}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => removeFile(index)}
                  className="ml-3 p-1.5 rounded-full hover:bg-red-50 text-[#1a3a2e]/30 hover:text-red-600 transition-all duration-200 opacity-0 group-hover:opacity-100"
                  aria-label="Remove file"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Add More Files Button */}
          {maxFiles > 1 && selectedFiles.length < maxFiles && (
            <button
              type="button"
              onClick={handleButtonClick}
              disabled={disabled}
              className={cn(
                'w-full flex items-center justify-center gap-2 p-3 rounded-2xl font-medium text-sm transition-all duration-200',
                'border-2 border-dashed border-[#1a3a2e]/15 text-[#1a3a2e]/60 hover:border-[#1a3a2e]/30 hover:text-[#1a3a2e] hover:bg-white/40',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add More Files ({selectedFiles.length}/{maxFiles})
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            id="file-upload-input"
            className="sr-only"
            accept={accept.join(',')}
            multiple={maxFiles > 1}
            onChange={handleFileInput}
            disabled={disabled}
          />
        </div>
      )}
    </div>
  )
}
