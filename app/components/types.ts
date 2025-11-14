import type { CompressionMode, VideoMetadata } from '@/types'

export interface VideoInputProps {
  value: string
  onChange: (url: string) => void
  onValidationChange: (isValid: boolean, metadata?: VideoMetadata) => void
  error?: string
}

export interface ModeSelectorProps {
  selected: CompressionMode
  onSelect: (mode: CompressionMode) => void
}

export interface ModeCardProps {
  mode: CompressionMode
  title: string
  description: string
  tokenSavings: string
  bestFor: string
  isSelected: boolean
  onClick: () => void
}

export interface ImageToggleProps {
  enabled: boolean
  onToggle: (enabled: boolean) => void
  videoLengthMinutes?: number | null
  textCostPerMinute: number
  imageCostPerMinute: number
  disabled?: boolean
}

export type ProcessStatus = 'ready' | 'processing' | 'completed' | 'error'

export interface ProcessButtonProps {
  status: ProcessStatus
  disabled?: boolean
  onClick: () => void
  currentStep?: number
  totalSteps?: number
  errorMessage?: string | null
}

export interface CostBadgeProps {
  estimatedCost?: number | null
  textCostPerMinute: number
  imageCostPerMinute: number
  videoLengthMinutes?: number | null
  imageModeEnabled: boolean
}

export interface UsageStatsBannerProps {
  videosProcessed: number
  hoursSaved: number
  totalCost: number
  videosRemaining: number
}

export interface LandingDemoProps {
  demoVideoUrl: string
  demoOutput: string
  trustBadges: {
    videosToday: number
    avgTokenReduction: number
  }
  onTryYourOwn: () => void
}

export interface SmartModeRecommendationProps {
  videoType: 'lecture' | 'tutorial' | 'podcast' | 'presentation'
  recommendedMode: CompressionMode
  confidence: number // 0-100
  socialProof?: string // "85% of users choose this"
}

export type VideoType = 'lecture' | 'tutorial' | 'podcast' | 'presentation'

export interface ROICalculatorProps {
  cost: number
  readingTimeSaved: number // minutes
  userHourlyRate?: number // optional, from settings
  onRateChange?: (rate: number) => void
}

export interface OutputComparisonViewProps {
  originalTranscript: string
  processedMarkdown: string
  analytics?: {
    tokenSavings: number
    readingTimeSaved: number
    readabilityScore: number
    processingTime: number
  }
  activeView: 'comparison' | 'output' | 'analytics'
  onViewChange: (view: 'comparison' | 'output' | 'analytics') => void
}

export interface QualityFeedbackProps {
  jobId: string
  onFeedback: (positive: boolean, details?: string) => void
}
