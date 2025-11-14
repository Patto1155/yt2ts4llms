/**
 * YouTube transcript extraction service
 * Will integrate with yt-dlp via Hetzner VPS HTTP endpoint
 */

import type { Transcript } from '@/types'

/**
 * Extract transcript from YouTube URL
 * MVP: Placeholder - will call yt-dlp service
 */
export async function getTranscript(url: string): Promise<Transcript> {
  // TODO: Implement yt-dlp service integration
  // const response = await fetch(`${process.env.YT_DLP_SERVICE_URL}/transcript`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ url }),
  // })
  // return response.json()

  throw new Error('Transcript extraction not yet implemented')
}

