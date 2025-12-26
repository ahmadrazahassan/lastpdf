import { createClient } from '@/utils/supabase/client'
import type { Database } from '@/types/database.types'

type PDFJob = Database['public']['Tables']['pdf_jobs']['Row']
type PDFJobInsert = Database['public']['Tables']['pdf_jobs']['Insert']
type PDFJobUpdate = Database['public']['Tables']['pdf_jobs']['Update']

export class JobsService {
  private getClient() {
    return createClient()
  }

  /**
   * Create a new PDF processing job
   */
  async createJob(data: Omit<PDFJobInsert, 'id' | 'created_at' | 'updated_at'>) {
    const supabase = this.getClient()
    const { data: job, error } = await supabase
      .from('pdf_jobs')
      .insert(data)
      .select()
      .single()

    if (error) throw error
    return job
  }

  /**
   * Get a job by ID
   */
  async getJob(jobId: string) {
    const supabase = this.getClient()
    const { data: job, error } = await supabase
      .from('pdf_jobs')
      .select('*')
      .eq('id', jobId)
      .single()

    if (error) throw error
    return job
  }

  /**
   * Update job status
   */
  async updateJobStatus(
    jobId: string,
    status: PDFJob['status'],
    updates?: Partial<PDFJobUpdate>
  ) {
    const supabase = this.getClient()
    const { data: job, error } = await supabase
      .from('pdf_jobs')
      .update({
        status,
        ...updates,
        ...(status === 'completed' && { completed_at: new Date().toISOString() }),
      })
      .eq('id', jobId)
      .select()
      .single()

    if (error) throw error
    return job
  }

  /**
   * Get user's job history
   */
  async getUserJobs(userId: string, limit = 50) {
    const supabase = this.getClient()
    const { data: jobs, error } = await supabase
      .from('pdf_jobs')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return jobs
  }

  /**
   * Get recent jobs (for anonymous users)
   */
  async getRecentJobs(limit = 10) {
    const supabase = this.getClient()
    const { data: jobs, error } = await supabase
      .from('pdf_jobs')
      .select('*')
      .is('user_id', null)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return jobs
  }

  /**
   * Delete old jobs (cleanup)
   */
  async deleteOldJobs(hoursOld = 24) {
    const supabase = this.getClient()
    const cutoffDate = new Date()
    cutoffDate.setHours(cutoffDate.getHours() - hoursOld)

    const { error } = await supabase
      .from('pdf_jobs')
      .delete()
      .lt('created_at', cutoffDate.toISOString())

    if (error) throw error
  }
}

export const jobsService = new JobsService()
