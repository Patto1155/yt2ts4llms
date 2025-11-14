# YT2TS4LLMs - Video Knowledge Distillation Engine

Transform YouTube videos into elegant, paraphrased markdown documents optimized for both human reading and LLM consumption.

## Architecture

Built with Next.js 14 (App Router), TypeScript, OpenAI GPT-4o, and designed for Vercel deployment.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Configure your `.env` file with:
   - OpenAI API key (required)
   - yt-dlp service URL (required for transcript extraction)
   - Other services (optional for MVP)

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── process/       # Video processing endpoint
│   ├── components/        # React components
│   └── page.tsx           # Main page
├── lib/                   # Shared utilities
│   ├── llm/              # LLM pipeline (Cleaner, Structurer, Visual Arbitrator)
│   ├── youtube/          # YouTube transcript extraction
│   ├── cost/             # Cost tracking
│   └── jobs/             # Job tracking
├── types/                 # TypeScript type definitions
└── memory-bank/          # Project documentation
```

## Development

- **Type checking**: `npm run type-check`
- **Linting**: `npm run lint`
- **Build**: `npm run build`

## Documentation

See `/memory-bank/` for complete project documentation including:
- Architecture decisions
- System patterns
- Technical context
- Active context and progress

## License

MIT

