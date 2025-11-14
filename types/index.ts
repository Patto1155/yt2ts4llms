/**
 * Core type definitions for the video knowledge distillation engine
 */

export type CompressionMode = 'dense' | 'readable' | 'outline'

export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface Job {
  id: string
  status: JobStatus
  videoUrl: string
  compressionMode: CompressionMode
  enableImageSampling: boolean
  createdAt: Date
  updatedAt: Date
  progress: number // 0-100
  cost?: CostTracking
  error?: string
  result?: {
    markdown: string
    videoLength: number // in minutes
  }
}

export interface CostTracking {
  tokens: {
    input: number
    output: number
  }
  images: number
  videoLength: number // in minutes
  total: number // in USD
  currency: 'USD'
}

export interface ProcessVideoRequest {
  url: string
  compressionMode?: CompressionMode
  enableImageSampling?: boolean
}

export interface ProcessVideoResponse {
  jobId?: string // For async mode
  markdown?: string // For sync mode
  cost?: CostTracking
  error?: string
}

export interface Transcript {
  text: string
  segments?: TranscriptSegment[]
  language?: string
  duration?: number // in seconds
}

export interface TranscriptSegment {
  start: number // in seconds
  end: number // in seconds
  text: string
}

export interface VideoMetadata {
  title: string
  description?: string
  duration?: number // in seconds
  channel?: string
  uploadDate?: Date
  videoType?: 'tutorial' | 'lecture' | 'podcast' | 'presentation'
  thumbnailUrl?: string
  videoId?: string
}

