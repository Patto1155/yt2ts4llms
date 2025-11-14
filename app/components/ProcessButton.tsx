'use client'

import type { ProcessButtonProps } from './types'

const STATUS_LABEL: Record<Required<ProcessButtonProps>['status'], string> = {
  ready: 'Distill Knowledge',
  processing: 'Distilling…',
  completed: 'Process Another Video',
  error: 'Retry Processing',
}

const STATUS_HELPER: Partial<Record<Required<ProcessButtonProps>['status'], string>> = {
  processing: 'Running cleaner → structurer → finalization pipeline',
  completed: 'All done! Queue another link whenever you’re ready.',
  error: 'Something went wrong. Fix the issue and try again.',
}

export function ProcessButton({
  status,
  disabled = false,
  onClick,
  currentStep,
  totalSteps,
  errorMessage,
}: ProcessButtonProps) {
  const isDisabled = disabled || status === 'processing'
  const helper =
    status === 'error' && errorMessage
      ? errorMessage
      : STATUS_HELPER[status] ?? 'Instant, synchronous processing for the MVP.'

  return (
    <div className="process-button">
      <button
        type="button"
        className={`process-button__cta process-button__cta--${status}`}
        onClick={onClick}
        disabled={isDisabled}
        aria-disabled={isDisabled}
      >
        {status === 'processing' ? (
          <span className="process-button__spinner" aria-hidden="true" />
        ) : null}
        <span>{STATUS_LABEL[status]}</span>
      </button>
      <div className="process-button__meta">
        {status === 'processing' && typeof currentStep === 'number' && typeof totalSteps === 'number' ? (
          <span className="process-button__steps">
            Step {currentStep} of {totalSteps}
          </span>
        ) : null}
        <p className={`process-button__helper process-button__helper--${status}`}>{helper}</p>
      </div>
    </div>
  )
}


