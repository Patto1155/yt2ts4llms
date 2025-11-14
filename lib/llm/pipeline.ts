/**
 * 3-Prompt LLM Pipeline
 * Cleaner → Structurer → Visual Arbitrator
 * Each stage is a separate LLM call
 */

import OpenAI from 'openai'
import type { CompressionMode, Transcript } from '@/types'
import { CostTracker } from '@/lib/cost/tracker'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Stage 1: Cleaner
 * Remove verbal entropy while preserving all information
 */
export async function cleanTranscript(
  transcript: Transcript,
  costTracker: CostTracker
): Promise<string> {
  // TODO: Implement cleaner prompt
  // const response = await openai.chat.completions.create({
  //   model: 'gpt-4o-mini',
  //   messages: [
  //     {
  //       role: 'system',
  //       content: 'You are a transcript cleaner...',
  //     },
  //     {
  //       role: 'user',
  //       content: transcript.text,
  //     },
  //   ],
  // })
  // costTracker.addTokens(response.usage?.prompt_tokens || 0, response.usage?.completion_tokens || 0)
  // return response.choices[0].message.content || ''

  throw new Error('Cleaner stage not yet implemented')
}

/**
 * Stage 2: Structurer
 * Reorganize content into logical, publication-quality markdown
 */
export async function structureContent(
  cleanedText: string,
  compressionMode: CompressionMode,
  costTracker: CostTracker
): Promise<string> {
  // TODO: Implement structurer prompt with compression mode
  throw new Error('Structurer stage not yet implemented')
}

/**
 * Stage 3: Visual Arbitrator
 * Decide when to embed images vs. describe them in text
 * MVP: Skip this stage (image sampling disabled)
 */
export async function visualArbitrator(
  structuredMarkdown: string,
  enableImageSampling: boolean,
  costTracker: CostTracker
): Promise<string> {
  // MVP: Return as-is if image sampling disabled
  if (!enableImageSampling) {
    return structuredMarkdown
  }

  // TODO: Implement visual arbitrator for Month 3
  throw new Error('Visual arbitrator not yet implemented')
}

