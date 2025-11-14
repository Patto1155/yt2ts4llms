import { forwardRef } from 'react'
import type { LandingDemoProps } from './types'

export const LandingDemo = forwardRef<HTMLDivElement, LandingDemoProps>(
  ({ demoVideoUrl, demoOutput, trustBadges, onTryYourOwn }, ref) => {
    const { videosToday, avgTokenReduction } = trustBadges

    return (
      <section ref={ref} className="landing-demo" aria-labelledby="landing-demo-title">
        <div className="landing-demo__content">
          <h2 id="landing-demo-title" className="landing-demo__title">
            🎯 "See the Magic" - Interactive Demo
          </h2>

          <div className="landing-demo__grid">
            {/* Demo Video Section */}
            <div className="demo-video-section">
              <h3 className="demo-video-section__title">Demo Video</h3>
              <div className="demo-video-card">
                <div className="demo-video-card__mock-player">
                  <div className="demo-video-card__thumbnail">
                    {/* Placeholder for YouTube iframe/embed */}
                    <div className="demo-video-card__placeholder">
                      📹 Demo: The Feynman Technique (5 min clip)
                    </div>
                  </div>
                  <div className="demo-video-card__meta">
                    <h4 className="demo-video-card__video-title">
                      The Feynman Technique Explained
                    </h4>
                    <p className="demo-video-card__duration">⏱️ 5:23</p>
                  </div>
                  <button className="demo-video-button" disabled>
                    ▶️ Play Demo (Coming Soon)
                  </button>
                </div>
                <div className="demo-video-section__badges">
                  <span className="trust-badge">• {videosToday.toLocaleString()} videos processed today</span>
                  <span className="trust-badge">• Avg {avgTokenReduction}% token reduction</span>
                </div>
              </div>
            </div>

            {/* Output Preview Section */}
            <div className="output-preview-section">
              <h3 className="output-preview-section__title">
                📄 Pre-processed Output
              </h3>
              <div className="output-preview">
                <div className="output-preview__content">
                  <pre className="output-preview__markdown">
                    {demoOutput}
                  </pre>
                </div>
                <div className="output-preview__stats">
                  <span className="stat-badge">Token Savings: 73%</span>
                  <span className="stat-badge">Reading Time: 2.1 min saved</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="landing-demo__cta">
            <button
              onClick={onTryYourOwn}
              className="cta-button"
              aria-label="Try processing a video yourself"
            >
              Try with Your Own Video
            </button>
          </div>
        </div>
      </section>
    )
  }
)

LandingDemo.displayName = 'LandingDemo'
