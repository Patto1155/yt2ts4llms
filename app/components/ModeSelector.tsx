'use client'

import type { ModeSelectorProps, ModeCardProps } from './types'

const MODES: Array<Omit<ModeCardProps, 'isSelected' | 'onClick'>> = [
  {
    mode: 'dense',
    title: 'Dense',
    description: 'Maximum information density, minimal prose.',
    tokenSavings: '~70% tokens vs. transcript',
    bestFor: 'Packing knowledge into LLM prompts.',
  },
  {
    mode: 'readable',
    title: 'Readable',
    description: 'Balanced storytelling with complete fidelity.',
    tokenSavings: '~50% tokens vs. transcript',
    bestFor: 'Studying and reference.',
  },
  {
    mode: 'outline',
    title: 'Outline',
    description: 'High-level structure with key beats.',
    tokenSavings: '~30% tokens vs. transcript',
    bestFor: 'Rapid skimming and note taking.',
  },
]

function ModeCard({ mode, title, description, tokenSavings, bestFor, isSelected, onClick }: ModeCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mode-card ${isSelected ? 'mode-card--selected' : ''}`}
      aria-pressed={isSelected}
      aria-label={`${title} mode`}
    >
      <div className="mode-card__title-row">
        <span className="mode-card__title">{title}</span>
        {mode === 'readable' ? <span className="mode-card__badge">Recommended</span> : null}
      </div>
      <p className="mode-card__description">{description}</p>
      <dl className="mode-card__meta">
        <div>
          <dt>Token savings</dt>
          <dd>{tokenSavings}</dd>
        </div>
        <div>
          <dt>Best for</dt>
          <dd>{bestFor}</dd>
        </div>
      </dl>
    </button>
  )
}

export function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  return (
    <section className="panel">
      <header className="panel__header">
        <h2 className="panel__title">Compression mode</h2>
        <p className="panel__subtitle">Pick how the markdown should read. You can reprocess anytime.</p>
      </header>

      <div className="mode-grid">
        {MODES.map((mode) => (
          <ModeCard
            key={mode.mode}
            {...mode}
            isSelected={mode.mode === selected}
            onClick={() => onSelect(mode.mode)}
          />
        ))}
      </div>
    </section>
  )
}


