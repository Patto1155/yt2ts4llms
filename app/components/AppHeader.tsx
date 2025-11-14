'use client'

import Link from 'next/link'
import { UsageStatsBanner } from './UsageStatsBanner'

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__top">
        <Link href="/" className="app-header__brand">
          <span className="app-header__logo">YT2TS</span>
          <span className="app-header__name">Video Knowledge Distillation Engine</span>
        </Link>
        <nav className="app-header__nav">
          <Link href="/library" className="app-header__link">
            Library
          </Link>
          <button type="button" className="app-header__link app-header__link--ghost">
            Install Extension
          </button>
          <button type="button" className="app-header__link app-header__link--accent">
            Upgrade
          </button>
        </nav>
      </div>
      <UsageStatsBanner videosProcessed={12} hoursSaved={4.2} totalCost={8.3} videosRemaining={3} />
    </header>
  )
}


