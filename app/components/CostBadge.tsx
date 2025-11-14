'use client'

import type { CostBadgeProps } from './types'

function formatCurrency(value: number, maximumFractionDigits = 2) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits,
  })
}

export function CostBadge({
  estimatedCost,
  textCostPerMinute,
  imageCostPerMinute,
  videoLengthMinutes,
  imageModeEnabled,
}: CostBadgeProps) {
  const minutes = typeof videoLengthMinutes === 'number' ? Math.max(videoLengthMinutes, 0) : null
  const baseCost = minutes !== null ? minutes * textCostPerMinute : null
  const imageCost = minutes !== null ? minutes * imageCostPerMinute : null
  const delta = imageCost !== null && baseCost !== null ? imageCost - baseCost : null

  return (
    <aside className="cost-badge" aria-live="polite">
      <p className="cost-badge__label">Estimated cost</p>
      <p className="cost-badge__value">
        {typeof estimatedCost === 'number' ? formatCurrency(estimatedCost) : 'Awaiting link'}
      </p>
      <div className="cost-badge__divider" />
      <dl className="cost-badge__details">
        <div>
          <dt>Text only</dt>
          <dd>{formatCurrency(textCostPerMinute, 4)}/min</dd>
        </div>
        <div>
          <dt>With images</dt>
          <dd>{formatCurrency(imageCostPerMinute, 4)}/min</dd>
        </div>
        <div>
          <dt>Difference</dt>
          <dd>{delta !== null ? formatCurrency(delta) : 'Unknown'}</dd>
        </div>
      </dl>
      <p className="cost-badge__footnote">
        {imageModeEnabled
          ? 'Image sampling enabled — costs include vision analysis.'
          : 'Toggle image sampling to see projected price increase.'}
      </p>
    </aside>
  )
}


