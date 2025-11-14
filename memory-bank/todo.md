<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# Master Todo List

## Rules for Updates (MANDATORY)

1. **When completing a step**: Move it to "Completed" section and add a sub-bullet with your initials and date: `- Completed by: @dev 2024-01-15`

2. **When adding notes**: Always add them UNDER the completed step as indented bullets

3. **When blocking**: Add "BLOCKED:" prefix and note the dependency

4. **When changing scope**: Strike-through the old text and add a new line with "UPDATED:" prefix

5. **Before starting ANY coding task**: Read this entire file first

## Week 1 MVP (Sync Processing)

- [x] Set up Next.js 14 project with TypeScript
- [ ] Deploy to Vercel with environment variable config
- [ ] Integrate yt-dlp via Hetzner VPS with HTTP endpoint
- [ ] Build transcript extraction service
- [ ] Create 3-prompt LLM pipeline (Cleaner, Structurer, Visual Arbitrator)
- [x] Implement cost tracking per job
- [x] Build single-video API route (sync) - skeleton created
- [ ] Implement UI components (Phase 1: Core Components)
  - [x] ImageToggle.tsx
  - [x] ProcessButton.tsx
  - [x] CostBadge.tsx
  - [x] Persistent Header with UsageStatsBanner
- [x] Implement UI components (Phase 2: Value Demonstration)
  - [x] LandingDemo.tsx (empty state) - Completed UI implementation with demo content, trust badges, and CTA
  - [x] SmartModeRecommendation.tsx - Implemented video-type detection and social proof messaging
  - [x] ROICalculator.tsx - Built cost-benefit calculator with adjustable hourly rate
  - [x] OutputComparisonView.tsx - Created tabbed interface for comparing outputs, analytics, and markdown rendering
  - [x] QualityFeedback.tsx - Added thumbs up/down feedback component
  - [x] Add copy-to-clipboard UI component - Integrated into OutputComparisonView.tsx toolbar
- [ ] Add copy-to-clipboard UI component
- [ ] Test with 5 videos (1 min, 10 min, 30 min, 1 hr, 2 hr)

## Week 2 (Async Foundation)

- [ ] Set up Upstash Redis and QStash
- [ ] Create job queue system
- [ ] Implement SSE progress updates
- [ ] Add Cloudflare R2 storage
- [ ] Refactor API route to return job ID immediately

## Month 2 (Batching)

- [ ] YouTube Data API integration for metadata
- [ ] Playlist link parsing and expansion
- [ ] Batch job orchestration
- [ ] Channel link processing with date range filter

## Month 3 (Image Sampling)

- [ ] Frame extraction every 30s + keyframes
- [ ] Vision model integration for relevance scoring
- [ ] "Show vs Tell" arbitration logic
- [ ] Cost-aware image sampling toggle in UI

## Completed

- [x] Architecture planning and stack selection
  - Decided on Next.js 14, Upstash QStash, Cloudflare R2, OpenAI SDK
  - Documented cost model ($0.0046/min text-only, $0.0121/min with images)
  - Defined MVP vs Future architecture
  - Completed by: @dev 2024-01-15

- [x] Memory Bank initialization
  - Created all core Memory Bank files
  - Established documentation structure and update rules
  - Completed by: @dev 2024-01-15

- [x] Set up Next.js 14 project with TypeScript
  - Created Next.js 14 project with App Router
  - Configured TypeScript with strict mode
  - Set up project structure: app/, lib/, types/
  - Created API route skeleton at app/api/process/route.ts
  - Implemented cost tracking system (lib/cost/tracker.ts)
  - Created job tracking system (lib/jobs/)
  - Set up LLM pipeline skeleton (lib/llm/pipeline.ts)
  - Created YouTube transcript service placeholder (lib/youtube/transcript.ts)
  - Added .env.example with all required environment variables
  - Configured ESLint and Next.js config
  - Completed by: @dev 2024-01-15

- [x] UI design specification created and enhanced
  - Created comprehensive UI design document (memory-bank/ui-design.md)
  - Defined wireframes, component hierarchy, TypeScript interfaces
  - Documented interaction flows for all user journeys
  - Enhanced with conversion, retention, and monetization features:
    - Landing page demo, library page, output comparison view
    - Smart mode recommendations, ROI calculator, usage stats
    - Social sharing, freemium gates, onboarding flow
  - Added monetization strategy, A/B testing plan, analytics requirements
  - Created 9-phase implementation checklist
  - Completed by: @dev 2024-01-15

- [x] Phase 1 UI components kickoff
  - Built `VideoInput.tsx` with validation, helper copy, and thumbnail preview
  - Built `ModeSelector.tsx` with recommended state messaging
  - Updated `app/globals.css` with design tokens and panel styling
  - Completed by: @assistant 2025-11-14

- [x] Phase 1 UI components – cost & controls
  - Implemented `ImageToggle.tsx`, `ProcessButton.tsx`, and `CostBadge.tsx` with cost awareness
  - Added `AppHeader` + `UsageStatsBanner` scaffolding
  - Completed by: @assistant 2025-11-14
