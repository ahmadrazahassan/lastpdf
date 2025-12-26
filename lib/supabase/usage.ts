import { createClient } from '@/utils/supabase/client'
import type { Database } from '@/types/database.types'

type UsageStat = Database['public']['Tables']['usage_stats']['Row']
type UsageStatInsert = Database['public']['Tables']['usage_stats']['Insert']

export class UsageService {
  private getClient() {
    return createClient()
  }

  /**
   * Track usage statistics
   */
  async trackUsage(data: Omit<UsageStatInsert, 'id' | 'created_at'>) {
    const supabase = this.getClient()
    const { data: stat, error } = await supabase
      .from('usage_stats')
      .insert(data)
      .select()
      .single()

    if (error) throw error
    return stat
  }

  /**
   * Get user's usage statistics
   */
  async getUserUsage(userId: string, days = 30) {
    const supabase = this.getClient()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data: stats, error } = await supabase
      .from('usage_stats')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false })

    if (error) throw error
    return stats
  }

  /**
   * Get usage summary by tool type
   */
  async getUsageSummary(userId: string, days = 30) {
    const supabase = this.getClient()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data: stats, error } = await supabase
      .from('usage_stats')
      .select('tool_type, file_size, processing_time')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())

    if (error) throw error

    // Aggregate by tool type
    const summary = stats?.reduce((acc, stat) => {
      if (!acc[stat.tool_type]) {
        acc[stat.tool_type] = {
          count: 0,
          totalSize: 0,
          totalTime: 0,
        }
      }
      acc[stat.tool_type].count++
      acc[stat.tool_type].totalSize += stat.file_size
      acc[stat.tool_type].totalTime += stat.processing_time || 0
      return acc
    }, {} as Record<string, { count: number; totalSize: number; totalTime: number }>)

    return summary
  }

  /**
   * Get total usage count for user
   */
  async getTotalUsageCount(userId: string) {
    const supabase = this.getClient()
    const { count, error } = await supabase
      .from('usage_stats')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)

    if (error) throw error
    return count || 0
  }
}

export const usageService = new UsageService()
