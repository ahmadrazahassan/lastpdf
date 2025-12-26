import type { ToolInfo } from '@/types'
import { 
  FileStack, 
  Scissors, 
  Archive, 
  FileText, 
  File, 
  Presentation, 
  BarChart3, 
  Table2, 
  PenTool, 
  Image, 
  Images 
} from 'lucide-react'

// Tool Icons using lucide-react
export const ToolIcons: Record<string, JSX.Element> = {
  merge: <FileStack className="w-full h-full" strokeWidth={1.5} />,
  split: <Scissors className="w-full h-full" strokeWidth={1.5} />,
  compress: <Archive className="w-full h-full" strokeWidth={1.5} />,
  'pdf-to-word': <FileText className="w-full h-full" strokeWidth={1.5} />,
  'word-to-pdf': <File className="w-full h-full" strokeWidth={1.5} />,
  'pdf-to-ppt': <Presentation className="w-full h-full" strokeWidth={1.5} />,
  'ppt-to-pdf': <Presentation className="w-full h-full" strokeWidth={1.5} />,
  'pdf-to-excel': <Table2 className="w-full h-full" strokeWidth={1.5} />,
  'excel-to-pdf': <BarChart3 className="w-full h-full" strokeWidth={1.5} />,
  edit: <PenTool className="w-full h-full" strokeWidth={1.5} />,
  'pdf-to-jpg': <Image className="w-full h-full" strokeWidth={1.5} />,
  'jpg-to-pdf': <Images className="w-full h-full" strokeWidth={1.5} />,
}

export const TOOLS: ToolInfo[] = [
  {
    id: 'merge',
    name: 'Merge PDF',
    description: 'Combine multiple PDFs into one',
    icon: 'merge',
    category: 'organize',
    href: '/tools/merge',
  },
  {
    id: 'split',
    name: 'Split PDF',
    description: 'Extract pages or split by range',
    icon: 'split',
    category: 'organize',
    href: '/tools/split',
  },
  {
    id: 'compress',
    name: 'Compress PDF',
    description: 'Reduce file size with quality presets',
    icon: 'compress',
    category: 'optimize',
    href: '/tools/compress',
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert PDF to editable Word document',
    icon: 'pdf-to-word',
    category: 'convert',
    href: '/tools/pdf-to-word',
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    description: 'Convert Word documents to PDF',
    icon: 'word-to-pdf',
    category: 'convert',
    href: '/tools/word-to-pdf',
  },
  {
    id: 'pdf-to-ppt',
    name: 'PDF to PowerPoint',
    description: 'Convert PDF pages to slides',
    icon: 'pdf-to-ppt',
    category: 'convert',
    href: '/tools/pdf-to-ppt',
  },
  {
    id: 'ppt-to-pdf',
    name: 'PowerPoint to PDF',
    description: 'Convert presentations to PDF',
    icon: 'ppt-to-pdf',
    category: 'convert',
    href: '/tools/ppt-to-pdf',
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    description: 'Extract tables to spreadsheets',
    icon: 'pdf-to-excel',
    category: 'convert',
    href: '/tools/pdf-to-excel',
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    description: 'Convert spreadsheets to PDF',
    icon: 'excel-to-pdf',
    category: 'convert',
    href: '/tools/excel-to-pdf',
  },
  {
    id: 'edit',
    name: 'Edit PDF',
    description: 'Reorder, rotate, and annotate pages',
    icon: 'edit',
    category: 'edit',
    href: '/tools/edit',
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    description: 'Convert PDF pages to images',
    icon: 'pdf-to-jpg',
    category: 'images',
    href: '/tools/pdf-to-jpg',
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    description: 'Convert images to PDF',
    icon: 'jpg-to-pdf',
    category: 'images',
    href: '/tools/jpg-to-pdf',
  },
]

export const FILE_SIZE_LIMITS = {
  free: 10 * 1024 * 1024, // 10MB
  pro: 100 * 1024 * 1024, // 100MB
  team: 500 * 1024 * 1024, // 500MB
}

export const CONVERSION_LIMITS = {
  free: 2,
  pro: Infinity,
  team: Infinity,
}

export const RETENTION_HOURS = {
  free: 24,
  pro: 168, // 7 days
  team: 720, // 30 days
}
