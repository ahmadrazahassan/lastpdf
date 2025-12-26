import { useState, useCallback } from 'react'

interface CompressionStatus {
  jobId: string
  status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error'
  progress: number
  message: string
  originalSize?: number
  compressedSize?: number
  compressionRatio?: number
  downloadUrl?: string
  error?: string
}

export function usePdfCompression() {
  const [status, setStatus] = useState<CompressionStatus>({
    jobId: '',
    status: 'idle',
    progress: 0,
    message: '',
  })

  const compress = useCallback(async (files: File[], quality: string = 'balanced') => {
    try {
      // Reset status
      setStatus({
        jobId: '',
        status: 'uploading',
        progress: 0,
        message: 'Uploading files...',
      })

      // Create form data
      const formData = new FormData()
      files.forEach(file => formData.append('files', file))
      formData.append('quality', quality)

      // Upload files
      const uploadResponse = await fetch('/api/compress', {
        method: 'POST',
        body: formData,
      })

      if (!uploadResponse.ok) {
        throw new Error('Upload failed')
      }

      const { jobId } = await uploadResponse.json()

      setStatus(prev => ({
        ...prev,
        jobId,
        status: 'processing',
        progress: 10,
        message: 'Processing...',
      }))

      // Poll for status
      const pollInterval = setInterval(async () => {
        try {
          const statusResponse = await fetch(`/api/compress?jobId=${jobId}`)
          
          if (!statusResponse.ok) {
            throw new Error('Status check failed')
          }

          const statusData = await statusResponse.json()

          setStatus({
            jobId,
            status: statusData.status,
            progress: statusData.progress,
            message: statusData.message,
            originalSize: statusData.originalSize,
            compressedSize: statusData.compressedSize,
            compressionRatio: statusData.compressionRatio,
            downloadUrl: statusData.downloadUrl,
          })

          // Stop polling if complete or error
          if (statusData.status === 'complete' || statusData.status === 'error') {
            clearInterval(pollInterval)
          }
        } catch (error) {
          clearInterval(pollInterval)
          setStatus(prev => ({
            ...prev,
            status: 'error',
            message: 'Failed to check status',
            error: error instanceof Error ? error.message : 'Unknown error',
          }))
        }
      }, 1000) // Poll every second

      // Cleanup on unmount
      return () => clearInterval(pollInterval)
    } catch (error) {
      setStatus({
        jobId: '',
        status: 'error',
        progress: 0,
        message: 'Compression failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }, [])

  const download = useCallback(async () => {
    if (!status.downloadUrl) return

    try {
      const response = await fetch(status.downloadUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'compressed-pdfs.zip'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }, [status.downloadUrl])

  const reset = useCallback(() => {
    setStatus({
      jobId: '',
      status: 'idle',
      progress: 0,
      message: '',
    })
  }, [])

  return {
    status,
    compress,
    download,
    reset,
  }
}
