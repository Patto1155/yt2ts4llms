<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# Product Context

## Why This Exists

Turn YouTube into LLM-readable knowledge. The problem: YouTube videos contain vast amounts of information, but LLMs can't directly consume video content. Transcripts are messy, verbose, and full of verbal entropy. This engine transforms raw transcripts into clean, structured markdown that preserves 100% of the information while being optimized for both human reading and LLM consumption.

## User Journey

1. **Paste URL**: User pastes a YouTube URL into the interface
2. **Select Mode**: User chooses compression mode (Dense, Readable, or Outline)
3. **Enable Image Sampling** (optional): User toggles image sampling with cost-aware checkbox showing price impact
4. **Wait**: System processes video through multi-prompt pipeline
5. **Copy Markdown**: Single click copies entire markdown to clipboard

## Value Proposition

**"10 lectures in 1 prompt"** - Users can process multiple educational videos, paste all the markdown into a single LLM prompt, and get comprehensive answers that synthesize across all videos. The LLM "knows" every video in detail, able to answer cross-lecture questions or synthesize themes.

## Cost-Awareness Requirement

The image sampling checkbox must show price impact. Users need to understand:
- Cost per minute for text-only mode
- Additional cost per minute for image-sampling mode
- Estimated total cost before processing starts
- Real-time cost tracking during processing

This ensures users can make informed decisions about when to enable image sampling vs. relying on text descriptions alone.

## Target Users

- **Students**: Processing lecture series for comprehensive study materials
- **Researchers**: Converting conference talks and presentations into searchable knowledge bases
- **Content Creators**: Analyzing competitor content or industry trends
- **LLM Power Users**: Building custom knowledge bases from video content

## Success Metrics

- **Information Preservation**: 100% factual content retained (measured by manual review)
- **Processing Speed**: < 5 minutes for 1-hour video (text-only)
- **Cost Efficiency**: < $0.50 per hour of video (text-only mode)
- **User Satisfaction**: Copy-to-clipboard works flawlessly, markdown is publication-quality

