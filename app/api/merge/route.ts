import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import { createClient } from '@/utils/supabase/server'

const UPLOAD_DIR = path.join(process.cwd(), 'uploads')
const OUTPUT_DIR = path.join(process.cwd(), 'outputs')

export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    console.log('📤 Merge API: Received upload request')

    // Get current user (if authenticated)
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const formData = await request.formData()
    const files = formData.getAll('files') as File[]

    console.log(`📄 Files: ${files.length}, User: ${user?.id || 'anonymous'}`)

    if (!files || files.length < 2) {
      return NextResponse.json(
        { error: 'At least 2 files required for merging' },
        { status: 400 }
      )
    }

    // Ensure directories exist
    if (!existsSync(UPLOAD_DIR)) await mkdir(UPLOAD_DIR, { recursive: true })
    if (!existsSync(OUTPUT_DIR)) await mkdir(OUTPUT_DIR, { recursive: true })

    const jobId = randomUUID()
    const jobDir = path.join(UPLOAD_DIR, jobId)
    await mkdir(jobDir, { recursive: true })

    console.log(`📁 Created job directory: ${jobId}`)

    // Save uploaded files
    const fileInfos = await Promise.all(
      files.map(async (file, index) => {
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        const filename = `input_${index}.pdf`
        const filepath = path.join(jobDir, filename)
        await writeFile(filepath, buffer)

        console.log(`💾 Saved file: ${filename} (${file.size} bytes)`)

        return {
          originalName: file.name,
          filename,
          size: file.size,
        }
      })
    )

    // Create job record in Supabase
    const totalSize = files.reduce((sum, file) => sum + file.size, 0)

    try {
      await supabase.from('pdf_jobs').insert({
        user_id: user?.id || null,
        tool_type: 'merge',
        status: 'pending',
        input_files: fileInfos,
        settings: { fileCount: files.length },
      })
      console.log(`💾 Job record created in database`)
    } catch (dbError) {
      console.error('Database error (non-fatal):', dbError)
    }

    console.log(`🚀 Sending to backend: http://localhost:8000/merge`)

    // Queue merge job
    const response = await fetch('http://localhost:8000/merge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobId,
        files: fileInfos,
      }),
    })

    console.log(`📡 Backend response status: ${response.status}`)

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`❌ Backend error: ${errorText}`)

      // Update job status to failed
      try {
        await supabase
          .from('pdf_jobs')
          .update({
            status: 'failed',
            error_message: errorText,
          })
          .eq('id', jobId)
      } catch (dbError) {
        console.error('Database update error:', dbError)
      }

      throw new Error('Merge service unavailable')
    }

    const result = await response.json()
    console.log(`✅ Job queued successfully: ${jobId}`)

    // Track usage statistics
    try {
      await supabase.from('usage_stats').insert({
        user_id: user?.id || null,
        tool_type: 'merge',
        file_size: totalSize,
        processing_time: null,
      })
    } catch (dbError) {
      console.error('Usage tracking error (non-fatal):', dbError)
    }

    return NextResponse.json({
      success: true,
      jobId,
      message: 'Merge started',
      ...result,
    })
  } catch (error) {
    console.error('❌ Merge error:', error)
    return NextResponse.json({ error: 'Failed to process files' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get('jobId')

    if (!jobId) {
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 })
    }

    // Check job status from backend
    const response = await fetch(`http://localhost:8000/status/${jobId}`)

    if (!response.ok) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    const status = await response.json()

    // Update job status in database if completed
    if (status.status === 'complete' || status.status === 'error') {
      try {
        const supabase = await createClient()
        await supabase
          .from('pdf_jobs')
          .update({
            status: status.status === 'complete' ? 'completed' : 'failed',
            output_file: status.downloadUrl || null,
            error_message: status.error || null,
            completed_at: new Date().toISOString(),
          })
          .eq('id', jobId)
      } catch (dbError) {
        console.error('Database update error (non-fatal):', dbError)
      }
    }

    return NextResponse.json(status)
  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json({ error: 'Failed to check status' }, { status: 500 })
  }
}
