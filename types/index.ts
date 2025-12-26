export type ToolType =
  | 'merge'
  | 'split'
  | 'compress'
  | 'pdf-to-word'
  | 'word-to-pdf'
  | 'pdf-to-ppt'
  | 'ppt-to-pdf'
  | 'pdf-to-excel'
  | 'excel-to-pdf'
  | 'edit'
  | 'pdf-to-jpg'
  | 'jpg-to-pdf'

export type JobStatus = 'queued' | 'processing' | 'done' | 'failed' | 'cancelled'

export type UserTier = 'free' | 'pro' | 'team'

export interface User {
  id: string
  email: string
  tier: UserTier
  createdAt: Date
}

export interface Job {
  id: string
  tool: ToolType
  status: JobStatus
  inputFiles: FileReference[]
  outputFiles: FileReference[]
  settings: Record<string, any>
  progress: number
  error?: string
  createdAt: Date
  startedAt?: Date
  completedAt?: Date
  userId?: string
}

export interface FileReference {
  id: string
  filename: string
  size: number
  mimeType: string
}

export interface CompressSettings {
  preset: 'balanced' | 'smallest' | 'best-quality'
}

export interface SplitSettings {
  mode: 'by-range' | 'extract-pages'
  ranges?: PageRange[]
  pages?: number[]
}

export interface PageRange {
  start: number
  end: number
}

export interface MergeSettings {
  order: string[]
}

export interface PDFToJPGSettings {
  quality: number
  pages?: number[]
}

export interface JPGToPDFSettings {
  preserveAspectRatio: boolean
  pageSize?: 'A4' | 'letter' | 'original'
}

export type EditOperation =
  | { type: 'reorder'; pages: number[] }
  | { type: 'rotate'; page: number; degrees: 90 | 180 | 270 }
  | { type: 'delete'; pages: number[] }
  | { type: 'add-text'; page: number; text: string; x: number; y: number; fontSize: number }
  | {
      type: 'add-shape'
      page: number
      shape: 'rectangle' | 'circle'
      x: number
      y: number
      width: number
      height: number
    }
  | {
      type: 'watermark'
      text: string
      opacity: number
      position: 'center' | 'top-right' | 'bottom-right'
    }
  | { type: 'metadata'; title?: string; author?: string; subject?: string }

export interface ToolInfo {
  id: ToolType
  name: string
  description: string
  icon: string
  category: 'convert' | 'organize' | 'optimize' | 'edit' | 'images'
  href: string
}
