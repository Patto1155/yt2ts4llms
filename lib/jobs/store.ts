/**
 * In-memory job store for MVP
 * Will migrate to Upstash Redis in Week 2
 */

import type { Job } from '@/types'

class JobStore {
  private jobs: Map<string, Job> = new Map()

  create(job: Job): void {
    this.jobs.set(job.id, job)
  }

  get(jobId: string): Job | undefined {
    return this.jobs.get(jobId)
  }

  update(job: Job): void {
    this.jobs.set(job.id, job)
  }

  getAll(): Job[] {
    return Array.from(this.jobs.values())
  }

  delete(jobId: string): boolean {
    return this.jobs.delete(jobId)
  }
}

// Singleton instance
export const jobStore = new JobStore()

