/**
 * MVP Sync API Route for single video processing
 * Returns markdown immediately (sync)
 * Will refactor to async in Week 2
 */

import { NextRequest, NextResponse } from 'next/server'
import type { ProcessVideoRequest, ProcessVideoResponse } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body: ProcessVideoRequest = await request.json()
    const { url, compressionMode = 'readable', enableImageSampling = false } = body

    // Validate URL
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Invalid URL provided' },
        { status: 400 }
      )
    }

    // Validate YouTube URL format
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      return NextResponse.json(
        { error: 'Invalid YouTube URL' },
        { status: 400 }
      )
    }

    // TODO: Implement transcript extraction
    // const transcript = await getTranscript(url)

    // TODO: Implement 3-prompt LLM pipeline
    // const cleaned = await cleanTranscript(transcript)
    // const structured = await structureContent(cleaned, compressionMode)
    // const final = await visualArbitrator(structured, enableImageSampling)

    // Placeholder response
    const response: ProcessVideoResponse = {
      markdown: `# Video Processing\n\nProcessing ${url}...\n\nThis is a placeholder. Implementation coming soon.`,
      cost: {
        tokens: { input: 0, output: 0 },
        images: 0,
        videoLength: 0,
        total: 0,
        currency: 'USD',
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error processing video:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

