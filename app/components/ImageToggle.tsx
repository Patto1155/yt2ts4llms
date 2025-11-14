'use client'

import type { ImageToggleProps } from './types'

function formatCurrency(value: number, options: { minimumFractionDigits?: number } = {}) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: options.minimumFractionDigits ?? 2,
    maximumFractionDigits: options.minimumFractionDigits ?? 2,
  })
}

export function ImageToggle({
  enabled,
  onToggle,
  videoLengthMinutes,
  textCostPerMinute,
  imageCostPerMinute,
  disabled = false,
}: ImageToggleProps) {
  const perMinuteDelta = imageCostPerMinute - textCostPerMinute
  const estimatedDelta =
    typeof videoLengthMinutes === 'number' ? Math.max(videoLengthMinutes, 0) * perMinuteDelta : null
  const estimatedTotal = typeof videoLengthMinutes === 'number'
    ? Math.max(videoLengthMinutes, 0) * (enabled ? imageCostPerMinute : textCostPerMinute)
    : null

  return (
    <section className="panel">
      <header className="panel__header">
        <h2 className="panel__title">Smart image sampling</h2>
        <p className="panel__subtitle">
          Let the pipeline decide when to embed visuals instead of describing them. Great for slides and diagrams.
        </p>
      </header>

      <div className={`toggle ${disabled ? 'toggle--disabled' : ''}`}>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => (!disabled ? onToggle(!enabled) : undefined)}
          className={`toggle__control ${enabled ? 'toggle__control--on' : ''}`}
          disabled={disabled}
        >
          <span className="toggle__handle" />
        </button>
        <div className="toggle__content">
          <span className="toggle__label">
            {disabled ? 'Upgrade to enable smart image sampling' : enabled ? 'Enabled' : 'Disabled'}
          </span>
          <p className="toggle__description">
            {disabled
              ? 'Pro feature — unlock embeddings for key frames.'
              : 'Adds vision analysis for slides, code, and whiteboards.'}
          </p>
        </div>
        <span className="toggle__pill">
          {formatCurrency(imageCostPerMinute, { minimumFractionDigits: 4 })}/min
        </span>
      </div>

      <div className="cost-callout">
        <div>
          <p className="cost-callout__label">Cost impact</p>
          <p className="cost-callout__value">
            +{formatCurrency(perMinuteDelta, { minimumFractionDigits: 4 })}/min
          </p>
          <p className="cost-callout__helper">
            Text only: {formatCurrency(textCostPerMinute, { minimumFractionDigits: 4 })}/min
          </p>
        </div>
        <div>
          <p className="cost-callout__label">Estimated total</p>
          <p className="cost-callout__value">
            {estimatedTotal !== null ? formatCurrency(estimatedTotal) : 'Awaiting duration'}
          </p>
          <p className="cost-callout__helper">
            {estimatedDelta !== null
              ? `Adds about ${formatCurrency(estimatedDelta)} for this video`
              : 'Provide a link to estimate runtime'}
          </p>
        </div>
      </div>
    </section>
  )
}


