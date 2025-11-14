# Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key (required)
- yt-dlp service URL (required for transcript extraction)

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**

   Create a `.env` file in the project root with the following variables:

   ```env
   # Required for MVP
   OPENAI_API_KEY=your_openai_api_key_here
   YT_DLP_SERVICE_URL=http://your-hetzner-vps:3000

   # Optional (for future features)
   UPSTASH_REDIS_REST_URL=
   UPSTASH_REDIS_REST_TOKEN=
   QSTASH_CURRENT_SIGNING_KEY=
   QSTASH_NEXT_SIGNING_KEY=
   R2_ACCOUNT_ID=
   R2_ACCESS_KEY_ID=
   R2_SECRET_ACCESS_KEY=
   R2_BUCKET_NAME=
   R2_ENDPOINT=
   YOUTUBE_API_KEY=
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Verify Setup**
   - Open [http://localhost:3000](http://localhost:3000)
   - Check that the API route is accessible at `/api/process`

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── process/      # Video processing endpoint (sync MVP)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── lib/                   # Shared utilities
│   ├── cost/             # Cost tracking system
│   │   └── tracker.ts    # CostTracker class
│   ├── jobs/             # Job tracking
│   │   ├── store.ts      # In-memory job store (MVP)
│   │   └── types.ts      # Job utilities
│   ├── llm/              # LLM pipeline
│   │   └── pipeline.ts   # 3-stage pipeline skeleton
│   └── youtube/          # YouTube integration
│       └── transcript.ts # Transcript extraction placeholder
├── types/                 # TypeScript definitions
│   └── index.ts          # Core types
└── memory-bank/          # Project documentation
```

## Next Steps

1. **Deploy to Vercel** (Week 1)
   - Connect GitHub repository
   - Configure environment variables in Vercel dashboard
   - Deploy automatically on push

2. **Implement Core Features** (Week 1)
   - Integrate yt-dlp service for transcript extraction
   - Implement 3-prompt LLM pipeline
   - Build UI with copy-to-clipboard

3. **Add Async Processing** (Week 2)
   - Set up Upstash QStash
   - Migrate to async job processing
   - Add progress updates via SSE

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Type check without emitting files

## Architecture Notes

- **MVP**: Synchronous API route processing
- **Future**: Async queue system with QStash
- **Storage**: In-memory job store (MVP) → Redis (Week 2)
- **Cost Tracking**: Implemented from day one
- **Job Tracking**: Even sync processing creates job records for future migration

