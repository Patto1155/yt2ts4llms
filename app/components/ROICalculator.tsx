import { forwardRef, useState } from 'react'
import type { ROICalculatorProps } from './types'

export const ROICalculator = forwardRef<HTMLDivElement, ROICalculatorProps>(
  ({ cost, readingTimeSaved, userHourlyRate = 50, onRateChange }, ref) => {
    const [hourlyRate, setHourlyRate] = useState(userHourlyRate)

    const valueGenerated = (readingTimeSaved / 60) * hourlyRate // Convert minutes to hours
    const netValue = valueGenerated - cost

    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount)
    }

    const handleRateChange = (newRate: number) => {
      setHourlyRate(newRate)
      onRateChange?.(newRate)
    }

    return (
      <div ref={ref} className="roi-calculator" aria-labelledby="roi-calculator-title">
        <h3 id="roi-calculator-title" className="roi-calculator__title">
          ROI Calculator
        </h3>

        <div className="roi-calculator__grid">
          <div className="roi-calculator__metrics">
            <div className="roi-metric">
              <div className="roi-metric__label">Processing Cost</div>
              <div className="roi-metric__value roi-metric__value--cost">
                {formatCurrency(cost)}
              </div>
            </div>

            <div className="roi-metric">
              <div className="roi-metric__label">Time Saved</div>
              <div className="roi-metric__value">
                {readingTimeSaved} min
              </div>
            </div>

            <div className="roi-metric">
              <div className="roi-metric__label">Your Value</div>
              <div className="roi-metric__value roi-metric__value--value">
                {formatCurrency(valueGenerated)}
              </div>
            </div>
          </div>

          <div className="roi-calculator__hourly-rate">
            <label htmlFor="hourly-rate-input" className="hourly-rate__label">
              Your Hourly Rate
            </label>
            <div className="hourly-rate__input-group">
              <span className="hourly-rate__prefix">$</span>
              <input
                id="hourly-rate-input"
                type="number"
                step="5"
                min="10"
                max="500"
                value={hourlyRate}
                onChange={(e) => handleRateChange(Number(e.target.value))}
                className="hourly-rate__input"
                aria-label="Enter your hourly rate to calculate time value"
              />
              <span className="hourly-rate__suffix">/hour</span>
            </div>
          </div>

          <div className="roi-calculator__result">
            <div className="roi-result">
              <div className="roi-result__net-value">
                Net Value: <span className={netValue >= 0 ? 'value-positive' : 'value-negative'}>
                  {formatCurrency(netValue)}
                </span>
              </div>
              <div className="roi-result__breakdown">
                (Time value of {formatCurrency(valueGenerated)} minus processing cost of {formatCurrency(cost)})
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
)

ROICalculator.displayName = 'ROICalculator'
