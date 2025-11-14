import { forwardRef } from 'react'
import ReactMarkdown from 'react-markdown'
import type { OutputComparisonViewProps } from './types'

export const OutputComparisonView = forwardRef<HTMLDivElement, OutputComparisonViewProps>(
  ({ originalTranscript, processedMarkdown, analytics, activeView, onViewChange }, ref) => {
    const views = [
      { key: 'comparison' as const, label: 'See the Magic', icon: '✨' },
      { key: 'output' as const, label: 'Final Output', icon: '📄' },
      { key: 'analytics' as const, label: 'Analytics', icon: '📊' },
    ]

    return (
      <div ref={ref} className="output-comparison-view">
        <div className="output-comparison-view__header">
          <h2 className="output-comparison-view__title">Output Comparison View</h2>

          <div className="output-comparison-view__tabs">
            {views.map(({ key, label, icon }) => (
              <button
                key={key}
                className={`tab-button ${activeView === key ? 'tab-button--active' : ''}`}
                onClick={() => onViewChange(key)}
                aria-pressed={activeView === key}
              >
                <span className="tab-button__icon">{icon}</span>
                <span className="tab-button__label">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="output-comparison-view__content">
          {activeView === 'comparison' && (
            <div className="comparison-mode">
              <div className="comparison-grid">
                <div className="comparison-pane">
                  <h3 className="comparison-pane__title">Original Transcript</h3>
                  <div className="comparison-pane__content">
                    <div className="transcript-content">
                      <pre className="transcript-text">
                        {originalTranscript.slice(0, 1500)}{originalTranscript.length > 1500 ? '...' : ''}
                      </pre>
                    </div>
                  </div>
                </div>

                <div className="comparison-pane">
                  <h3 className="comparison-pane__title">Processed Markdown</h3>
                  <div className="comparison-pane__content">
                    <div className="markdown-content">
                      <ReactMarkdown>
                        {processedMarkdown.length > 2000 ? processedMarkdown.slice(0, 2000) + '...' : processedMarkdown}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'output' && (
            <div className="output-mode">
              <div className="output-toolbar">
                <div className="output-stats">
                  <span className="stat-item">
                    Words: {processedMarkdown.split(/\s+/).length.toLocaleString()}
                  </span>
                  <span className="stat-item">
                    Tokens: ~{Math.ceil(processedMarkdown.split(/\s+/).length * 1.3)} est.
                  </span>
                  {analytics?.tokenSavings && (
                    <span className="stat-item stat-item--highlighted">
                      Saved: {analytics.tokenSavings.toFixed(1)}%
                    </span>
                  )}
                </div>

                <div className="output-actions">
                  <button className="action-button action-button--primary" onClick={() => navigator.clipboard.writeText(processedMarkdown)}>
                    📋 Copy Markdown
                  </button>
                  <button className="action-button" onClick={() => {
                    const blob = new Blob([processedMarkdown], { type: 'text/markdown' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = 'processed-video.md'
                    a.click()
                    URL.revokeObjectURL(url)
                  }}>
                    💾 Download .md
                  </button>
                  <button className="action-button" onClick={() => {
                    // Share functionality - placeholder for now
                    const shareUrl = window.location.href
                    navigator.share?.({
                      title: 'Processed Video Output',
                      text: 'Check out this amazing video-to-markdown processing!',
                      url: shareUrl,
                    })
                  }}>
                    🔗 Share Output
                  </button>
                  <button className="action-button" onClick={() => {
                    const tweetText = `Just processed a video into clean markdown using YT2TS4LLMs! 🎯✨`
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`, '_blank')
                  }}>
                    🐦 Tweet
                  </button>
                </div>
              </div>

              <div className="markdown-output">
                <ReactMarkdown>
                  {processedMarkdown}
                </ReactMarkdown>
              </div>
            </div>
          )}

          {activeView === 'analytics' && (
            <div className="analytics-mode">
              {analytics ? (
                <div className="analytics-grid">
                  <div className="analytics-metric">
                    <div className="analytics-metric__icon">📊</div>
                    <div className="analytics-metric__content">
                      <div className="analytics-metric__value">
                        {analytics.tokenSavings.toFixed(1)}%
                      </div>
                      <div className="analytics-metric__label">Token Savings</div>
                    </div>
                  </div>

                  <div className="analytics-metric">
                    <div className="analytics-metric__icon">⏱️</div>
                    <div className="analytics-metric__content">
                      <div className="analytics-metric__value">
                        {analytics.readingTimeSaved} min
                      </div>
                      <div className="analytics-metric__label">Reading Time Saved</div>
                    </div>
                  </div>

                  <div className="analytics-metric">
                    <div className="analytics-metric__icon">📖</div>
                    <div className="analytics-metric__content">
                      <div className="analytics-metric__value">
                        {analytics.readabilityScore}/100
                      </div>
                      <div className="analytics-metric__label">Readability Score</div>
                    </div>
                  </div>

                  <div className="analytics-metric">
                    <div className="analytics-metric__icon">⚡</div>
                    <div className="analytics-metric__content">
                      <div className="analytics-metric__value">
                        {analytics.processingTime.toFixed(1)}s
                      </div>
                      <div className="analytics-metric__label">Processing Time</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="analytics-placeholder">
                  <p>Analytics will be available after processing is complete.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {activeView === 'output' && (
          <div className="output-comparison-view__feedback">
            <div className="feedback-prompt">
              <span className="feedback-prompt__text">How's this output?</span>
              <div className="feedback-buttons">
                <button
                  className="feedback-button feedback-button--positive"
                  onClick={() => {/* TODO: Implement feedback */}}
                  aria-label="Mark output as good quality"
                >
                  👍 Good
                </button>
                <button
                  className="feedback-button feedback-button--negative"
                  onClick={() => {/* TODO: Implement feedback */}}
                  aria-label="Mark output as poor quality"
                >
                  👎 Needs Work
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }
)

OutputComparisonView.displayName = 'OutputComparisonView'
