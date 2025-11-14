/**
 * Job tracking types and utilities
 * Even sync processing creates job records for future async migration
 */

import type { Job, JobStatus, CompressionMode } from '@/types'

export interface JobRecord extends Job {
  // Job records are stored in-memory for MVP, will migrate to Redis in Week 2
}

export function createJob(
  videoUrl: string,
  compressionMode: CompressionMode = 'readable',
  enableImageSampling: boolean = false
): Job {
  const jobId = crypto.randomUUID()
  return {
    id: jobId,
    status: 'pending',
    videoUrl,
    compressionMode,
    enableImageSampling,
    createdAt: new Date(),
    updatedAt: new Date(),
    progress: 0,
  }
}

export function updateJobStatus(
  job: Job,
  status: JobStatus,
  progress?: number,
  error?: string
): Job {
  return {
    ...job,
    status,
    progress: progress ?? job.progress,
    error,
    updatedAt: new Date(),
  }
}

