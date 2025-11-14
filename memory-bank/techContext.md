<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# Technical Context

## Stack Components

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Deployment**: Vercel (MVP), Cloudflare Pages (future consideration)
- **Justification**: Full-stack React with excellent DX, built-in API routes for MVP, easy migration to separate backend later

### Backend Runtime
- **MVP**: Next.js API routes + Vercel (zero config, instant deploy)
- **Future**: Cloudflare Workers (better cost control at scale: $0.15/million requests vs $0.40 on Vercel)
- **Migration Path**: API routes → separate Express service → Cloudflare Workers

### Queue System
- **Service**: Upstash Redis + QStash
- **Justification**: Serverless queue with HTTP API, perfect for solo dev. Handles retries, rate limiting, dead letter queues. $1/month for 100k messages.
- **Usage**: Even MVP should use queue for future-proofing, even if processing is synchronous

### Database & Storage
- **Ephemeral State**: Upstash Redis (job state, queues)
- **Persistent Storage**: Cloudflare R2 (markdown files, transcripts)
- **Justification**: Redis for job state/queues, R2 for cheap markdown storage ($0.015/GB/month). Avoid complex DB migrations early on.

### LLM SDK
- **Provider**: OpenAI
- **SDK**: OpenAI Node.js SDK
- **Models**: GPT-4o (vision, high quality) / GPT-4o-mini (cost optimization)
- **Justification**: Best vision capabilities for image sampling, reliable function calling for structured output. Easy cost tracking via usage tokens.

### YouTube Integration
- **Transcript Extraction**: yt-dlp (via Hetzner VPS)
- **Metadata**: YouTube Data API v3
- **Justification**: yt-dlp bypasses API quotas for transcripts, Data API for playlist/channel metadata. Hetzner CX11 ($4/month) handles rate limits.

## MVP Sync Route Pattern

**MVP Implementation** (Week 1):
```javascript
// Next.js API route (sync)
export async function POST(req) {
  const { url } = await req.json();
  const transcript = await getTranscript(url);
  const cleaned = await cleanTranscript(transcript);
  const structured = await structureContent(cleaned);
  return Response.json({ markdown: structured });
}
```

**Future Async Pattern** (Week 2+):
```javascript
// API route returns job ID immediately
export async function POST(req) {
  const { url, options } = await req.json();
  const jobId = await createJob(url, options);
  await qstash.publish({ url, options, jobId });
  return Response.json({ jobId });
}

// Worker processes asynchronously
export async function queue(batch, env) {
  for (const message of batch.messages) {
    const { url, options, jobId } = JSON.parse(message.body);
    await processVideo(url, options, jobId);
  }
}
```

## Cost Tracking Implementation

**Per-Job Cost Tracking**:
```javascript
const costTracker = {
  tokens: { input: 0, output: 0 },
  images: 0,
  videoLength: 0, // in minutes
  calculate: () => ({
    total: (tokens.input * 0.005 + tokens.output * 0.015) / 1000 + images * 0.0075,
    currency: 'USD'
  })
}
```

**Cost Per Minute Estimates**:

| Mode | GPT-4o | GPT-4o-mini | Images | Total/Min |
|------|--------|-------------|--------|-----------|
| Text-only | $0.004 | $0.0006 | $0 | $0.0046 |
| Image-sampling | $0.004 | $0.0006 | $0.0075* | $0.0121 |

*Assumes 1 image per 2 minutes, 1024x1024 resolution

**User Metering**:
- **Free tier**: 60 minutes/month (text-only)
- **Pro tier**: $10/month + usage
- **Enterprise**: $50/month + discounted usage
- **Hard limits**: Auto-stop at $50/job, $200/month

## Key Constraints

### YouTube API Quotas
- **Limit**: 10,000 units/day
- **Cost**: Playlist items cost 1 unit each
- **Solution**: yt-dlp for transcripts (no quota), Data API only for metadata
- **Fallback**: Cache channel/playlist metadata for 24h

### LLM Rate Limits
- **GPT-4o**: 10K TPM (tokens per minute)
- **GPT-4o-mini**: 80K TPM
- **Solution**: QStash queue with rate limiting, exponential backoff
- **Monitoring**: Track tokens per job, auto-downgrade to 4o-mini for long videos

### Max Video Length
- **Practical Limit**: 2 hours (GPT-4o context = 128K tokens)
- **Solution**: Chunk transcript into 30-min segments, process serially
- **Cost**: ~$0.50 for 2-hour video (text-only), ~$2.50 with image sampling

### File Size Considerations
- **Transcript Storage**: ~50KB per hour of video
- **Markdown Storage**: ~100KB per hour of video (with images: ~500KB)
- **R2 Storage**: Effectively unlimited for MVP scale

## Partial Failure Handling

**Strategy**: Job-level retries (3x), then mark as failed with partial output

**User Experience**: Show "Video 37/50 failed - retry?" with partial results

**Storage**: Save intermediate state every 10 minutes

**Implementation**: Use QStash dead letter queue for failed jobs, allow manual retry

