'use client'

import { useState } from 'react'
import { FileUpload } from './file-upload'
import { PillButton } from '@/components/ui/pill-button'
import { formatBytes } from '@/lib/utils'
import type { ToolType } from '@/types'

interface ToolWorkspaceProps {
  toolType: ToolType
  accept: string[]
  maxSize: number
  maxFiles?: number
  settingsPanel?: React.ReactNode
}

type WorkspaceState = 'upload' | 'processing' | 'complete' | 'error'

export function ToolWorkspace({
  toolType,
  accept,
  maxSize,
  maxFiles = 1,
  settingsPanel,
}: ToolWorkspaceProps) {
  const [state, setState] = useState<WorkspaceState>('upload')
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string>('')
  const [progress, setProgress] = useState(0)
  const [outputUrl, setOutputUrl] = useState<string>('')

  const handleFilesSelected = (selectedFiles: File[]) => {
    setFiles(selectedFiles)
    setError('')
  }

  const handleError = (err: { type: string; message: string }) => {
    setError(err.message)
  }

  const handleProcess = async () => {
    if (files.length === 0) return

    setState('processing')
    setProgress(0)

    // Simulate processing (in real app, this would call the API)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setState('complete')
          setOutputUrl('/api/download/example.pdf')
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const handleReset = () => {
    setState('upload')
    setFiles([])
    setError('')
    setProgress(0)
    setOutputUrl('')
  }

  const copyLink = () => {
    if (outputUrl) {
      navigator.clipboard.writeText(window.location.origin + outputUrl)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Workspace */}
      <div className="lg:col-span-2 space-y-6">
        {state === 'upload' && (
          <>
            <FileUpload
              accept={accept}
              maxSize={maxSize}
              maxFiles={maxFiles}
              onFilesSelected={handleFilesSelected}
              onError={handleError}
            />

            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                <p className="font-ui text-sm text-red-800">{error}</p>
              </div>
            )}

            {files.length > 0 && (
              <div className="flex justify-center">
                <PillButton variant="primary" size="lg" onClick={handleProcess}>
                  Process {files.length} file{files.length > 1 ? 's' : ''}
                </PillButton>
              </div>
            )}
          </>
        )}

        {state === 'processing' && (
          <div className="p-12 rounded-2xl bg-white/40 border border-border-light">
            <div className="space-y-6">
              {/* Step Indicator */}
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold">
                    1
                  </div>
                  <span className="font-ui text-sm text-text-secondary">Uploading</span>
                </div>
                <div className="w-12 h-0.5 bg-border-light" />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold animate-pulse">
                    2
                  </div>
                  <span className="font-ui text-sm font-medium text-deep-green">Processing</span>
                </div>
                <div className="w-12 h-0.5 bg-border-light" />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-border-light text-text-muted flex items-center justify-center text-sm font-semibold">
                    3
                  </div>
                  <span className="font-ui text-sm text-text-muted">Complete</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-sm text-text-secondary">Processing your file...</span>
                  <span className="font-ui text-sm font-medium text-deep-green">{progress}%</span>
                </div>
                <div className="h-3 bg-border-light rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Cancel Button */}
              <div className="flex justify-center">
                <PillButton variant="ghost" size="sm" onClick={handleReset}>
                  Cancel
                </PillButton>
              </div>
            </div>
          </div>
        )}

        {state === 'complete' && (
          <div className="p-12 rounded-2xl bg-white/40 border border-border-light text-center space-y-6">
            {/* Success Icon */}
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold text-deep-green mb-2">
                Processing Complete!
              </h3>
              <p className="font-ui text-text-secondary">
                Your file is ready for download
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <PillButton variant="primary" size="lg" onClick={() => window.open(outputUrl)}>
                Download File
              </PillButton>
              <PillButton variant="ghost" size="lg" onClick={copyLink}>
                Copy Link
              </PillButton>
            </div>

            <div className="pt-4">
              <PillButton variant="secondary" size="md" onClick={handleReset}>
                Process Another File
              </PillButton>
            </div>

            {/* Auto-delete Notice */}
            <p className="font-ui text-xs text-text-muted">
              This file will be automatically deleted after 24 hours
            </p>
          </div>
        )}
      </div>

      {/* Settings Panel */}
      {settingsPanel && (
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 rounded-2xl bg-white/40 border border-border-light">
            <h3 className="font-heading text-lg font-semibold text-deep-green mb-4">
              Settings
            </h3>
            {settingsPanel}
          </div>
        </div>
      )}
    </div>
  )
}
