'use client'

import { useEffect, useMemo } from 'react'
import type { VideoInputProps } from './types'

const YOUTUBE_URL_PATTERN =
  /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}(?:[&?=\w-]*)?$/

function extractVideoId(url: string): string | null {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`)
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1) || null
    }

    if (parsed.hostname.includes('youtube.com')) {
      return parsed.searchParams.get('v')
    }
  } catch {
    // noop – fallback to regex below
  }

  const match = url.match(/(?:v=|\/)([\w-]{11})/)
  return match ? match[1] : null
}

export function VideoInput({ value, onChange, onValidationChange, error }: VideoInputProps) {
  const isValid = useMemo(() => {
    if (!value) return false
    return YOUTUBE_URL_PATTERN.test(value.trim())
  }, [value])

  const derivedMetadata = useMemo(() => {
    if (!isValid) return null
    const id = extractVideoId(value.trim())
    if (!id) return null
    return {
      id,
      thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    }
  }, [isValid, value])

  useEffect(() => {
    if (!derivedMetadata) {
      onValidationChange(false)
      return
    }

    onValidationChange(true, {
      title: 'YouTube Video',
      videoId: derivedMetadata.id,
      thumbnailUrl: derivedMetadata.thumbnail,
    })
  }, [derivedMetadata, onValidationChange])

  return (
    <section className="panel">
      <header className="panel__header">
        <h2 className="panel__title">Paste YouTube URL</h2>
        <p className="panel__subtitle">
          We&apos;ll validate the link automatically and estimate processing cost.
        </p>
      </header>

      <div className="field">
        <label className="field__label" htmlFor="youtube-url">
          YouTube link
        </label>
        <input
          id="youtube-url"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          className="input"
          aria-invalid={!isValid}
          aria-describedby="youtube-url-help"
        />
        <p
          id="youtube-url-help"
          className={`field__helper ${
            value ? (isValid ? 'field__helper--success' : 'field__helper--error') : ''
          }`}
        >
          {error
            ? error
            : !value
              ? 'Paste a YouTube link to start distilling.'
              : isValid
                ? 'Looks good! Ready to distill.'
                : 'Enter a valid YouTube URL.'}
        </p>
      </div>

      {derivedMetadata ? (
        <div className="video-preview" role="status">
          <div className="video-preview__thumb">
            <img src={derivedMetadata.thumbnail} alt="YouTube thumbnail preview" loading="lazy" />
          </div>
          <div className="video-preview__meta">
            <span className="video-preview__label">Valid YouTube link detected</span>
            <p className="video-preview__title">We&apos;ll fetch the transcript and metadata automatically.</p>
            <p className="video-preview__id">
              Video ID:
              <span>{derivedMetadata.id}</span>
            </p>
          </div>
        </div>
      ) : null}
    </section>
  )
}


