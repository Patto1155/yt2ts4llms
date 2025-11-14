<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# Active Context

## CURRENT FOCUS

**MVP Development - Single video processing with sync API route**

We are building the minimum viable product that processes a single YouTube video synchronously and returns markdown immediately. This establishes the core pipeline before adding async complexity.

## NEXT STEPS

Prioritize the Week 1 checklist from architecture:

1. Set up Next.js 14 project with TypeScript ✅
2. Deploy to Vercel with environment variable config
3. Integrate yt-dlp via Hetzner VPS with HTTP endpoint
4. Build transcript extraction service
5. Create 3-prompt LLM pipeline (Cleaner, Structurer, Visual Arbitrator)
6. Implement cost tracking per job ✅
7. Build single-video API route (sync) ✅ (skeleton)
8. Implement UI components (Phase 1 & 2 from ui-design.md):
   - Core components (VideoInput, ModeSelector, ProcessButton, etc.)
     - VideoInput + ModeSelector implemented with validation and styling (2025-11-14)
     - ImageToggle, ProcessButton, CostBadge, and header usage banner live with cost awareness (2025-11-14)
   - Value demonstration components (LandingDemo, SmartModeRecommendation, ROICalculator, OutputComparisonView)
9. Add copy-to-clipboard UI component
10. Test with 5 videos (1 min, 10 min, 30 min, 1 hr, 2 hr)

## ACTIVE DECISIONS

### Architecture Decisions
- **Using Next.js API routes for MVP**: Will migrate to Cloudflare Workers after batching launch
- **QStash from day one**: Even though MVP is sync, we'll set up the queue infrastructure to enable seamless async migration
- **Cost tracking mandatory**: Every job must track tokens, images, and video length for billing and optimization

### Implementation Patterns
- **All video processing must be job-tracked**: Even if sync, create job records to enable future async migration
- **Structured logging**: Log all LLM calls, costs, and processing times for optimization
- **Error handling**: Always return partial results if possible, never fail silently
- **Temporary metadata preview**: Home page derives thumbnail + video ID client-side until YouTube metadata service lands
- **Cost scaffolding**: UI computes estimates client-side using published per-minute rates until backend estimator is available

### Design Decisions
- **Markdown format**: Use standard markdown with figure references for images
- **Compression modes**: Implement as LLM prompt variations, not post-processing
- **Image sampling**: MVP will skip this, but architecture must support it
- **UI Design Philosophy**: Every element serves (a) demonstrate value, (b) reduce friction, or (c) drive conversion
- **Freemium Model**: Free tier (5 videos/month) valuable enough to create habit, Pro tier ($10/mo) irresistible
- **Retention Strategy**: Library page creates habit loop, share links create viral loop
- **Conversion Strategy**: Value-first approach, natural limits, feature gates, social proof, ROI calculator

### Codebase Structure (Implemented)
- **App Router**: Using Next.js 14 App Router (`app/` directory)
- **TypeScript**: Strict mode enabled, all files typed
- **Modular Architecture**: Separated concerns into `lib/` modules:
  - `lib/cost/` - Cost tracking system
  - `lib/jobs/` - Job tracking (in-memory for MVP, Redis-ready)
  - `lib/llm/` - 3-prompt pipeline skeleton
  - `lib/youtube/` - Transcript extraction placeholder
- **API Route**: Sync endpoint at `app/api/process/route.ts` (MVP pattern)
- **Type Safety**: Centralized types in `types/index.ts`

## PATTERNS TO FOLLOW

1. **Job Tracking Pattern**: Every video processing operation creates a job record with:
   - Job ID (UUID)
   - Status (pending, processing, completed, failed)
   - Cost tracking
   - Progress percentage
   - Error messages (if failed)

2. **LLM Pipeline Pattern**: Always use the 3-stage pipeline:
   - Cleaner → Structurer → Visual Arbitrator
   - Each stage is a separate LLM call
   - Pass context between stages explicitly

3. **Cost Tracking Pattern**: Track costs at every step:
   - Token usage (input/output) per LLM call
   - Image processing costs
   - Video length for per-minute calculations
   - Store in job record for billing

4. **Error Handling Pattern**: 
   - Never throw unhandled errors
   - Always return partial results if possible
   - Log errors with context for debugging
   - Allow retry for failed jobs

## BLOCKERS

None currently. All dependencies are available and architecture is defined.

## NOTES

- MVP focuses on text-only processing. Image sampling will be added in Month 3.
- The sync API route will be refactored to async in Week 2, but the core pipeline logic remains the same.
- Cost tracking is critical from day one to prevent runaway costs and enable billing.

