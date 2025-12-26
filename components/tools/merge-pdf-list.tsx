'use client'

import { useState, useEffect, useRef } from 'react'
import { cn, formatBytes } from '@/lib/utils'
import { generatePDFThumbnail } from '@/lib/pdf-thumbnail'

interface MergePDFListProps {
  files: File[]
  onReorder: (files: File[]) => void
  onRemove: (index: number) => void
  onPageRangeChange?: (index: number, range: string) => void
  onAddMore?: () => void
  maxFiles?: number
}

export function MergePDFList({ files, onReorder, onRemove, onAddMore, maxFiles = 20 }: MergePDFListProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  // Use file name + size as unique key to track thumbnails
  const [thumbnails, setThumbnails] = useState<Map<string, string>>(new Map())
  const generatingRef = useRef<Set<string>>(new Set())

  // Generate unique key for each file
  const getFileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`

  // Generate thumbnails instantly when files change
  useEffect(() => {
    files.forEach((file) => {
      const fileKey = getFileKey(file)
      
      // Skip if already generated or currently generating
      if (thumbnails.has(fileKey) || generatingRef.current.has(fileKey)) {
        return
      }

      // Mark as generating
      generatingRef.current.add(fileKey)

      // Generate thumbnail immediately (no loading state)
      generatePDFThumbnail(file, {
        width: 300,
        height: 400,
        quality: 0.85,
      })
        .then((thumbnail) => {
          setThumbnails((prev) => {
            const newMap = new Map(prev)
            newMap.set(fileKey, thumbnail)
            return newMap
          })
          generatingRef.current.delete(fileKey)
        })
        .catch((error) => {
          console.error(`Failed to generate thumbnail for ${file.name}:`, error)
          generatingRef.current.delete(fileKey)
        })
    })
  }, [files, thumbnails])

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (draggedIndex === null || draggedIndex === index) return
    setDragOverIndex(index)
  }

  const handleDragLeave = () => {
    setDragOverIndex(null)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === dropIndex) return

    const newFiles = [...files]
    const [draggedFile] = newFiles.splice(draggedIndex, 1)
    newFiles.splice(dropIndex, 0, draggedFile)

    // No need to remap thumbnails - they're keyed by file properties
    onReorder(newFiles)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const canAddMore = files.length < maxFiles

  return (
    <div className="space-y-4">
      {/* Info Banner with Add More Button */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 p-4 rounded-2xl bg-[#a2e435]/10 border border-[#a2e435]/20">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-[#1a3a2e]/60 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
            <p className="text-sm text-[#1a3a2e]/70 leading-relaxed">
              To change the order of your PDFs, drag and drop the files as you want.
            </p>
          </div>
        </div>

        {/* Add More Files Button */}
        {onAddMore && (
          <button
            onClick={onAddMore}
            disabled={!canAddMore}
            className={cn(
              'flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200',
              canAddMore
                ? 'bg-[#a2e435] text-[#1a3a2e] hover:bg-[#8bc91f] hover:shadow-lg hover:-translate-y-0.5'
                : 'bg-[#1a3a2e]/10 text-[#1a3a2e]/40 cursor-not-allowed'
            )}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            <span>Add More</span>
            <span className="text-xs opacity-70">
              ({files.length}/{maxFiles})
            </span>
          </button>
        )}
      </div>

      {/* Framer/Figma-Inspired Premium Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {files.map((file, index) => {
          const fileKey = getFileKey(file)
          const thumbnail = thumbnails.get(fileKey)
          
          return (
            <div
              key={fileKey}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={cn(
                'group relative rounded-3xl bg-white transition-all duration-500 cursor-move',
                'border border-[#1a3a2e]/[0.06]',
                draggedIndex === index && 'opacity-40 scale-[0.97] rotate-1',
                dragOverIndex === index &&
                  draggedIndex !== index &&
                  'ring-[3px] ring-[#a2e435] ring-offset-4 ring-offset-[#F0E491] scale-[1.03] shadow-2xl shadow-[#a2e435]/25',
                dragOverIndex !== index &&
                  draggedIndex !== index &&
                  'hover:shadow-2xl hover:shadow-black/[0.08] hover:-translate-y-2 hover:border-[#1a3a2e]/[0.12]'
              )}
            >
              {/* Main Card Content */}
              <div className="relative">
                {/* Premium Thumbnail Container - Taller, More Space */}
                <div className="relative aspect-[3/4] rounded-t-3xl overflow-hidden bg-gradient-to-br from-[#fafafa] via-white to-[#f5f5f5]">
                  {/* Thumbnail Image */}
                  {thumbnail ? (
                    <div className="relative w-full h-full">
                      <img
                        src={thumbnail}
                        alt={`${file.name} preview`}
                        className="w-full h-full object-cover"
                        draggable={false}
                      />
                      {/* Subtle Inner Shadow for Depth */}
                      <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.03)] pointer-events-none" />
                    </div>
                  ) : (
                    // Beautiful Placeholder
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <div className="text-center space-y-4">
                        {/* Animated Document Icon */}
                        <div className="relative w-20 h-24 mx-auto">
                          <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a2e]/[0.04] to-[#1a3a2e]/[0.08] rounded-2xl transform rotate-3" />
                          <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a2e]/[0.06] to-[#1a3a2e]/[0.12] rounded-2xl" />
                          <svg
                            className="absolute inset-0 w-full h-full text-[#1a3a2e]/[0.15] p-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
                            <path d="M14 2v6h6" />
                            <path d="M10 13h4M10 17h4" stroke="white" strokeWidth="1" />
                          </svg>
                        </div>
                        {/* PDF Badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-[11px] font-bold rounded-full shadow-lg shadow-red-500/25">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                          </svg>
                          PDF
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Hover Gradient Overlay - Framer Style */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                  {/* Floating Order Badge - Top Left */}
                  <div className="absolute top-4 left-4 z-20">
                    <div className="relative">
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-[#a2e435] blur-xl opacity-40 scale-150" />
                      {/* Badge */}
                      <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-[#1a3a2e] to-[#0d1f17] text-white text-sm font-bold flex items-center justify-center shadow-2xl shadow-black/40 border border-white/10">
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Remove Button - Top Right, Elegant Hover */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemove(index)
                    }}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-xl text-[#1a3a2e]/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center hover:bg-red-500 hover:text-white shadow-xl shadow-black/10 hover:shadow-red-500/30 hover:scale-110 border border-[#1a3a2e]/5"
                    aria-label="Remove file"
                  >
                    <svg
                      className="w-4.5 h-4.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>

                  {/* Drag Indicator - Bottom, Glassmorphism */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 backdrop-blur-xl shadow-2xl shadow-black/20 border border-white/40">
                      <svg
                        className="w-4 h-4 text-[#1a3a2e]/40"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z" />
                      </svg>
                      <span className="text-xs font-semibold text-[#1a3a2e]/60 tracking-wide">
                        DRAG TO REORDER
                      </span>
                    </div>
                  </div>
                </div>

                {/* File Info Section - Spacious & Clean */}
                <div className="p-5 space-y-3">
                  {/* File Name */}
                  <h3
                    className="text-sm font-semibold text-[#1a3a2e] truncate leading-tight tracking-tight"
                    title={file.name}
                  >
                    {file.name}
                  </h3>
                  
                  {/* Meta Info Row */}
                  <div className="flex items-center justify-between">
                    {/* File Size */}
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#a2e435]" />
                      <span className="text-xs font-medium text-[#1a3a2e]/50">
                        {formatBytes(file.size)}
                      </span>
                    </div>
                    
                    {/* PDF Type Badge */}
                    <div className="px-2.5 py-1 rounded-lg bg-[#a2e435]/10 border border-[#a2e435]/20">
                      <span className="text-[10px] font-bold text-[#1a3a2e]/60 tracking-wider">
                        PDF
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Drag Overlay - Premium */}
              {draggedIndex === index && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#a2e435]/30 via-[#a2e435]/20 to-transparent backdrop-blur-md rounded-3xl flex items-center justify-center z-30 border-2 border-[#a2e435]/50">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-white/95 backdrop-blur-xl flex items-center justify-center shadow-2xl">
                      <svg
                        className="w-8 h-8 text-[#a2e435] animate-bounce"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                        />
                      </svg>
                    </div>
                    <p className="text-sm font-bold text-[#1a3a2e] tracking-wide">
                      MOVING...
                    </p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
