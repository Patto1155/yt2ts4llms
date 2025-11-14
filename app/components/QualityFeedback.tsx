import { forwardRef } from 'react'
import type { QualityFeedbackProps } from './types'

export const QualityFeedback = forwardRef<HTMLDivElement, QualityFeedbackProps>(
  ({ jobId, onFeedback }, ref) => {
    const handlePositiveFeedback = () => {
      onFeedback(true)
    }

    const handleNegativeFeedback = () => {
      onFeedback(false)
    }

    return (
      <div ref={ref} className="quality-feedback" aria-labelledby="feedback-title">
        <h3 id="feedback-title" className="quality-feedback__title">
          How's this output?
        </h3>

        <div className="quality-feedback__buttons">
          <button
            className="feedback-button feedback-button--positive"
            onClick={handlePositiveFeedback}
            aria-label="Mark output as good quality"
          >
            <span className="feedback-button__emoji">👍</span>
            <span className="feedback-button__label">Good</span>
          </button>

          <button
            className="feedback-button feedback-button--negative"
            onClick={handleNegativeFeedback}
            aria-label="Mark output as poor quality"
          >
            <span className="feedback-button__emoji">👎</span>
            <span className="feedback-button__label">Needs Work</span>
          </button>
        </div>

        <p className="quality-feedback__help">
          Your feedback helps us improve the processing quality.
        </p>
      </div>
    )
  }
)

QualityFeedback.displayName = 'QualityFeedback'
