/**
 * Cost tracking implementation per architecture spec
 * Tracks tokens, images, and video length for billing
 */

import type { CostTracking } from '@/types'

export class CostTracker {
  private tokens = { input: 0, output: 0 }
  private images = 0
  private videoLength = 0 // in minutes

  /**
   * Add token usage from an LLM call
   */
  addTokens(input: number, output: number): void {
    this.tokens.input += input
    this.tokens.output += output
  }

  /**
   * Add image processing cost
   */
  addImage(): void {
    this.images += 1
  }

  /**
   * Set video length in minutes
   */
  setVideoLength(minutes: number): void {
    this.videoLength = minutes
  }

  /**
   * Calculate total cost in USD
   * Pricing: GPT-4o input $0.005/1K tokens, output $0.015/1K tokens, images $0.0075 each
   */
  calculate(): CostTracking {
    const inputCost = (this.tokens.input * 0.005) / 1000
    const outputCost = (this.tokens.output * 0.015) / 1000
    const imageCost = this.images * 0.0075
    const total = inputCost + outputCost + imageCost

    return {
      tokens: { ...this.tokens },
      images: this.images,
      videoLength: this.videoLength,
      total,
      currency: 'USD',
    }
  }

  /**
   * Get current state without calculating
   */
  getState(): Omit<CostTracking, 'total' | 'currency'> {
    return {
      tokens: { ...this.tokens },
      images: this.images,
      videoLength: this.videoLength,
    }
  }

  /**
   * Reset tracker for new job
   */
  reset(): void {
    this.tokens = { input: 0, output: 0 }
    this.images = 0
    this.videoLength = 0
  }
}

