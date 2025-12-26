'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { FileUpload } from './file-upload'
import { PillButton } from '@/components/ui/pill-button'
import { TOOLS, FILE_SIZE_LIMITS } from '@/lib/constants'
import type { ToolType } from '@/types'
import { cn, formatBytes } from '@/lib/utils'
import * as toolConfigs from './configs/tool-configs'
import { useSupabaseUser } from '@/hooks/use-supabase-user'

type WorkspaceState = 'idle' | 'upload' | 'processing' | 'complete' | 'error'

// Simple decryption text animation component
function DecryptedText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayText, setDisplayText] = useState('')
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  
  useEffect(() => {
    let iteration = 0
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return text[index]
            }
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join('')
      )
      
      if (iteration >= text.length) {
        clearInterval(interval)
      }
      
      iteration += 1 / 3
    }, 30)
    
    return () => clearInterval(interval)
  }, [text])
  
  return <span>{displayText}</span>
}

// Tool icons - consistent with homepage
const getToolIcon = (toolId: string, size = 'w-5 h-5') => {
  const icons: Record<string, JSX.Element> = {
    merge: (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-.98.626-1.813 1.5-2.122" />
      </svg>
    ),
    split: (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    compress: (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    'pdf-to-word': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    'word-to-pdf': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    'pdf-to-ppt': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    'ppt-to-pdf': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
    'pdf-to-excel': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125" />
      </svg>
    ),
    'excel-to-pdf': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125" />
      </svg>
    ),
    edit: (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
    'pdf-to-jpg': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    'jpg-to-pdf': (
      <svg className={size} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
  }
  return icons[toolId] || icons.merge
}


// Modern clean tool card
function ToolCard({ 
  tool, 
  index, 
  onSelect, 
  isPopular 
}: { 
  tool: typeof TOOLS[0]
  index: number
  onSelect: (id: ToolType) => void
  isPopular: boolean
}) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      ref={cardRef}
      onClick={() => onSelect(tool.id)}
      className={cn(
        'group relative bg-[#a2e435] rounded-3xl p-6 text-left transition-all duration-300 border border-[#1a3a2e]/5',
        'hover:border-[#1a3a2e]/15 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-0.5',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-2 -right-2 px-3 py-1 bg-[#1a3a2e] text-white text-[9px] font-bold uppercase tracking-widest rounded-full">
          Popular
        </div>
      )}

      {/* Icon - No Background */}
      <div className="mb-4 text-[#1a3a2e]/80 group-hover:text-[#1a3a2e] transition-colors duration-300">
        {getToolIcon(tool.id, 'w-6 h-6')}
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold text-[#1a3a2e] mb-1.5 group-hover:text-[#1a3a2e] transition-colors">
        {tool.name}
      </h3>
      <p className="text-[#1a3a2e]/60 text-sm leading-relaxed group-hover:text-[#1a3a2e]/70 transition-colors">
        {tool.description}
      </p>

      {/* Arrow Indicator */}
      <div className="mt-4 flex items-center gap-1.5 text-[#1a3a2e]/40 group-hover:text-[#1a3a2e]/60 group-hover:gap-2 transition-all duration-300">
        <span className="text-xs font-medium">Open</span>
        <svg 
          className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>
    </button>
  )
}

// Ultra-modern unique settings components
function SegmentedControl({ options, value, onChange }: { 
  options: { value: string; label: string; description?: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'group w-full px-4 py-3.5 rounded-2xl text-left transition-all duration-200 relative',
            value === opt.value
              ? 'bg-[#1a3a2e] text-white'
              : 'bg-white/40 text-[#1a3a2e] hover:bg-white/60 border border-[#1a3a2e]/5'
          )}
        >
          <div className="flex items-start gap-3 relative z-10">
            <div className={cn(
              'w-1 h-full absolute left-0 top-0 bottom-0 rounded-l-2xl transition-all',
              value === opt.value ? 'bg-[#a2e435]' : 'bg-transparent'
            )} />
            <div className="flex-1 pl-3">
              <div className={cn(
                'font-medium text-sm',
                value === opt.value ? 'text-white' : 'text-[#1a3a2e]'
              )}>
                {opt.label}
              </div>
              {opt.description && (
                <div className={cn(
                  'text-xs mt-0.5',
                  value === opt.value ? 'text-white/60' : 'text-[#1a3a2e]/40'
                )}>
                  {opt.description}
                </div>
              )}
            </div>
            {value === opt.value && (
              <div className="w-1.5 h-1.5 rounded-full bg-[#a2e435] flex-shrink-0 mt-1.5" />
            )}
          </div>
        </button>
      ))}
    </div>
  )
}

function Toggle({ label, description, checked, onChange }: { 
  label: string; description?: string; checked: boolean; onChange: (v: boolean) => void 
}) {
  return (
    <button 
      onClick={() => onChange(!checked)} 
      className={cn(
        'w-full px-4 py-3.5 rounded-2xl text-left transition-all duration-200 group relative',
        checked 
          ? 'bg-[#1a3a2e] text-white' 
          : 'bg-white/40 text-[#1a3a2e] hover:bg-white/60 border border-[#1a3a2e]/5'
      )}
    >
      <div className={cn(
        'w-1 h-full absolute left-0 top-0 bottom-0 rounded-l-2xl transition-all',
        checked ? 'bg-[#a2e435]' : 'bg-transparent'
      )} />
      <div className="flex items-center justify-between gap-4 pl-3">
        <div className="flex-1 min-w-0">
          <div className={cn(
            'font-medium text-sm',
            checked ? 'text-white' : 'text-[#1a3a2e]'
          )}>
            {label}
          </div>
          {description && (
            <div className={cn(
              'text-xs mt-0.5',
              checked ? 'text-white/60' : 'text-[#1a3a2e]/40'
            )}>
              {description}
            </div>
          )}
        </div>
        <div className={cn(
          'relative w-10 h-5 rounded-full transition-all duration-200 flex-shrink-0',
          checked ? 'bg-[#a2e435]' : 'bg-[#1a3a2e]/10'
        )}>
          <div className={cn(
            'absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200',
            checked 
              ? 'right-0.5 bg-[#1a3a2e]' 
              : 'left-0.5 bg-white'
          )} />
        </div>
      </div>
    </button>
  )
}

function Slider({ label, value, onChange, min = 0, max = 100, unit = '' }: {
  label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; unit?: string
}) {
  const percentage = ((value - min) / (max - min)) * 100
  
  return (
    <div className="space-y-3 p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-[#1a3a2e]">{label}</span>
        <div className="px-2.5 py-1 rounded-full bg-[#1a3a2e] text-white text-xs font-semibold">
          {value}{unit}
        </div>
      </div>
      <div className="relative pt-1">
        <input 
          type="range" 
          min={min} 
          max={max} 
          value={value} 
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-[#1a3a2e]/10 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{ 
            background: `linear-gradient(to right, #1a3a2e ${percentage}%, rgba(26,58,46,0.1) ${percentage}%)` 
          }}
        />
      </div>
    </div>
  )
}


export function UnifiedToolsWorkspace() {
  const searchParams = useSearchParams()
  const { user } = useSupabaseUser() // Track current user
  const [selectedTool, setSelectedTool] = useState<ToolType | null>(null)
  const [state, setState] = useState<WorkspaceState>('idle')
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string>('')
  const [progress, setProgress] = useState(0)
  const [activeCategory, setActiveCategory] = useState('all')
  const [mounted, setMounted] = useState(false)
  const [compressionStats, setCompressionStats] = useState<{
    originalSize: number
    compressedSize: number
    compressionRatio: number
  } | null>(null)
  
  // Settings
  const [compressQuality, setCompressQuality] = useState('balanced')
  const [splitMode, setSplitMode] = useState('extract')
  const [preserveFormatting, setPreserveFormatting] = useState(true)
  const [useOCR, setUseOCR] = useState(false)
  const [imageQuality, setImageQuality] = useState(300)
  const [detectTables, setDetectTables] = useState(true)

  useEffect(() => { setMounted(true) }, [])

  // Log user status for debugging
  useEffect(() => {
    if (user) {
      console.log('✅ User authenticated:', user.email)
    } else {
      console.log('👤 Anonymous user')
    }
  }, [user])

  const categories = [
    { id: 'all', label: 'All Tools' },
    { id: 'convert', label: 'Convert' },
    { id: 'organize', label: 'Organize' },
    { id: 'optimize', label: 'Optimize' },
    { id: 'edit', label: 'Edit' },
    { id: 'images', label: 'Images' },
  ]

  // Handlers for merge PDF features
  const handleFileReorder = (reorderedFiles: File[]) => {
    setFiles(reorderedFiles)
  }

  const handleFileRemove = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAddMore = () => {
    fileInputRef.current?.click()
  }

  const getToolConfig = (toolId: ToolType): toolConfigs.ToolConfigType => {
    const configMap: Record<ToolType, toolConfigs.ToolConfigType> = {
      compress: toolConfigs.compressConfig,
      merge: toolConfigs.mergeConfig,
      split: toolConfigs.splitConfig,
      'pdf-to-word': toolConfigs.pdfToWordConfig,
      'word-to-pdf': toolConfigs.wordToPdfConfig,
      'pdf-to-ppt': toolConfigs.pdfToPptConfig,
      'ppt-to-pdf': toolConfigs.pptToPdfConfig,
      'pdf-to-excel': toolConfigs.pdfToExcelConfig,
      'excel-to-pdf': toolConfigs.excelToPdfConfig,
      edit: toolConfigs.editConfig,
      'pdf-to-jpg': toolConfigs.pdfToJpgConfig,
      'jpg-to-pdf': toolConfigs.jpgToPdfConfig,
    }
    return configMap[toolId]
  }

  const toolConfigsMap: Record<ToolType, toolConfigs.ToolConfigType> = {
    compress: toolConfigs.compressConfig,
    merge: toolConfigs.mergeConfig,
    split: toolConfigs.splitConfig,
    'pdf-to-word': toolConfigs.pdfToWordConfig,
    'word-to-pdf': toolConfigs.wordToPdfConfig,
    'pdf-to-ppt': toolConfigs.pdfToPptConfig,
    'ppt-to-pdf': toolConfigs.pptToPdfConfig,
    'pdf-to-excel': toolConfigs.pdfToExcelConfig,
    'excel-to-pdf': toolConfigs.excelToPdfConfig,
    edit: toolConfigs.editConfig,
    'pdf-to-jpg': toolConfigs.pdfToJpgConfig,
    'jpg-to-pdf': toolConfigs.jpgToPdfConfig,
  }

  const handleBack = () => { setSelectedTool(null); setState('idle'); setFiles([]); setError(''); window.history.pushState({}, '', '/tools') }
  const handleToolSelect = (id: ToolType) => { setSelectedTool(id); setState('upload'); setFiles([]); setError(''); setProgress(0); window.history.pushState({}, '', `/tools?tool=${id}`) }
  const handleProcess = async () => {
    if (!files.length || !selectedTool) return
    
    setState('processing')
    setProgress(0)
    setError('')

    try {
      // Determine API endpoint based on tool
      const apiEndpoint = selectedTool === 'merge' ? '/api/merge' : '/api/compress'
      
      // Only compress and merge tools are implemented
      if (selectedTool === 'compress' || selectedTool === 'merge') {
        // Create FormData
        const formData = new FormData()
        files.forEach(file => formData.append('files', file))
        if (selectedTool === 'compress') {
          formData.append('quality', compressQuality)
        }

        // Smooth progress simulation while uploading
        const uploadProgressInterval = setInterval(() => {
          setProgress(prev => Math.min(prev + 1, 5))
        }, 100)

        // Upload and start processing
        const uploadResponse = await fetch(apiEndpoint, {
          method: 'POST',
          body: formData,
        })

        clearInterval(uploadProgressInterval)
        setProgress(10)

        if (!uploadResponse.ok) {
          const errorData = await uploadResponse.json()
          throw new Error(errorData.error || 'Upload failed')
        }

        const { jobId } = await uploadResponse.json()

        // Smooth progress simulation while waiting for backend
        let simulatedProgress = 10
        const smoothProgressInterval = setInterval(() => {
          setProgress(prev => {
            // Slow down as we approach 90%
            if (prev < 30) return Math.min(prev + 2, 90)
            if (prev < 60) return Math.min(prev + 1, 90)
            if (prev < 85) return Math.min(prev + 0.5, 90)
            return prev
          })
        }, 200)

        // Poll for actual status
        let attempts = 0
        const maxAttempts = 120
        
        const pollStatus = async (): Promise<boolean> => {
          attempts++
          
          if (attempts > maxAttempts) {
            clearInterval(smoothProgressInterval)
            throw new Error('Processing timeout - please try again')
          }

          try {
            const statusResponse = await fetch(`${apiEndpoint}?jobId=${jobId}`)
            
            if (!statusResponse.ok) {
              if (attempts < 5) return false
              clearInterval(smoothProgressInterval)
              throw new Error('Status check failed')
            }

            const statusData = await statusResponse.json()
            
            // Use real progress from backend when available
            if (statusData.progress && statusData.progress > simulatedProgress) {
              simulatedProgress = statusData.progress
              setProgress(statusData.progress)
            }

            if (statusData.status === 'complete') {
              clearInterval(smoothProgressInterval)
              setProgress(100)
              setState('complete')
              ;(window as any).__downloadUrl = statusData.downloadUrl
              
              if (selectedTool === 'compress') {
                setCompressionStats({
                  originalSize: statusData.originalSize,
                  compressedSize: statusData.compressedSize,
                  compressionRatio: statusData.compressionRatio
                })
              } else if (selectedTool === 'merge') {
                setCompressionStats({
                  originalSize: statusData.originalSize,
                  compressedSize: statusData.compressedSize,
                  compressionRatio: 0 // No compression for merge
                })
              }
              return true
            } else if (statusData.status === 'error') {
              clearInterval(smoothProgressInterval)
              throw new Error(statusData.message || 'Processing failed')
            }
            
            return false
          } catch (err) {
            if (attempts < 5) return false
            clearInterval(smoothProgressInterval)
            throw err
          }
        }

        // Poll every 500ms for smoother updates
        const pollInterval = setInterval(async () => {
          try {
            const isDone = await pollStatus()
            if (isDone) {
              clearInterval(pollInterval)
              clearInterval(smoothProgressInterval)
            }
          } catch (err) {
            clearInterval(pollInterval)
            clearInterval(smoothProgressInterval)
            throw err
          }
        }, 500)

      } else {
        // Other tools not implemented yet - simulate
        const interval = setInterval(() => {
          setProgress(p => {
            if (p >= 100) {
              clearInterval(interval)
              setState('complete')
              return 100
            }
            return p + 10
          })
        }, 300)
      }
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Processing failed')
      console.error('Processing error:', err)
    }
  }

  useEffect(() => {
    const t = searchParams.get('tool') as ToolType | null
    if (t && TOOLS.some(x => x.id === t)) { setSelectedTool(t); setState('upload') }
  }, [])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape' && selectedTool) handleBack() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [selectedTool])

  const currentTool = selectedTool ? TOOLS.find(t => t.id === selectedTool) : null
  const currentConfig = selectedTool ? toolConfigsMap[selectedTool] : null
  const filteredTools = TOOLS.filter(t => activeCategory === 'all' || t.category === activeCategory)
  const popularTools = ['merge', 'compress', 'pdf-to-word']


  return (
    <div className="min-h-[600px]">
      {/* TOOLS SELECTION VIEW */}
      {!selectedTool && (
        <div>
          {/* Modern Clean Header */}
          <div className={cn(
            'mb-12 transition-all duration-700',
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1a3a2e] mb-3">
              PDF Tools
            </h1>
            <p className="text-lg text-[#1a3a2e]/60 max-w-2xl">
              Professional PDF tools for every need. Fast, secure, and easy to use.
            </p>
          </div>

          {/* Clean Category Pills */}
          <div className={cn(
            'flex flex-wrap gap-2 mb-10 transition-all duration-700 delay-100',
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  activeCategory === cat.id
                    ? 'bg-[#1a3a2e] text-white'
                    : 'bg-white text-[#1a3a2e]/70 hover:bg-[#1a3a2e]/5 hover:text-[#1a3a2e] border border-[#1a3a2e]/10'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Modern Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool, i) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={i}
                onSelect={handleToolSelect}
                isPopular={popularTools.includes(tool.id)}
              />
            ))}
          </div>

          {/* Clean Footer Note */}
          <div className={cn(
            'mt-12 text-center transition-all duration-700 delay-300',
            mounted ? 'opacity-100' : 'opacity-0'
          )}>
            <p className="text-sm text-[#1a3a2e]/40">
              Files are automatically deleted after 24 hours
            </p>
          </div>
        </div>
      )}


      {/* TOOL WORKSPACE VIEW */}
      {selectedTool && currentTool && currentConfig && (
        <div className="animate-fadeIn">
          {/* Back & Header */}
          <div className="mb-8">
            <button onClick={handleBack} className="group flex items-center gap-2 text-[#1a3a2e]/60 hover:text-[#1a3a2e] transition-colors mb-6">
              <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm font-medium">Back to tools</span>
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#a2e435] flex items-center justify-center flex-shrink-0 animate-slideUp" style={{ animationDelay: '100ms' }}>
                <div className="text-[#1a3a2e]">
                  {getToolIcon(currentTool.id, 'w-7 h-7')}
                </div>
              </div>
              <div className="animate-slideUp" style={{ animationDelay: '200ms' }}>
                {/* Premium Typography - Bold/Light Contrast */}
                <h1 className="text-5xl leading-tight tracking-tight">
                  <span className="font-black text-[#1a3a2e]">
                    {currentTool.name.split(' ')[0]}
                  </span>
                  {currentTool.name.split(' ').length > 1 && (
                    <span className="font-light text-[#1a3a2e]/30 ml-2">
                      {currentTool.name.split(' ').slice(1).join(' ')}
                    </span>
                  )}
                </h1>
                <p className="text-[#1a3a2e]/50 text-sm mt-2 font-medium tracking-wide">
                  {currentTool.description}
                </p>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upload Area */}
            <div className="lg:col-span-2 space-y-5">
              {state === 'upload' && (
                <>
                  {/* Hide FileUpload for merge tool when files are selected */}
                  {!(selectedTool === 'merge' && files.length > 0) && (
                    <FileUpload
                      accept={currentConfig.accept}
                      maxSize={FILE_SIZE_LIMITS.free}
                      maxFiles={currentConfig.maxFiles}
                      onFilesSelected={(f) => { setFiles(f); setError('') }}
                      onError={(e) => setError(e.message)}
                    />
                  )}
                  
                  {/* Hidden file input for "Add More" button in merge tool */}
                  {selectedTool === 'merge' && files.length > 0 && (
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={currentConfig.accept.join(',')}
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const newFiles = Array.from(e.target.files || [])
                        if (newFiles.length > 0) {
                          const totalFiles = files.length + newFiles.length
                          if (totalFiles <= currentConfig.maxFiles) {
                            setFiles([...files, ...newFiles])
                          } else {
                            setError(`Maximum ${currentConfig.maxFiles} files allowed`)
                          }
                        }
                        e.target.value = '' // Reset input
                      }}
                    />
                  )}
                  {error && <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}
                  {files.length > 0 && (
                    <div className="space-y-4">
                      {/* Use custom file list for merge tool, otherwise show default summary */}
                      {selectedTool === 'merge' && currentConfig.customFileList ? (
                        currentConfig.customFileList({
                          files,
                          onReorder: handleFileReorder,
                          onRemove: handleFileRemove,
                          onAddMore: handleAddMore,
                          maxFiles: currentConfig.maxFiles,
                        })
                      ) : (
                        <div className="p-4 rounded-2xl bg-white/50 border border-[#1a3a2e]/10 flex justify-between items-center">
                          <div>
                            <span className="font-semibold text-[#1a3a2e]">{files.length} file{files.length > 1 ? 's' : ''} selected</span>
                            <span className="text-[#1a3a2e]/50 text-sm ml-2">• {formatBytes(files.reduce((a, f) => a + f.size, 0))}</span>
                          </div>
                        </div>
                      )}
                      <div className="flex justify-center pt-2">
                        <button
                          onClick={handleProcess}
                          className="group px-7 py-3 rounded-full bg-[#1a3a2e] text-white font-medium text-sm transition-all duration-200 flex items-center gap-2"
                        >
                          <span>Process {files.length > 1 ? 'Files' : 'File'}</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {state === 'processing' && (
                <div className="p-12 rounded-2xl bg-white/50 border border-[#1a3a2e]/10 text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(26,58,46,0.08)" strokeWidth="8" />
                      <circle cx="50" cy="50" r="42" fill="none" stroke="#1a3a2e" strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 42}`} strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
                        strokeLinecap="round" className="transition-all duration-300" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-[#1a3a2e]">{progress}%</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1a3a2e] mb-1">Processing</h3>
                  <div className="text-[#1a3a2e]/50 text-sm">
                    <DecryptedText text="Optimizing your file..." delay={0} />
                  </div>
                </div>
              )}

              {state === 'complete' && (
                <div className="rounded-3xl bg-white/50 border border-[#1a3a2e]/10 overflow-hidden">
                  {/* Success Header */}
                  <div className="p-8 text-center border-b border-[#1a3a2e]/10">
                    <div className="w-14 h-14 rounded-full bg-[#a2e435] flex items-center justify-center mx-auto mb-4 animate-slideUp">
                      <svg className="w-7 h-7 text-[#1a3a2e]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-[#1a3a2e] mb-1 animate-slideUp" style={{ animationDelay: '100ms' }}>
                      Processing Complete
                    </h3>
                    <p className="text-[#1a3a2e]/60 text-sm animate-slideUp" style={{ animationDelay: '200ms' }}>
                      Your {files.length > 1 ? 'files are' : 'file is'} ready
                    </p>
                  </div>

                  {/* 2-Column Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
                    {/* Left Column - File Info */}
                    <div className="space-y-4 animate-slideUp" style={{ animationDelay: '300ms' }}>
                      <div>
                        <h4 className="text-xs font-semibold text-[#1a3a2e]/50 uppercase tracking-wider mb-3">File Details</h4>
                        <div className="space-y-2">
                          {files.map((file, idx) => (
                            <div 
                              key={idx} 
                              className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 border border-[#1a3a2e]/5 animate-slideUp"
                              style={{ animationDelay: `${400 + idx * 100}ms` }}
                            >
                              <div className="text-[#1a3a2e]/60">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#1a3a2e] truncate">{file.name}</p>
                                <p className="text-xs text-[#1a3a2e]/50">{formatBytes(file.size)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Compression Stats */}
                      {compressionStats && (
                        <div className="animate-slideUp" style={{ animationDelay: `${500 + files.length * 100}ms` }}>
                          <h4 className="text-xs font-semibold text-[#1a3a2e]/50 uppercase tracking-wider mb-3">Compression Results</h4>
                          
                          {/* Modern Stats Display */}
                          <div className="relative p-5 rounded-2xl bg-white/60 border border-[#1a3a2e]/5 overflow-hidden">
                            {/* Background Accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#a2e435]/5 rounded-full blur-3xl" />
                            
                            <div className="relative space-y-4">
                              {/* Size Comparison */}
                              <div className="flex items-center gap-4">
                                <div className="flex-1">
                                  <div className="text-xs text-[#1a3a2e]/50 mb-1">Original</div>
                                  <div className="text-xl font-bold text-[#1a3a2e]">
                                    {(compressionStats.originalSize / 1024 / 1024).toFixed(2)}
                                    <span className="text-sm font-normal text-[#1a3a2e]/50 ml-1">MB</span>
                                  </div>
                                </div>
                                
                                <div className="flex items-center justify-center">
                                  <svg className="w-5 h-5 text-[#1a3a2e]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                  </svg>
                                </div>
                                
                                <div className="flex-1 text-right">
                                  <div className="text-xs text-[#1a3a2e]/50 mb-1">Compressed</div>
                                  <div className="text-xl font-bold text-[#a2e435]">
                                    {(compressionStats.compressedSize / 1024 / 1024).toFixed(2)}
                                    <span className="text-sm font-normal text-[#1a3a2e]/50 ml-1">MB</span>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Visual Progress Bar */}
                              <div className="space-y-2">
                                <div className="h-2 bg-[#1a3a2e]/5 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-[#a2e435] rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${100 - compressionStats.compressionRatio}%` }}
                                  />
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-[#1a3a2e]/40">Size reduced by</span>
                                  <span className="font-bold text-[#a2e435]">{compressionStats.compressionRatio}%</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column - Actions */}
                    <div className="space-y-4 animate-slideUp" style={{ animationDelay: '400ms' }}>
                      <div>
                        <h4 className="text-xs font-semibold text-[#1a3a2e]/50 uppercase tracking-wider mb-3">Download Options</h4>
                        <div className="space-y-3">
                          <button
                            onClick={() => {
                              const downloadUrl = (window as any).__downloadUrl
                              if (downloadUrl) {
                                window.location.href = downloadUrl
                              } else {
                                alert('Download URL not available')
                              }
                            }}
                            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#1a3a2e] text-white font-medium text-sm transition-all duration-200 hover:bg-[#1a3a2e]/90"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span>Download {files.length > 1 ? 'ZIP File' : 'File'}</span>
                          </button>

                          <button
                            onClick={() => { 
                              setState('upload'); 
                              setFiles([]); 
                              setProgress(0); 
                              setCompressionStats(null); 
                              delete (window as any).__downloadUrl 
                            }}
                            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/60 text-[#1a3a2e] font-medium text-sm border border-[#1a3a2e]/10 transition-all duration-200 hover:bg-white/80"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span>Process Another File</span>
                          </button>
                        </div>
                      </div>

                      {/* Info Box */}
                      <div className="p-4 rounded-2xl bg-white/60 border border-[#1a3a2e]/5">
                        <div className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-[#1a3a2e]/40 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-[#1a3a2e] mb-1">Auto-Delete Notice</p>
                            <p className="text-xs text-[#1a3a2e]/60 leading-relaxed">
                              Your file will be automatically deleted from our servers after 24 hours for security.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {state === 'error' && (
                <div className="p-12 rounded-2xl bg-red-50/80 border border-red-200 text-center">
                  <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-red-900 mb-2">Error</h3>
                  <p className="text-red-700 mb-6 text-sm">{error || 'Something went wrong'}</p>
                  <button
                    onClick={() => { setState('upload'); setFiles([]); setProgress(0); setError('') }}
                    className="px-7 py-3 rounded-full bg-red-600 text-white font-medium text-sm transition-all duration-200"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-5 rounded-3xl bg-white/50 border border-[#1a3a2e]/10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-4 bg-[#a2e435] rounded-full" />
                  <h3 className="font-semibold text-[#1a3a2e] text-sm">Settings</h3>
                </div>
                {currentConfig.settingsPanel({
                  compressQuality,
                  setCompressQuality,
                  splitMode,
                  setSplitMode,
                  preserveFormatting,
                  setPreserveFormatting,
                  useOCR,
                  setUseOCR,
                  imageQuality,
                  setImageQuality,
                  detectTables,
                  setDetectTables,
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
