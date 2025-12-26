import { NextRequest, NextResponse } from 'next/server'
import { readFile, readdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

const OUTPUT_DIR = path.join(process.cwd(), 'outputs')

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  try {
    const { jobId } = await params
    const jobOutputDir = path.join(OUTPUT_DIR, jobId)

    if (!existsSync(jobOutputDir)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    // Get job status to retrieve original filename and tool type
    let originalFilename = 'output.pdf'
    let toolType = 'compress'
    
    try {
      const statusResponse = await fetch(`http://localhost:8000/status/${jobId}`)
      if (statusResponse.ok) {
        const statusData = await statusResponse.json()
        if (statusData.originalFilename) {
          originalFilename = statusData.originalFilename
        }
        // Determine tool type from filename or status
        if (originalFilename.includes('merged')) {
          toolType = 'merge'
        }
      }
    } catch (err) {
      console.log('Could not fetch status, using default filename')
    }

    // Check if ZIP exists (multiple compressed files)
    const zipPath = path.join(jobOutputDir, 'compressed.zip')
    if (existsSync(zipPath)) {
      const fileBuffer = await readFile(zipPath)
      return new NextResponse(fileBuffer, {
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="compressed-pdfs.zip"`,
          'Content-Length': fileBuffer.length.toString(),
        },
      })
    }

    // Check for merged PDF (merge tool)
    const mergedPath = path.join(jobOutputDir, 'merged.pdf')
    if (existsSync(mergedPath)) {
      const fileBuffer = await readFile(mergedPath)
      return new NextResponse(fileBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${originalFilename}"`,
          'Content-Length': fileBuffer.length.toString(),
        },
      })
    }

    // Otherwise, find the single compressed PDF (compress tool)
    const files = await readdir(jobOutputDir)
    const pdfFile = files.find(f => f.startsWith('compressed_') && f.endsWith('.pdf'))
    
    if (!pdfFile) {
      return NextResponse.json({ error: 'Output file not found' }, { status: 404 })
    }

    const pdfPath = path.join(jobOutputDir, pdfFile)
    const fileBuffer = await readFile(pdfPath)

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${originalFilename}"`,
        'Content-Length': fileBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 }
    )
  }
}
