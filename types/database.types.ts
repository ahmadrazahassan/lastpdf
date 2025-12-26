export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      pdf_jobs: {
        Row: {
          id: string
          user_id: string | null
          tool_type: string
          status: 'pending' | 'processing' | 'completed' | 'failed'
          input_files: Json
          output_file: string | null
          settings: Json | null
          error_message: string | null
          created_at: string
          updated_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          user_id?: string | null
          tool_type: string
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          input_files: Json
          output_file?: string | null
          settings?: Json | null
          error_message?: string | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string | null
          tool_type?: string
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          input_files?: Json
          output_file?: string | null
          settings?: Json | null
          error_message?: string | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
      }
      usage_stats: {
        Row: {
          id: string
          user_id: string | null
          tool_type: string
          file_size: number
          processing_time: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          tool_type: string
          file_size: number
          processing_time?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          tool_type?: string
          file_size?: number
          processing_time?: number | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
