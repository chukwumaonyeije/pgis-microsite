# PGIS Website Design Brainstorm

## Context
A public-facing discovery site for the Performance Glycemic Intelligence System — an open-source framework built by Dr. Chukwuma Onyeije, a 60-year-old African American MFM physician, endurance athlete, and Type 2 diabetic. The site should feel clinical yet human, data-driven yet personal, and inspire both physician-developers and people with T2D.

---

<response>
<probability>0.07</probability>
<idea>

**Design Movement**: Clinical Brutalism meets Biomedical Data Visualization
**Core Principles**:
1. Raw data aesthetics — numbers, grids, and waveforms as decoration
2. High-contrast dark-field with neon signal colors (clinical monitor aesthetic)
3. Asymmetric editorial layouts with strong typographic hierarchy
4. Deliberate tension between clinical precision and human vulnerability

**Color Philosophy**: Deep obsidian (#0a0a0f) background. Cyan (#00d9ff) as the primary signal — the color of CGM trend lines and heart monitors. Purple (#9c27b0) as secondary — the color of code syntax and metabolic complexity. Amber (#ffc107) for caution/yellow states. Green (#4caf50) for clearance. White for primary text. The palette is drawn directly from the PGIS traffic-light model.

**Layout Paradigm**: Full-bleed hero with the generated image. Below: a two-column asymmetric editorial layout — wide left content column, narrow right "data panel" sidebar showing live-style metrics. Sections break with diagonal clip-path dividers. No centered card grids.

**Signature Elements**:
1. Animated CGM-style glucose trend line as a decorative SVG separator
2. Traffic light status badge (GREEN/YELLOW/RED) as a recurring UI motif
3. Code block callouts with syntax highlighting embedded in prose sections

**Interaction Philosophy**: Hover states reveal data — metric cards flip to show clinical context. Scroll-triggered entrance animations mimic data loading on a medical monitor. CTA buttons pulse like a heartbeat on hover.

**Animation**: Framer Motion entrance animations — sections slide in from left/right as if data is streaming in. The hero CGM line draws itself on load. Metric numbers count up from zero.

**Typography System**: Display: "Space Grotesk" (bold, geometric, technical). Body: "IBM Plex Sans" (clinical, readable, trustworthy). Code: "JetBrains Mono". Hierarchy: 72px display → 36px section heads → 18px body → 13px data labels.

</idea>
</response>

<response>
<probability>0.06</probability>
<idea>

**Design Movement**: Warm Medical Humanism — the antithesis of cold tech
**Core Principles**:
1. The physician's story is the hero — personal narrative over product specs
2. Warm, earthy tones softened by clinical precision accents
3. Magazine-style editorial layout with generous whitespace
4. Accessibility and readability as primary design values

**Color Philosophy**: Off-white (#fafaf7) background. Deep forest green (#1a3d2b) as primary — representing health, growth, and vitality. Warm amber (#e8a020) as accent. Charcoal (#2d2d2d) for text. The palette evokes a premium health journal, not a tech startup.

**Layout Paradigm**: Tall hero with the image, then a single-column long-form reading experience with pull quotes and inset data panels. Like a New England Journal of Medicine feature article crossed with a personal memoir.

**Signature Elements**:
1. Large pull quotes in forest green italic type
2. Inset "Clinical Note" boxes with left border accent
3. Author byline card with photo placeholder and credentials

**Interaction Philosophy**: Minimal — the content is the experience. Smooth scroll. Subtle paragraph fade-ins. No gimmicks.

**Animation**: Gentle fade-in on scroll. No distracting motion. Typography-first.

**Typography System**: Display: "Playfair Display" (editorial, authoritative, warm). Body: "Source Serif 4" (readable, medical journal feel). Accent: "Space Mono" for data/code. Hierarchy: 64px display → 32px section → 20px body → 14px captions.

</idea>
</response>

<response>
<probability>0.05</probability>
<idea>

**Design Movement**: Precision Performance — sports science meets clinical dashboard
**Core Principles**:
1. Data is beautiful — every metric deserves visual representation
2. Dark-field with electric accents (the aesthetic of elite sports analytics)
3. Grid-breaking diagonal layouts that convey forward momentum
4. The intersection of athleticism and medicine as the visual metaphor

**Color Philosophy**: Near-black (#0d0d0d). Electric cyan (#00d9ff) primary. Vivid purple (#7c3aed) secondary. White text. The palette mirrors the PGIS visual style guide exactly, creating brand continuity between the system and its website.

**Layout Paradigm**: Bento-grid sections where each "cell" contains a different data type — a metric, a quote, a code snippet, an image. The grid itself communicates the system's multi-stream data integration.

**Signature Elements**:
1. Animated readiness status indicator (GREEN pulsing circle)
2. Bento grid data cards with hover-reveal details
3. Horizontal scrolling "data stream" ticker at the top

**Interaction Philosophy**: Dashboard-like interactivity. Hover states reveal expanded data. The site feels like a live system, not a static page.

**Animation**: Staggered bento grid entrance. Pulsing status indicators. Counter animations for key statistics.

**Typography System**: Display: "Space Grotesk" (bold, technical). Body: "Inter" (clean dashboard readability). Mono: "Fira Code". Hierarchy: 80px display → 40px section → 17px body → 12px data labels.

</idea>
</response>

---

## Selected Design: Clinical Brutalism meets Biomedical Data Visualization (Response 1)

**Rationale**: This approach best honors both audiences — physician-developers who appreciate the raw data aesthetic and code-block callouts, and people with T2D who will be drawn to the familiar CGM/monitor visual language. The PGIS brand colors (cyan + purple on obsidian) create immediate visual continuity with the hero image. The asymmetric editorial layout avoids the "AI slop" trap of centered card grids.
