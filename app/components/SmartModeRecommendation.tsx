import { forwardRef } from 'react'
import type { SmartModeRecommendationProps } from './types'

export const SmartModeRecommendation = forwardRef<HTMLDivElement, SmartModeRecommendationProps>(
  ({ videoType, recommendedMode, confidence, socialProof }, ref) => {
    const getVideoTypeIcon = (type: string) => {
      switch (type) {
        case 'lecture':
          return '📚'
        case 'tutorial':
          return '🔧'
        case 'podcast':
          return '🎙️'
        case 'presentation':
          return '📊'
        default:
          return '🎥'
      }
    }

    const getRecommendedText = (mode: string, videoType: string) => {
      const modeMap: Record<string, string> = {
        dense: 'Dense',
        readable: 'Readable',
        outline: 'Outline'
      }

      const modeName = modeMap[mode] || mode

      switch (videoType) {
        case 'lecture':
          return `🎯 Detected: Lecture → "${modeName}" mode recommended`
        case 'tutorial':
          return `🎯 Detected: Tutorial → "${modeName}" mode recommended`
        case 'podcast':
          return `🎯 Detected: Podcast → "${modeName}" mode recommended`
        case 'presentation':
          return `🎯 Detected: Presentation → "${modeName}" mode recommended`
        default:
          return `🎯 Detected: ${videoType} → "${modeName}" mode recommended`
      }
    }

    return (
      <div ref={ref} className="smart-recommendation" role="status" aria-live="polite">
        <div className="smart-recommendation__content">
          <div className="smart-recommendation__main">
            <div className="smart-recommendation__detection">
              {getVideoTypeIcon(videoType)}
              <span className="smart-recommendation__text">
                {getRecommendedText(recommendedMode, videoType)}
              </span>
            </div>
            <div className="smart-recommendation__confidence">
              <span className="confidence-badge">
                Confidence: {confidence}%
              </span>
            </div>
          </div>

          {socialProof && (
            <div className="smart-recommendation__social-proof">
              <span className="social-proof-text">
                {socialProof}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }
)

SmartModeRecommendation.displayName = 'SmartModeRecommendation'
