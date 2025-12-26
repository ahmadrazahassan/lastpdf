/**
 * PDF Thumbnail Generator
 * Production-ready utility for generating PDF thumbnails in the browser
 * Uses native browser APIs for maximum compatibility
 */

export interface ThumbnailOptions {
  width?: number
  height?: number
  scale?: number
  quality?: number
}

/**
 * Generate a thumbnail from a PDF file using canvas
 * This is a browser-only operation
 */
export async function generatePDFThumbnail(
  file: File,
  options: ThumbnailOptions = {}
): Promise<string> {
  const { width = 300, height = 400, quality = 0.8 } = options

  return new Promise((resolve, reject) => {
    const fileReader = new FileReader()

    fileReader.onload = async function (e) {
      try {
        const typedArray = new Uint8Array(e.target?.result as ArrayBuffer)

        // Dynamically import PDF.js only when needed
        const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf')

        // Set worker
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`

        // Load PDF
        const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise

        // Get first page
        const page = await pdf.getPage(1)

        // Calculate scale to fit desired dimensions
        const viewport = page.getViewport({ scale: 1 })
        const scale = Math.min(width / viewport.width, height / viewport.height)
        const scaledViewport = page.getViewport({ scale })

        // Create canvas
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d', {
          alpha: false,
          willReadFrequently: false,
        })

        if (!context) {
          throw new Error('Could not get canvas context')
        }

        canvas.width = scaledViewport.width
        canvas.height = scaledViewport.height

        // Render PDF page to canvas
        await page.render({
          canvasContext: context,
          viewport: scaledViewport,
        }).promise

        // Convert to data URL
        const dataUrl = canvas.toDataURL('image/jpeg', quality)

        resolve(dataUrl)
      } catch (error) {
        console.error('Error generating PDF thumbnail:', error)
        reject(error)
      }
    }

    fileReader.onerror = () => {
      reject(new Error('Failed to read file'))
    }

    fileReader.readAsArrayBuffer(file)
  })
}

/**
 * Generate thumbnails for multiple PDF files
 * Processes files sequentially to avoid memory issues
 */
export async function generateMultipleThumbnails(
  files: File[],
  options: ThumbnailOptions = {},
  onProgress?: (index: number, total: number) => void
): Promise<Map<number, string>> {
  const thumbnails = new Map<number, string>()

  for (let i = 0; i < files.length; i++) {
    try {
      const thumbnail = await generatePDFThumbnail(files[i], options)
      thumbnails.set(i, thumbnail)
      onProgress?.(i + 1, files.length)
    } catch (error) {
      console.error(`Failed to generate thumbnail for file ${i}:`, error)
      // Continue with other files even if one fails
    }
  }

  return thumbnails
}

/**
 * Check if a file is a valid PDF
 */
export function isPDFFile(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

/**
 * Validate PDF file before processing
 */
export async function validatePDFFile(file: File): Promise<boolean> {
  if (!isPDFFile(file)) {
    return false
  }

  try {
    // Try to read the file header
    const header = await file.slice(0, 5).text()
    return header === '%PDF-'
  } catch {
    return false
  }
}
