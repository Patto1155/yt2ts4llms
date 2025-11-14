# UI Design Specification - Video Knowledge Distillation Engine

## Overview

Complete UI/UX design for the video knowledge distillation engine, designed to fit into the existing Next.js 14 App Router structure. This document provides wireframes, component specifications, TypeScript interfaces, and interaction flows for immediate implementation.

**Design Philosophy**: Every UI element serves one of three goals: (a) demonstrate value, (b) reduce friction, or (c) drive conversion. This enhanced design maximizes user acquisition, retention, and monetization while maintaining a professional, research-grade tool aesthetic.

---

## 0. Success Metrics & Design Goals

### Primary Metrics
- **Conversion Rate**: % of visitors who process a video (target: >15%)
- **Upgrade Rate**: % of free users who upgrade to Pro (target: >5%)
- **Retention**: 7-day active users (target: >40%), 30-day active users (target: >25%)
- **Virality**: % of users who share an output (target: >10%)
- **Cost Efficiency**: Average cost per processed minute (target: <$0.01/min)

### Design Principles
1. **Value First**: Show value before asking for signup
2. **Friction Reduction**: Minimize steps to first processed video
3. **Habit Formation**: Library/history creates return visits
4. **Social Proof**: Trust badges, usage stats, recommendations
5. **Progressive Disclosure**: Free tier valuable, Pro tier irresistible

---

## 1. Wireframe Sketches

### 1.1 Landing Page - Empty State (Above the Fold)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  YT2TS4LLMs  [Install Extension]  [Library]  [5 videos left]  [Upgrade]│
│  Video Knowledge Distillation Engine                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  🎯 "See the Magic" - Interactive Demo                                  │
│  ┌───────────────────────────────┬───────────────────────────────────┐  │
│  │ 📹 Demo Video (5 min)        │ 📄 Pre-processed Output          │  │
│  │ "The Feynman Technique"       │ # The Feynman Technique          │  │
│  │ ⏱️ 5:23                       │                                   │  │
│  │                               │ ## Core Concept                  │  │
│  │ [▶️ Play]                      │ The Feynman Technique is a...   │  │
│  │                               │                                   │  │
│  │ Trust Badges:                 │ [Token Savings: 73%]             │  │
│  │ • 1,247 videos today         │ [Reading Time: 2.1 min saved]    │  │
│  │ • Avg 73% token reduction    │                                   │  │
│  └───────────────────────────────┴───────────────────────────────────┘  │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    [ Try with Your Own Video ]                  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  Usage Stats Banner:                                                   │
│  "You've processed 12 videos • Saved 4.2 hours • $8.30 total cost"     │
│  [████████░░] 3 videos left this month                                 │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Main Processing Page - Active State

```
┌─────────────────────────────────────────────────────────────────────────┐
│  YT2TS4LLMs  [Install Extension]  [Library]  [5 videos left]  [Upgrade]│
│  Video Knowledge Distillation Engine                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Paste YouTube URL                                               │   │
│  │ ┌───────────────────────────────────────────────────────────┐  │   │
│  │ │ https://youtube.com/watch?v=...                           │  │   │
│  │ └───────────────────────────────────────────────────────────┘  │   │
│  │                                                                  │   │
│  │ [✓] Valid URL  |  📹 Video Title  |  ⏱️ 45:23  |  🖼️ Thumbnail │   │
│  │ 🎯 Detected: Lecture → "Readable" mode recommended (85% choose)│   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Compression Mode                                                │   │
│  │ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │   │
│  │ │ ○ Dense      │  │ ● Readable ⭐ │  │ ○ Outline    │          │   │
│  │ │ Max density  │  │ Balanced     │  │ High-level   │          │   │
│  │ │ ~70% tokens  │  │ ~50% tokens  │  │ ~30% tokens  │          │   │
│  │ │ Best for LLM │  │ Best for     │  │ Best for     │          │   │
│  │ │              │  │ reading      │  │ skimming     │          │   │
│  │ └──────────────┘  └──────────────┘  └──────────────┘          │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ [✓] Enable smart image sampling [PRO] 🔒                        │   │
│  │     $0.0121/min when enabled                                    │   │
│  │     Upgrade to unlock                                            │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ROI Calculator:                                                        │
│  "Cost: $0.92 • Reading time saved: ~18 min • Your rate: $50/hr"       │
│  Value: $15.00 (big green)                                             │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    [ Distill Knowledge ]                        │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Progress: [████████████░░░░░░░░] 75%                            │   │
│  │ Step 3 of 4: Structuring content...                             │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Output Comparison View                                           │   │
│  │ [ See the Magic ] [ Final Output ] [ Analytics ]               │   │
│  │ ┌───────────────────────┬───────────────────────────────────┐  │   │
│  │ │ Original Transcript   │ Processed Markdown                │  │   │
│  │ │                       │                                   │  │   │
│  │ │ Um, so like, the      │ ## Introduction                  │  │   │
│  │ │ Feynman Technique     │                                   │  │   │
│  │ │ is, uh, basically...  │ The Feynman Technique is a...    │  │   │
│  │ │                       │                                   │  │   │
│  │ └───────────────────────┴───────────────────────────────────┘  │   │
│  │                                                                  │   │
│  │ [ Copy Markdown ] [ Download .md ] [ Share Output ] [ Tweet ]  │   │
│  │ Words: 2,341  Tokens: 3,200  Saved: 73%                         │   │
│  │                                                                  │   │
│  │ How's this output? 👍 / 👎                                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 1.3 Library Page (`/library`)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  YT2TS4LLMs  [Install Extension]  [Library]  [5 videos left]  [Upgrade]│
│  Your Video Library                                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [Search...]  [Filter: All ▼]  [Sort: Recent ▼]  [New Folder] [Tags]  │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                 │
│  │ 🖼️ Thumbnail │  │ 🖼️ Thumbnail │  │ 🖼️ Thumbnail │                 │
│  │ Video Title  │  │ Video Title  │  │ Video Title  │                 │
│  │ 45:23        │  │ 12:15        │  │ 1:23:45      │                 │
│  │ Readable     │  │ Dense        │  │ Outline      │                 │
│  │ 2 days ago   │  │ 5 days ago   │  │ 1 week ago   │                 │
│  │ [View] [Reprocess] [Share] [Export]                                │
│  └──────────────┘  └──────────────┘  └──────────────┘                 │
│                                                                         │
│  Empty State (if no videos):                                           │
│  "Your processed videos will appear here"                              │
│  [Sample Video 1] [Sample Video 2] [Sample Video 3]                    │
│  Each with "Try with this video" button                               │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Hierarchy Tree

```
app/
├── layout.tsx (RootLayout)
│   └── Providers (SWR/TanStack Query, Theme, Auth)
│       └── Header (persistent)
│           ├── UsageStatsBanner
│           ├── ChromeExtensionCTA
│           ├── LibraryLink
│           └── UpgradeButton
│       └── page.tsx (HomePage)
│           ├── LandingDemo (empty state)
│           │   ├── DemoVideoPlayer
│           │   ├── PreProcessedOutput
│           │   ├── TrustBadges
│           │   └── TryYourOwnCTA
│           ├── VideoInput
│           │   ├── URLInputField
│           │   ├── VideoPreview (thumbnail, title, duration)
│           │   ├── ValidationError
│           │   └── SmartModeRecommendation
│           ├── ModeSelector
│           │   └── ModeCard (×3: Dense, Readable, Outline)
│           │       └── RecommendationBadge
│           ├── ImageToggle
│           │   ├── CostDisplay
│           │   └── ProFeatureGate
│           ├── ROICalculator
│           ├── BatchPanel
│           │   ├── BatchModeRadio
│           │   ├── DateRangePicker (conditional)
│           │   └── VideoCountBadge
│           ├── CostBadge (top-right)
│           ├── ProcessButton
│           ├── ProgressDashboard
│           │   ├── ProgressBar
│           │   ├── StepIndicator
│           │   └── BatchJobList (conditional)
│           └── OutputComparisonView
│               ├── ViewToggle (Magic/Final/Analytics)
│               ├── ComparisonPane (original vs processed)
│               ├── MarkdownOutput
│               │   ├── OutputToolbar
│               │   │   ├── CopyButton
│               │   │   ├── DownloadButton
│               │   │   ├── ShareButton (generates shareable link)
│               │   │   ├── TweetButton
│               │   │   └── StatsDisplay
│               │   ├── MarkdownRenderer (left pane)
│               │   └── RawMarkdownViewer (right pane)
│               ├── AnalyticsView
│               │   ├── TokenSavingsChart
│               │   ├── CostBreakdown
│               │   ├── ProcessingTime
│               │   └── ReadabilityScore
│               └── QualityFeedback
│                   ├── ThumbsUpDown
│                   └── FeedbackForm (conditional)
│
app/library/
└── page.tsx (LibraryPage)
    ├── LibraryHeader
    │   ├── SearchBar
    │   ├── FilterDropdown
    │   ├── SortDropdown
    │   └── NewFolderButton (Pro)
    ├── LibraryGrid
    │   └── LibraryCard (×N)
    │       ├── VideoThumbnail
    │       ├── VideoMetadata
    │       ├── ProcessingInfo
    │       ├── ActionButtons (View, Reprocess, Share, Export)
    │       └── Tags (Pro)
    └── EmptyState
        ├── EmptyStateMessage
        └── SampleVideos (×3)
│
app/jobs/[id]/
└── page.tsx (BatchJobPage)
    └── ProgressDashboard (full-screen version)
        └── BatchJobList (detailed)
│
app/share/[jobId]/
└── page.tsx (SharePage)
    ├── SharedOutputViewer
    ├── BrandingFooter
    └── TryItYourselfCTA
│
app/onboarding/
└── page.tsx (OnboardingTour)
    ├── WelcomeModal
    ├── StepIndicator
    ├── SuggestedVideoPreFill
    └── CreateAccountPrompt
│
components/
├── UpgradeModal
│   ├── ProBenefitsList
│   ├── PricingDisplay
│   └── FreeTrialCTA
├── UsageLimitBanner
│   └── UpgradePrompt
└── AchievementBadge
    └── BadgeDisplay
```

---

## 3. Page Structure

### 3.1 Main Page (`app/page.tsx`)

**Route**: `/`

**Purpose**: Primary entry point for single video and batch processing

**Layout Strategy**:
- **Desktop (>1024px)**: Two-column layout
  - Left: Input/Configuration (fixed width ~400px)
  - Right: Output/Progress (flexible)
- **Tablet (768-1024px)**: Stacked vertical layout
- **Mobile (<768px)**: Single column, hide raw markdown by default

**State Management**:
- Local state: URL input, mode selection, image toggle, batch settings
- Server state (SWR): Job status, cost estimates, markdown output
- URL state: Pre-fill URL via `?url=...`, share job via `?job=...`
- localStorage: User preferences, library cache, onboarding completion

**Empty State Behavior**:
- If no library history AND no URL in input: Show LandingDemo component
- LandingDemo displays interactive demo with pre-processed output
- "Try with your own video" button scrolls to input field
- Trust badges show social proof (daily stats, average savings)

**Smart Mode Detection**:
- On URL paste, analyze video metadata (title, description, channel)
- Auto-detect video type: lecture, tutorial, podcast, presentation
- Highlight recommended mode with badge: "⭐ Recommended for lectures"
- Show social proof: "85% of users choose this for lectures"

### 3.2 Library Page (`app/library/page.tsx`)

**Route**: `/library`

**Purpose**: User's processed video history and management

**Features**:
- Grid view of all processed videos with thumbnails
- Search by title, URL, or content
- Filter by: date range, compression mode, video type, tags (Pro)
- Sort by: recent, oldest, duration, cost, token savings
- Each card shows: thumbnail, title, duration, mode, date, cost
- Actions per card: View, Reprocess (different mode), Share, Export
- Empty state: Shows 3 sample videos with "Try with this video" buttons
- Folders/Tags: Pro feature for organization
- Export options: Individual markdown, batch ZIP, original transcript

**Retention Strategy**:
- Library creates habit loop (users return to access past videos)
- Reprocess button enables experimentation (drives engagement)
- Share feature creates viral loop (public links drive new users)
- Search/filter makes library valuable for power users

### 3.3 Share Page (`app/share/[jobId]/page.tsx`)

**Route**: `/share/[jobId]`

**Purpose**: Public-facing view of processed output (viral loop)

**Features**:
- View-only markdown output (rendered + raw toggle)
- Branding footer: "Processed with YT2TS4LLMs"
- "Try it yourself" CTA button (converts visitors to users)
- No authentication required (public access)
- Analytics: Track share views, conversions

### 3.4 Onboarding Page (`app/onboarding/page.tsx`)

**Route**: `/onboarding`

**Purpose**: First-time user experience

**Flow**:
1. Welcome modal: "Let's distill your first video"
2. Pre-fill with suggested popular educational video
3. Auto-select recommended mode based on video type
4. Show processing with celebratory animation
5. Display output with "See the magic" comparison
6. Prompt: "Create account to save this to your library"
7. Show library empty state with samples

### 3.5 Batch Job Page (`app/jobs/[id]/page.tsx`)

**Route**: `/jobs/[batchId]`

**Purpose**: Dedicated page for batch processing status

**Features**:
- Full-screen progress dashboard
- List of all videos in batch with individual status
- Retry failed items
- Export all completed markdowns as ZIP
- Queue position indicator (Pro users skip queue)

### 3.6 API Routes

#### 3.6.1 Process Route (`app/api/process/route.ts`)

**Expected POST Body**:
```typescript
{
  url: string                    // Required: YouTube URL
  compressionMode?: 'dense' | 'readable' | 'outline'  // Default: 'readable'
  enableImageSampling?: boolean  // Default: false
  batchMode?: 'single' | 'playlist' | 'channel'  // Future: batch support
  dateRange?: {                  // Future: for channel mode
    start?: Date
    end?: Date
  }
}
```

**Response Format** (Sync MVP):
```typescript
{
  markdown: string              // Processed markdown
  cost: CostTracking            // Cost breakdown
  jobId?: string                // For future async mode
  analytics?: {
    tokenSavings: number        // Percentage saved
    readingTimeSaved: number    // Minutes saved
    readabilityScore: number   // 0-100
    processingTime: number     // Seconds
  }
}
```

#### 3.6.2 Library Route (`app/api/library/route.ts`)

**GET**: Fetch user's processed videos
**POST**: Save processed video to library
**DELETE**: Remove video from library

#### 3.6.3 Share Route (`app/api/share/[jobId]/route.ts`)

**GET**: Fetch shared output (public, no auth required)
**POST**: Create shareable link for a job

#### 3.6.4 Usage Route (`app/api/usage/route.ts`)

**GET**: Fetch user's usage stats (videos processed, cost, limits)

---

## 4. TypeScript Interfaces

### 4.1 Component Props

```typescript
// VideoInput.tsx
export interface VideoInputProps {
  value: string
  onChange: (url: string) => void
  onValidationChange: (isValid: boolean, metadata?: VideoMetadata) => void
  error?: string
}

// ModeSelector.tsx
export interface ModeSelectorProps {
  selected: CompressionMode
  onSelect: (mode: CompressionMode) => void
}

export interface ModeCardProps {
  mode: CompressionMode
  isSelected: boolean
  onClick: () => void
  description: string
  tokenSavings: string
  useCase: string
}

// ImageToggle.tsx
export interface ImageToggleProps {
  enabled: boolean
  onToggle: (enabled: boolean) => void
  videoLength?: number // in minutes
  costPerMinute: number
  disabled?: boolean
}

// BatchPanel.tsx
export interface BatchPanelProps {
  mode: 'single' | 'playlist' | 'channel'
  onModeChange: (mode: 'single' | 'playlist' | 'channel') => void
  dateRange?: { start?: Date; end?: Date }
  onDateRangeChange?: (range: { start?: Date; end?: Date }) => void
  videoCount?: number
}

// CostBadge.tsx
export interface CostBadgeProps {
  estimatedCost: number
  videoCost: number
  imageCost: number
  currency?: string
  isOverBudget?: boolean
}

// ProcessButton.tsx
export interface ProcessButtonProps {
  onClick: () => void
  disabled: boolean
  status: 'ready' | 'processing' | 'completed' | 'error'
  currentStep?: number
  totalSteps?: number
  errorMessage?: string
}

// ProgressDashboard.tsx
export interface ProgressDashboardProps {
  jobId?: string
  progress: number // 0-100
  currentStep: ProcessingStep
  isBatch?: boolean
  batchJobs?: BatchJobItem[]
}

export type ProcessingStep = 
  | 'extracting' 
  | 'cleaning' 
  | 'structuring' 
  | 'finalizing'

export interface BatchJobItem {
  id: string
  videoUrl: string
  title: string
  duration: number
  status: JobStatus
  progress: number
  cost?: CostTracking
  error?: string
}

// MarkdownOutput.tsx
export interface MarkdownOutputProps {
  markdown: string
  cost?: CostTracking
  onCopy?: () => void
  onDownload?: () => void
}

// OutputToolbar.tsx
export interface OutputToolbarProps {
  wordCount: number
  tokenCount: number
  onCopy: () => void
  onDownload: () => void
  onShare?: () => void
  onTweet?: () => void
  jobId?: string
}

// LandingDemo.tsx
export interface LandingDemoProps {
  demoVideoUrl: string
  demoOutput: string
  trustBadges: {
    videosToday: number
    avgTokenReduction: number
  }
  onTryYourOwn: () => void
}

// SmartModeRecommendation.tsx
export interface SmartModeRecommendationProps {
  videoType: 'lecture' | 'tutorial' | 'podcast' | 'presentation'
  recommendedMode: CompressionMode
  confidence: number // 0-100
  socialProof?: string // "85% of users choose this"
}

// ROICalculator.tsx
export interface ROICalculatorProps {
  cost: number
  readingTimeSaved: number // minutes
  userHourlyRate?: number // optional, from user settings
  onRateChange?: (rate: number) => void
}

// UsageStatsBanner.tsx
export interface UsageStatsBannerProps {
  videosProcessed: number
  hoursSaved: number
  totalCost: number
  videosRemaining: number
  onUpgrade?: () => void
}

// LibraryCard.tsx
export interface LibraryCardProps {
  video: {
    id: string
    title: string
    thumbnailUrl: string
    duration: number
    compressionMode: CompressionMode
    processedAt: Date
    cost: number
    tokenSavings: number
    shareUrl?: string
  }
  onView: () => void
  onReprocess: () => void
  onShare: () => void
  onExport: () => void
}

// OutputComparisonView.tsx
export interface OutputComparisonViewProps {
  originalTranscript: string
  processedMarkdown: string
  analytics?: {
    tokenSavings: number
    readingTimeSaved: number
    readabilityScore: number
    processingTime: number
  }
  activeView: 'comparison' | 'output' | 'analytics'
  onViewChange: (view: 'comparison' | 'output' | 'analytics') => void
}

// QualityFeedback.tsx
export interface QualityFeedbackProps {
  jobId: string
  onFeedback: (positive: boolean, details?: string) => void
}

// UpgradeModal.tsx
export interface UpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  trigger?: 'limit_reached' | 'feature_gated' | 'manual'
  featureGated?: string // Which feature triggered the modal
}

// ProFeatureGate.tsx
export interface ProFeatureGateProps {
  featureName: string
  children: React.ReactNode
  showUpgradePrompt?: boolean
}
```

### 4.2 Extended Types (add to `types/index.ts`)

```typescript
// Video metadata from YouTube API
export interface VideoMetadata {
  title: string
  description?: string
  duration: number // in seconds
  channel?: string
  uploadDate?: Date
  videoType?: 'tutorial' | 'lecture' | 'podcast' | 'presentation'
  thumbnailUrl?: string
  videoId: string
}

// Batch processing request
export interface BatchProcessRequest {
  urls?: string[] // For single video list
  playlistUrl?: string // For playlist mode
  channelUrl?: string // For channel mode
  dateRange?: {
    start?: Date
    end?: Date
  }
  compressionMode: CompressionMode
  enableImageSampling: boolean
}

// Cost estimation (for UI preview)
export interface CostEstimate {
  videoCost: number
  imageCost: number
  total: number
  currency: 'USD'
  breakdown: {
    transcriptTokens: number
    cleaningTokens: number
    structuringTokens: number
    visualArbitrationTokens: number
    imageCount: number
  }
}

// User account and limits
export interface UserAccount {
  id: string
  email?: string
  tier: 'free' | 'pro'
  videosProcessed: number
  videosRemaining: number
  totalCost: number
  createdAt: Date
  subscriptionEndsAt?: Date // For Pro trial
}

// Library video entry
export interface LibraryVideo {
  id: string
  jobId: string
  videoUrl: string
  title: string
  thumbnailUrl: string
  duration: number
  compressionMode: CompressionMode
  enableImageSampling: boolean
  processedAt: Date
  cost: CostTracking
  markdown: string
  analytics: {
    tokenSavings: number
    readingTimeSaved: number
    readabilityScore: number
    processingTime: number
  }
  tags?: string[]
  folderId?: string
  shareUrl?: string
  isPublic?: boolean
}

// Share link
export interface ShareLink {
  jobId: string
  shareId: string
  createdAt: Date
  viewCount: number
  isPublic: boolean
}
```

---

## 5. Interaction Flow Diagram

### 5.1 Single Video Processing Flow

```
User Action                    UI State                    API Call
─────────────────────────────────────────────────────────────────────
1. Paste URL
   └─> VideoInput validates   → Shows preview card        → (none)
       via lib/youtube/        → Updates CostBadge
       transcript.ts           → Enables ProcessButton

2. Select Compression Mode
   └─> ModeSelector updates   → Updates CostBadge         → (none)
       local state            → Recalculates estimate

3. Toggle Image Sampling
   └─> ImageToggle updates    → Updates CostBadge         → (none)
       local state            → Shows cost delta

4. Click "Distill Knowledge"
   └─> ProcessButton disabled → Shows "Processing..."     → POST /api/process
       → ProgressDashboard     → Progress bar animates    → { url, mode, 
         appears               → Step indicator updates     imageSampling }
                                                          → Returns markdown
                                                             + cost

5. Processing Complete
   └─> OutputComparisonView → Shows "See the Magic" tab   → (none)
       appears               → Side-by-side comparison     → Save to library
       → QualityFeedback     → Thumbs up/down prompt      → (localStorage)
       → Share buttons       → Generate shareable link     → POST /api/share
       → ProcessButton reset → "Process Another"          → (none)
       → Copy button enabled → Ready to copy              → (none)
       → Achievement check   → "First Lecture" badge?      → (none)
       → Library prompt      → "Save to library?"         → (none)
```

### 5.2 Batch Processing Flow (Future)

```
User Action                    UI State                    API Call
─────────────────────────────────────────────────────────────────────
1. Select Batch Mode
   └─> BatchPanel expands    → Shows mode options        → (none)
       → DateRangePicker      → Shows video count
         appears (channel)

2. Click "Distill Knowledge"
   └─> ProcessButton disabled → Navigate to /jobs/[id]   → POST /api/process
       → BatchJobPage loads   → Shows job list            → { playlistUrl,
                                                             mode, 
                                                             imageSampling }
                                                          → Returns jobId

3. Poll Job Status
   └─> SSE or polling        → Updates each video        → GET /api/jobs/[id]
       → ProgressDashboard    → status in real-time       → Returns job status
         updates              → Shows per-video progress

4. Individual Videos Complete
   └─> Status icon updates   → ✅ for completed          → (none)
       → Cost badge updates   → Shows cumulative cost
       → Download available   → Per-video download

5. All Videos Complete
   └─> "Export All" button   → Downloads ZIP            → GET /api/jobs/[id]/export
       → Shows total cost     → Shows summary stats
```

### 5.3 Onboarding Flow (First-Time User)

```
User Action                    UI State                    API Call
─────────────────────────────────────────────────────────────────────
1. First Visit
   └─> LandingDemo shown      → Interactive demo visible → (none)
       → Empty input state     → "Try with your own" CTA
       → Trust badges visible   → Social proof displayed

2. Click "Try with Your Own"
   └─> Scrolls to input       → Input field focused      → (none)
       → OnboardingTour starts → Step 1: Welcome modal

3. Welcome Modal
   └─> Pre-fills suggested    → Video URL populated      → GET /api/suggestions
       video                  → Mode auto-selected       → (none)
       → "Let's go" button     → Ready to process

4. First Processing
   └─> Processing with        → Celebratory animation    → POST /api/process
       celebration            → Progress updates          → Returns markdown
       → OutputComparisonView  → "See the Magic" shown

5. Output Complete
   └─> "Create Account"       → Signup modal appears     → POST /api/auth/signup
       prompt                 → Save to library option    → Save to library
       → Library empty state  → Shows sample videos      → (none)
       → Achievement badge    → "First Video" unlocked   → (none)

6. Account Created
   └─> Library populated      → First video saved        → GET /api/library
       → Onboarding complete   → Tour dismissed           → (localStorage)
```

### 5.4 Conversion Flow (Free → Pro)

```
User Action                    UI State                    API Call
─────────────────────────────────────────────────────────────────────
1. Hit Free Limit (5 videos)
   └─> UsageLimitBanner       → "5 videos remaining"     → GET /api/usage
       → Counter updates       → Shows progress bar        → (none)

2. Process 5th Video
   └─> UpgradeModal appears   → "Upgrade to Pro" modal    → (none)
       → Pro benefits shown   → Feature comparison        → (none)
       → "Start 7-day trial"  → Pricing displayed        → (none)

3. Click Pro Feature (Image Sampling)
   └─> ProFeatureGate        → Tooltip: "Pro feature"   → (none)
       → UpgradeModal         → Highlights image sampling → (none)
       → "Unlock for $10/mo"  → CTA visible              → (none)

4. Batch Processing Attempt
   └─> BatchPanel disabled   → "Upgrade for batch"       → (none)
       → UpgradeModal         → Shows batch benefits      → (none)

5. Upgrade Click
   └─> Payment flow          → Stripe checkout           → POST /api/upgrade
       → Trial activated      → 7-day free trial starts   → Update user tier
       → Features unlocked    → All Pro features enabled  → (none)
```

### 5.5 Sharing & Viral Loop Flow

```
User Action                    UI State                    API Call
─────────────────────────────────────────────────────────────────────
1. Click "Share Output"
   └─> ShareModal opens      → Share options shown       → POST /api/share
       → Generates shareUrl   → yt2ts.app/share/[id]      → Creates share link
       → Copy button          → Link copied to clipboard   → (none)

2. Share Link Accessed
   └─> SharePage loads       → Public output viewer       → GET /api/share/[id]
       → Branding footer      → "Processed with YT2TS"     → Track view
       → "Try it yourself"    → CTA button visible        → (analytics)

3. Visitor Clicks CTA
   └─> Redirects to /        → Pre-fills demo video       → (none)
       → Onboarding starts   → New user flow begins       → (none)

4. Tweet Button Click
   └─> Opens Twitter         → Pre-filled tweet          → (none)
       → "Just distilled..."  → Includes share link        → (analytics)
```

### 5.6 Error Handling Flow

```
Error Type                    UI Response                 Recovery
─────────────────────────────────────────────────────────────────────
Invalid URL                   → Red border on input      → User fixes URL
                              → Error message below
                              → ProcessButton disabled

Video > 2 hours               → Warning banner           → Disable image sampling
                              → "Video too long"          → Suggest outline mode
                              → ProcessButton disabled

API Error (500)               → Error toast               → Retry button
                              → Error message in          → Shows last error
                                ProgressDashboard

Partial Batch Failure         → Failed items marked ❌    → Retry button per item
                              → Success items marked ✅   → Can retry individually
                              → Shows error message

Network Timeout               → "Processing taking       → Auto-retry (3x)
                              →  longer than expected"   → Manual retry button
                              → Progress paused

Free Tier Limit Reached       → UpgradeModal appears     → GET /api/usage
                              → "5 videos remaining"     → Shows Pro benefits
                              → ProcessButton disabled   → CTA: "Upgrade to Pro"

Pro Feature Gated             → ProFeatureGate overlay  → (none)
                              → Tooltip with upgrade CTA → UpgradeModal
                              → Feature disabled state   → Highlights benefit
```

---

## 6. Design Tokens & Styling

### 6.1 CSS Variables (add to `app/globals.css`)

```css
:root {
  /* Colors - Dark Mode Default */
  --bg-primary: #0a0a0a;
  --bg-secondary: #1a1a1a;
  --bg-tertiary: #2a2a2a;
  --text-primary: #e0e0e0;
  --text-secondary: #888888;
  --text-tertiary: #555555;
  
  /* Accent Colors */
  --accent-blue: #3b82f6;
  --accent-blue-hover: #2563eb;
  --accent-green: #10b981;
  --accent-red: #ef4444;
  --accent-yellow: #f59e0b;
  
  /* Borders */
  --border-color: #2a2a2a;
  --border-color-hover: #3a3a3a;
  --border-radius: 8px;
  --border-radius-lg: 12px;
  
  /* Typography */
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 350ms ease;
}

/* Light Mode (future) */
@media (prefers-color-scheme: light) {
  :root {
    --bg-primary: #ffffff;
    --bg-secondary: #f5f5f5;
    --bg-tertiary: #e5e5e5;
    --text-primary: #1a1a1a;
    --text-secondary: #666666;
    --text-tertiary: #999999;
    --border-color: #e0e0e0;
    --border-color-hover: #d0d0d0;
  }
}
```

### 6.2 Component-Specific Styles

**VideoInput**:
- Input field: Full width, monospace font, large padding
- Validation: Green checkmark on valid, red X on invalid
- Preview card: Subtle border, rounded corners, hover effect

**ModeSelector**:
- Cards: Grid layout (3 columns desktop, 1 column mobile)
- Selected: Blue border, subtle background highlight
- Hover: Border color change, slight scale transform

**ProcessButton**:
- Primary CTA: Large, prominent, blue background
- Disabled: Gray, reduced opacity, cursor not-allowed
- Processing: Pulsing animation, spinner icon

**ProgressDashboard**:
- Progress bar: Smooth gradient, animated fill
- Step indicator: Icons with connecting lines
- Batch list: Alternating row colors, status icons

**MarkdownOutput**:
- Split view: 50/50 on desktop, stacked on mobile
- Rendered: Syntax highlighting, figure thumbnails
- Raw: Monospace font, line numbers, copy-on-click

---

## 7. Responsive Breakpoints

### Desktop (>1024px)
- Two-column layout (input left, output right)
- Full feature set visible
- Side-by-side markdown views
- Hover states enabled

### Tablet (768-1024px)
- Stacked vertical layout
- All components visible
- Side-by-side markdown views (narrower)
- Touch-friendly tap targets

### Mobile (<768px)
- Single column layout
- Collapsible sections
- Raw markdown hidden by default (toggle button)
- Larger tap targets (min 44px)
- Bottom sheet for batch options

---

## 8. Accessibility Considerations

- **Keyboard Navigation**: All interactive elements focusable, logical tab order
- **Screen Readers**: ARIA labels for status updates, progress announcements
- **Color Contrast**: WCAG AA compliant (4.5:1 minimum)
- **Focus Indicators**: Visible focus rings on all interactive elements
- **Error Messages**: Clear, descriptive, associated with inputs
- **Loading States**: Announce progress changes to screen readers

---

## 9. Performance Optimizations

- **Lazy Loading**: Markdown renderer loaded only when output ready
- **Debouncing**: Cost estimate recalculation debounced (300ms)
- **Memoization**: Expensive calculations memoized (React.useMemo)
- **Code Splitting**: Batch page loaded on-demand
- **Image Optimization**: Thumbnails use Next.js Image component
- **SSE/WebSocket**: Real-time updates for batch processing (future)

---

## 10. Implementation Checklist

### Phase 1: Core Components (MVP)
- [ ] Create `app/components/VideoInput.tsx`
- [ ] Create `app/components/ModeSelector.tsx`
- [ ] Create `app/components/ImageToggle.tsx`
- [ ] Create `app/components/ProcessButton.tsx`
- [ ] Create `app/components/CostBadge.tsx`
- [ ] Update `app/globals.css` with design tokens
- [ ] Create persistent Header with UsageStatsBanner

### Phase 2: Value Demonstration (High Priority)
- [ ] Create `app/components/LandingDemo.tsx` (empty state)
- [ ] Create `app/components/SmartModeRecommendation.tsx`
- [ ] Create `app/components/ROICalculator.tsx`
- [ ] Create `app/components/OutputComparisonView.tsx`
- [ ] Create `app/components/QualityFeedback.tsx`
- [ ] Integrate markdown renderer (react-markdown or similar)

### Phase 3: Retention Features (Week 2)
- [ ] Create `app/library/page.tsx`
- [ ] Create `app/components/LibraryCard.tsx`
- [ ] Create `app/components/LibraryGrid.tsx`
- [ ] Implement library API routes (`/api/library`)
- [ ] Add search and filter functionality
- [ ] Create empty state with sample videos

### Phase 4: Conversion Features (Week 2)
- [ ] Create `app/components/UpgradeModal.tsx`
- [ ] Create `app/components/ProFeatureGate.tsx`
- [ ] Create `app/components/UsageLimitBanner.tsx`
- [ ] Implement user account system (free/pro tiers)
- [ ] Add usage tracking and limits
- [ ] Create payment integration (Stripe)

### Phase 5: Viral Loop (Week 3)
- [ ] Create `app/share/[jobId]/page.tsx`
- [ ] Create `app/components/ShareModal.tsx`
- [ ] Implement share API routes (`/api/share`)
- [ ] Add social sharing buttons (Twitter, etc.)
- [ ] Track share analytics

### Phase 6: Onboarding (Week 3)
- [ ] Create `app/onboarding/page.tsx`
- [ ] Create `app/components/OnboardingTour.tsx`
- [ ] Create `app/components/WelcomeModal.tsx`
- [ ] Implement suggested video pre-fill
- [ ] Add achievement system

### Phase 7: Progress & Output (Week 1)
- [ ] Create `app/components/ProgressDashboard.tsx`
- [ ] Create `app/components/MarkdownOutput.tsx`
- [ ] Create `app/components/OutputToolbar.tsx`
- [ ] Add share buttons to toolbar

### Phase 8: Batch Support (Month 2)
- [ ] Create `app/components/BatchPanel.tsx`
- [ ] Create `app/jobs/[id]/page.tsx`
- [ ] Implement job status polling/SSE
- [ ] Add batch job list component

### Phase 9: Polish & Optimization
- [ ] Add loading skeletons
- [ ] Implement error boundaries
- [ ] Add toast notifications
- [ ] Optimize responsive breakpoints
- [ ] Add keyboard shortcuts
- [ ] Implement copy-to-clipboard
- [ ] Add Chrome extension CTA
- [ ] Implement A/B testing framework
- [ ] Add analytics tracking (conversion, retention, virality)

---

## 11. Monetization Strategy

### Freemium Model

**Free Tier**:
- 5 videos per month
- Text-only processing (no image sampling)
- Single video processing only
- Basic library (no folders/tags)
- Standard processing queue

**Pro Tier** ($10/month or $100/year):
- Unlimited videos
- Smart image sampling enabled
- Batch processing (playlists & channels)
- Priority processing queue
- Advanced library (folders, tags, search)
- API access (future)
- 7-day free trial

### Conversion Tactics

1. **Value First**: Free tier must be genuinely useful (5 videos is enough to demonstrate value)
2. **Natural Limits**: Hit limits during active usage (not immediately)
3. **Feature Gates**: Pro features visible but gated (creates desire)
4. **Social Proof**: Show usage stats, trust badges, recommendations
5. **Urgency**: Limited-time offers for new users
6. **ROI Calculator**: Show value vs cost (time saved, hourly rate)

### Revenue Optimization

- **Cost Recovery**: Display ROI calculator showing value > cost
- **Upsell Timing**: Show upgrade prompts at moments of value realization
- **Retention**: Library creates habit loop, drives return visits
- **Virality**: Share links drive new user acquisition
- **Enterprise**: API access and bulk processing for teams

## 12. A/B Testing Plan

### Tests to Run

1. **Mode Selector Design**
   - A: Current card-based selector
   - B: Dropdown selector
   - Metric: Time to selection, conversion rate

2. **Pricing Display**
   - A: Show cost prominently
   - B: Show ROI/value prominently
   - Metric: Upgrade rate, processing completion

3. **Upgrade Modal Timing**
   - A: Show after 5th video
   - B: Show after 3rd video with preview
   - Metric: Upgrade rate, retention

4. **Landing Demo**
   - A: Interactive demo visible
   - B: Static demo with CTA
   - Metric: First video processing rate

5. **Share CTA Placement**
   - A: In output toolbar
   - B: Separate prominent button
   - Metric: Share rate, viral coefficient

## 13. Analytics & Tracking

### Events to Track

**Acquisition**:
- Page views (landing, library, share pages)
- Source attribution (direct, social, referral)
- Chrome extension installs

**Activation**:
- First video processed
- Account creation
- Onboarding completion

**Engagement**:
- Videos processed per user
- Library visits
- Reprocessing actions
- Share link clicks

**Conversion**:
- Upgrade modal views
- Upgrade clicks
- Trial starts
- Paid conversions

**Retention**:
- 7-day active users
- 30-day active users
- Return visits
- Library usage

**Virality**:
- Shares created
- Share link views
- Share-to-signup conversion

## 14. Next Steps

1. **Review enhanced design** with stakeholders
2. **Set up component library** (recommend shadcn/ui for speed)
3. **Implement Phase 1 & 2** (core + value demonstration)
4. **Set up analytics** (PostHog, Mixpanel, or Vercel Analytics)
5. **Test with real API responses** from `/api/process`
6. **Launch MVP** with free tier
7. **Monitor metrics** and iterate based on data
8. **Add conversion features** (Phase 4) after validating core value
9. **Implement viral loop** (Phase 5) to drive growth
10. **Optimize** based on A/B test results

---

**Document Version**: 2.0 (Enhanced for Conversion & Monetization)  
**Last Updated**: 2024  
**Status**: Ready for Implementation  
**Focus**: Maximize conversion, retention, and revenue while maintaining professional tool aesthetic

