<!-- MEMORY BANK RULES - READ BEFORE EVERY TASK -->
<!--
1. I MUST read ALL Memory Bank files before starting ANY work
2. I MUST update progress.md and todo.md after every completed subtask
3. I MUST add notes under completed items, not in separate sections
4. I MUST check for BLOCKED items before starting work
5. I MUST follow the architecture decisions in systemPatterns.md unless explicitly told to change them
6. I MUST track all implementation decisions in activeContext.md
-->

# System Patterns

## 3-Prompt LLM Pipeline

The core processing engine uses a three-stage pipeline:

### Stage 1: Cleaner
- **Purpose**: Remove verbal entropy while preserving all information
- **Input**: Raw transcript from YouTube
- **Output**: Cleaned transcript with filler words removed, repetitions consolidated, false starts eliminated
- **Key Rule**: Never remove factual content, only verbal noise

### Stage 2: Structurer
- **Purpose**: Reorganize content into logical, publication-quality markdown
- **Input**: Cleaned transcript + video metadata (title, description, duration)
- **Output**: Structured markdown with headings, sections, and logical flow
- **Video-Type Awareness**: Adapts structure based on detected video type:
  - **Tutorial**: Step-by-step format with numbered instructions
  - **Lecture**: Section-based with topic headings
  - **Podcast**: Speaker-identified dialogue with narrative flow
  - **Presentation**: Slide-based structure with visual references

### Stage 3: Visual Arbitrator
- **Purpose**: Decide when to embed images vs. describe them in text
- **Input**: Structured markdown + sampled frames (if image sampling enabled)
- **Output**: Final markdown with embedded images or text descriptions
- **Decision Logic**: LLM scores frame relevance:
  - High relevance (diagrams, code screenshots, complex visuals) → Embed as Figure
  - Medium relevance (simple slides, text screens) → Compress to description
  - Low relevance (talking head, transitions) → Skip or minimal description

## Chunking Strategy for Long Videos

For videos exceeding LLM context limits (practical limit: 2 hours):

- **Chunk Size**: 80% of context window
- **Overlap**: 10% overlap between chunks to preserve continuity
- **Processing**: Sequential processing with state preservation
- **Reassembly**: Merge chunks maintaining narrative flow and removing duplicate overlap content

**Example**: For 128K token context, use 100K token chunks with 10K token overlap.

## Image Sampling Logic

When image sampling is enabled:

1. **Frame Extraction**: Sample frames at:
   - Every 30 seconds (regular sampling)
   - Keyframe detection (scene transitions, slide changes)
   - Text screen detection (OCR-triggered sampling)

2. **Relevance Scoring**: Vision-capable LLM scores each frame:
   - **Score 0.8-1.0**: Critical visual (diagram, code, complex chart) → Embed as Figure
   - **Score 0.5-0.8**: Useful visual (slide, simple chart) → Compress to description
   - **Score < 0.5**: Low value (talking head, transition) → Skip

3. **Cost Optimization**: Limit to 10-15 images per hour of video to control costs

4. **Show vs. Tell Decision**: LLM makes final call based on:
   - Information density of visual
   - Whether text description would lose critical detail
   - Token cost vs. information value tradeoff

## Video-Type Auto-Detection

The system automatically detects video type to optimize processing:

- **Tutorial**: Detected by keywords ("step", "how to", "tutorial"), structured format
- **Lecture**: Detected by length (> 30 min), educational keywords, section breaks
- **Podcast**: Detected by multiple speakers, conversational patterns, interview keywords
- **Presentation**: Detected by slide transitions, presentation keywords, structured format

Detection happens during transcript analysis and influences:
- Structuring prompt selection
- Image sampling strategy
- Output format optimization

## Podcast Speaker Identification Pattern

For conversational content:

1. **Speaker Detection**: Identify distinct speakers from transcript patterns:
   - Name mentions ("Sarah:", "David said")
   - Voice pattern analysis (if available)
   - Turn-taking patterns

2. **Paraphrasing Strategy**: Convert dialogue to narrative prose:
   - **Before**: "Sarah: What about token limits? David: Flash has a 1M+ context window."
   - **After**: "Sarah asked about token limits; David explained Flash's 1M+ context window before turning to cost tradeoffs."

3. **Preservation Rules**: Maintain:
   - All questions asked
   - All answers provided
   - Key quotes (if particularly impactful)
   - Speaker attributions (when contextually important)

4. **Narrative Flow**: Ensure the paraphrased content reads as coherent prose while preserving the conversational arc and all informational content.

