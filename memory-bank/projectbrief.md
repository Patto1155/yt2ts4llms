<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# Project Brief: Video Knowledge Distillation Engine

## Vision Statement

You're building a **video knowledge distillation engine** that turns YouTube links into elegant, paraphrased markdown documents, designed to be read by humans *and* fed to LLMs in bulk.

## Core Experience

A user pastes a YouTube URL. The app extracts the native transcript, then routes it through a multi-prompt pipeline that cleans, restructures, and enriches it. The output is a visually-compelling markdown file that preserves 100% of the video's information while stripping verbal entropy ("ums," repetitions, false starts).

## Compression Modes

Users can select from multiple compression levels—not rigid token targets, but flexible modes:

- **Dense**: Maximum information density, minimal fluff. For LLM consumption and prompt stuffing.
- **Readable**: Balanced prose with natural flow. For human study and reference.
- **Outline**: High-level structure with key points. For skimming and quick overviews.

## Non-Negotiable Requirement

**100% information preservation, only remove verbal entropy.** The system must never lose factual content, technical details, or substantive information. Only remove:
- Filler words ("um", "uh", "like")
- Repetitions and false starts
- Verbal tics and stutters
- Redundant phrasing

## Smart Media Handling

For visual content, the system intelligently *chooses* between showing and telling. It samples frames from slide transitions, text screens, and diagrams, then passes them to a vision-capable LLM. The model decides: *"Should I embed this image as Figure 1, or can I compress three slides into a single sentence?"* This keeps costs low and tokens lower, while ensuring critical visuals aren't lost to description alone. Users enable image sampling with a cost-aware checkbox; when disabled, the system defaults to written summaries of visual sequences.

## Podcast Persona

For conversational content, the pipeline identifies speakers and paraphrases their exchange into fluid prose: *"Sarah asked about token limits; David explained Flash's 1M+ context window before turning to cost tradeoffs."* No verbatim transcripts—just the narrative arc with full informational fidelity.

## Human + Machine Design

The final document is publication-quality: clear headings, logical flow, and figure references that make sense on paper. A single click copies the entire text to clipboard, making it trivial for a user to paste 10 lecture distillations into one LLM prompt. The LLM then "knows" every video in detail, able to answer cross-lecture questions or synthesize themes, while the human retains a readable, searchable archive.

## Batching Requirements

This app must enable batching. Users should eventually be able to:

- **Single Videos**: Paste a simple list of individual YouTube video links
- **Playlists**: Provide a YouTube PLAYLIST link, which automatically converts all videos within it
- **Channels**: Provide a link to an entire YouTube channel, with the ability to choose a date range (e.g., last year, last 2 years) for how far back in the channel's history to process

## Architecture Foundation

This isn't one prompt—it's a **pipeline**: a *cleaning* prompt, a *structuring* prompt (video-type-aware), and a *visual arbitration* prompt. Together, they ensure robustness across any length or genre, from 5-minute tutorials to 3-hour conference keynotes.

