'use client'

import type { UsageStatsBannerProps } from './types'

export function UsageStatsBanner({ videosProcessed, hoursSaved, totalCost, videosRemaining }: UsageStatsBannerProps) {
  return (
    <div className="usage-banner" role="status">
      <div className="usage-banner__metrics">
        <span className="usage-banner__metric">
          <strong>{videosProcessed}</strong> videos processed
        </span>
        <span className="usage-banner__metric">
          <strong>{hoursSaved.toFixed(1)}</strong> hours saved
        </span>
        <span className="usage-banner__metric">
          <strong>${totalCost.toFixed(2)}</strong> total spend
        </span>
      </div>
      <div className="usage-banner__progress">
        <div className="usage-banner__progress-bar">
          <div
            className="usage-banner__progress-fill"
            style={{ width: `${Math.min(100, (videosProcessed / Math.max(videosProcessed + videosRemaining, 1)) * 100)}%` }}
          />
        </div>
        <span className="usage-banner__progress-copy">
          {videosRemaining} videos left on free tier • upgrade for unlimited
        </span>
      </div>
    </div>
  )
}


