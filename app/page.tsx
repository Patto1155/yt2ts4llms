'use client'

import { useMemo, useState } from 'react'
import type { CompressionMode, ProcessVideoResponse, VideoMetadata } from '@/types'
import { VideoInput } from './components/VideoInput'
import { ModeSelector } from './components/ModeSelector'
import { ImageToggle } from './components/ImageToggle'
import { CostBadge } from './components/CostBadge'
import { ProcessButton } from './components/ProcessButton'
import { LandingDemo } from './components/LandingDemo'
import { SmartModeRecommendation } from './components/SmartModeRecommendation'
import { ROICalculator } from './components/ROICalculator'
import { OutputComparisonView } from './components/OutputComparisonView'
import { QualityFeedback } from './components/QualityFeedback'

const TEXT_ONLY_COST_PER_MINUTE = 0.0046
const IMAGE_SAMPLING_COST_PER_MINUTE = 0.0121
const PIPELINE_STEPS = 4

// Demo content for LandingDemo
const DEMO_MARKDOWN_CONTENT = `# The Feynman Technique

## Core Concept

The Feynman Technique is a simple learning method named after physicist Richard Feynman. It's remarkably effective for developing deep understanding and identifying gaps in knowledge.

## How It Works

1. **Choose a concept** you want to learn about
2. **Write it down** in simple terms, as if explaining to a child
3. **Identify gaps** in your understanding when you struggle to simplify
4. **Review sources** to fill those knowledge gaps

## Benefits

- Forces you to simplify complex ideas
- Reveals what you truly understand vs. what you think you understand
- Creates lasting knowledge through active recall
- Identifies weak points in learning early`

const DEMO_TRANSCRIPT = `Um, so like, the Feynman Technique is, uh, basically this really cool learning method that was created by this famous physicist named Richard Feynman. So, you know, like how it works is you pick something that you want to learn about, and then you try to explain it in really simple terms like you're talking to a kid or something. And it works because when you, um, try to make things simple, you realize what you actually don't understand properly. It's really effective for learning.`

export default function Home() {
  const [url, setUrl] = useState('')
  const [compressionMode, setCompressionMode] = useState<CompressionMode>('readable')
  const [isValidUrl, setIsValidUrl] = useState(false)
  const [metadata, setMetadata] = useState<VideoMetadata | undefined>()
  const [markdown, setMarkdown] = useState<string | null>(null)
  const [originalTranscript, setOriginalTranscript] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [enableImageSampling, setEnableImageSampling] = useState(false)
  const [activeOutputView, setActiveOutputView] = useState<'comparison' | 'output' | 'analytics'>('comparison')

  const videoLengthMinutes = useMemo(() => {
    if (!metadata?.duration || metadata.duration <= 0) return null
    return metadata.duration / 60
  }, [metadata])

  const estimatedCost = useMemo(() => {
    if (!videoLengthMinutes) return null
    const rate = enableImageSampling ? IMAGE_SAMPLING_COST_PER_MINUTE : TEXT_ONLY_COST_PER_MINUTE
    return videoLengthMinutes * rate
  }, [enableImageSampling, videoLengthMinutes])

  // Mock analytics data for demo purposes
  const analytics = useMemo(() => {
    if (!markdown || !originalTranscript) return undefined

    const originalTokens = Math.ceil(originalTranscript.split(/\s+/).length * 1.3)
    const processedTokens = Math.ceil(markdown.split(/\s+/).length * 1.3)
    const tokenSavings = ((originalTokens - processedTokens) / originalTokens) * 100

    return {
      tokenSavings,
      readingTimeSaved: Math.ceil(originalTranscript.split(/\s+/).length / 200), // Est. 200 WPM
      readabilityScore: 85, // Mock score
      processingTime: 2.3 // Mock processing time
    }
  }, [markdown, originalTranscript])

  const handleValidationChange = (valid: boolean, meta?: VideoMetadata) => {
    setIsValidUrl(valid)
    setMetadata(meta)
    if (!valid) {
      setMarkdown(null)
      setOriginalTranscript('')
      setError(null)
      setActiveOutputView('comparison')
    }
  }

  const handleProcess = async () => {
    if (!isValidUrl || !url) return

    setIsProcessing(true)
    setError(null)
    setMarkdown(null)
    setOriginalTranscript(DEMO_TRANSCRIPT) // Using demo content for now

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          compressionMode,
          enableImageSampling,
        }),
      })

      if (!response.ok) {
        const payload = (await response.json()) as ProcessVideoResponse
        throw new Error(payload.error ?? 'Unable to process video.')
      }

      const payload = (await response.json()) as ProcessVideoResponse
      setMarkdown(payload.markdown ?? null)
      setActiveOutputView('comparison') // Reset to comparison view
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected error occurred.'
      setError(message)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleFeedback = (positive: boolean, details?: string) => {
    console.log('Feedback received:', { positive, details, jobId: 'demo-job' })
    // TODO: Send feedback to analytics service
  }

  // Determine which state we're in for conditional rendering
  const showLandingDemo = !isValidUrl && !isProcessing && !markdown && !error
  const showOutput = markdown && !isProcessing
  const showRecommendation = isValidUrl && metadata && !isProcessing
  const showROI = showOutput && estimatedCost !== null

  const processStatus = error ? 'error' : isProcessing ? 'processing' : markdown ? 'completed' : 'ready'

  // Demo data for LandingDemo
  const demoData = {
    demoVideoUrl: 'https://youtube.com/watch?v=demo',
    demoOutput: DEMO_MARKDOWN_CONTENT,
    trustBadges: {
      videosToday: 1247,
      avgTokenReduction: 73
    }
  }

  // Mock video type detection based on URL or title
  const detectedVideoType = useMemo((): 'lecture' | 'tutorial' | 'podcast' | 'presentation' => {
    if (!metadata?.title) return 'lecture'
    const title = metadata.title.toLowerCase()
    if (title.includes('tutorial') || title.includes('how to')) return 'tutorial'
    if (title.includes('podcast') || title.includes('interview')) return 'podcast'
    if (title.includes('presentation') || title.includes('talk')) return 'presentation'
    return 'lecture' // Default assumption
  }, [metadata?.title])

  return (
    <main>
      <header>
        <h1 className="page__title">Video Knowledge Distillation Engine</h1>
        <p className="page__subtitle">
          Paste a YouTube link, pick a compression mode, and receive publication-grade markdown with complete
          informational fidelity. This MVP runs synchronously so you get results instantly.
        </p>
      </header>

      {showLandingDemo && (
        <LandingDemo
          {...demoData}
          onTryYourOwn={() => {
            // Scroll to video input or focus it
            const inputElement = document.querySelector('input[type="url"]') as HTMLInputElement
            inputElement?.focus()
          }}
        />
      )}

      <CostBadge
        estimatedCost={estimatedCost}
        textCostPerMinute={TEXT_ONLY_COST_PER_MINUTE}
        imageCostPerMinute={IMAGE_SAMPLING_COST_PER_MINUTE}
        videoLengthMinutes={videoLengthMinutes}
        imageModeEnabled={enableImageSampling}
      />

      <div className="page__grid">
        <VideoInput value={url} onChange={setUrl} onValidationChange={handleValidationChange} />
        <ModeSelector selected={compressionMode} onSelect={setCompressionMode} />
        <ImageToggle
          enabled={enableImageSampling}
          onToggle={setEnableImageSampling}
          videoLengthMinutes={videoLengthMinutes}
          textCostPerMinute={TEXT_ONLY_COST_PER_MINUTE}
          imageCostPerMinute={IMAGE_SAMPLING_COST_PER_MINUTE}
        />
      </div>

      {showRecommendation && (
        <SmartModeRecommendation
          videoType={detectedVideoType}
          recommendedMode={compressionMode}
          confidence={85}
          socialProof={`${Math.floor(Math.random() * 20) + 80}% of users choose this for ${detectedVideoType}s`}
        />
      )}

      {showROI && (
        <ROICalculator
          cost={estimatedCost!}
          readingTimeSaved={analytics?.readingTimeSaved || 18}
          userHourlyRate={50}
          onRateChange={(rate) => {
            console.log('Hourly rate changed to:', rate)
            // TODO: Save user preference
          }}
        />
      )}

      <ProcessButton
        status={processStatus}
        disabled={!isValidUrl}
        onClick={handleProcess}
        currentStep={processStatus === 'processing' ? 2 : undefined}
        totalSteps={processStatus === 'processing' ? PIPELINE_STEPS : undefined}
        errorMessage={error}
      />

      {showOutput && (
        <OutputComparisonView
          originalTranscript={originalTranscript}
          processedMarkdown={markdown!}
          analytics={analytics}
          activeView={activeOutputView}
          onViewChange={setActiveOutputView}
        />
      )}

      {showOutput && (
        <QualityFeedback
          jobId="demo-job"
          onFeedback={handleFeedback}
        />
      )}

      {!showLandingDemo && (
        <section className="result-panel" aria-live="polite">
          <div className="result-panel__header">
            <h2 className="result-panel__title">Output preview</h2>
            <span className="result-panel__meta">
              {metadata?.videoId ? `Video ID: ${metadata.videoId}` : 'Waiting for input'}
            </span>
          </div>

          {error ? <p className="field__helper field__helper--error">{error}</p> : null}

          <div className="result-output">
            {markdown ?? (
              isProcessing
                ? 'Processing in progress…'
                : metadata
                  ? 'Ready to process. Click "Distill Knowledge" to generate markdown.'
                  : 'Output will appear here once you process a video.'
            )}
          </div>
        </section>
      )}
    </main>
  )
}
