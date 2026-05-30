## 1. Product Overview
Build a premium creative agency landing page that presents a modern editorial brand presence with strong typography, clean spacing, and modular section architecture.
- The page targets agencies, studios, or creative freelancers who need a polished homepage scaffold in Next.js, TypeScript, and Tailwind CSS.
- The product value is a high-end static foundation that is easy to customize, extend, and later enhance with motion.

## 2. Core Features

### 2.1 Feature Module
1. **Home page**: sticky navigation, editorial hero, featured media showcase, work grid, stats, skills, framework, journal, FAQ, CTA, footer
2. **Shared content layer**: data-driven arrays for works, stats, skills, journal entries, and FAQs
3. **Shared utility layer**: reusable global animation system using Framer Motion, GSAP, ScrollTrigger, Lenis, and SplitType

### 2.2 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Navbar | Sticky top navigation with section anchors and clear brand mark |
| Home page | Hero | Oversized typography, concise brand statement, primary and secondary CTA |
| Home page | Featured Media Showcase | Large visual panel with premium editorial pacing |
| Home page | Featured Works | Grid of highlighted projects mapped from structured data |
| Home page | Stats / Metrics | Bold headline metrics that support credibility |
| Home page | Core Skills | Capability list presented as structured progress indicators |
| Home page | Framework / Process | Three-step process overview for methodology storytelling |
| Home page | Journal | Editorial content cards for insights and updates |
| Home page | FAQ | Expandable answers for common client questions |
| Home page | CTA | Conversion-focused closing block with contact action |
| Home page | Footer | Minimal closing brand strip with supporting copy |
| Shared UI | Motion primitives | Reusable reveal, stagger, scale, split text, and parallax patterns applied consistently across sections |

## 3. Core Process
Visitors land on the homepage, scan the hero for positioning, review work credibility through media and selected projects, validate expertise with metrics and skills, learn the process, read supporting journal and FAQ content, and then reach the CTA to initiate contact.

```mermaid
flowchart TD
  A["Visitor lands on homepage"] --> B["Scans navbar and hero"]
  B --> C["Explores featured media and works"]
  C --> D["Reviews stats and core skills"]
  D --> E["Reads process, journal, and FAQ"]
  E --> F["Clicks CTA or contact action"]
```

## 4. User Interface Design
### 4.1 Design Style
- Primary colors: black, white, layered gray neutrals
- Accent usage: minimal, only if needed for focus states or subtle emphasis
- Button style: rounded pills with restrained contrast
- Typography: oversized editorial display headlines with refined body copy and generous tracking
- Layout style: desktop-first, spacious grid system, strong negative space, modular sections
- Icon style suggestions: minimal line icons only when needed, otherwise text-led presentation
- Motion style: premium, minimal, editorial, smooth, and confident with no bounce, elastic, flips, or playful exaggeration

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Navbar | Thin sticky header, muted links, high-contrast brand wordmark |
| Home page | Hero | Large headline, compact copy block, strong spacing rhythm, two CTAs |
| Home page | Featured Media Showcase | Full-width media card, understated framing, premium editorial feel |
| Home page | Featured Works | Clean card grid, category labels, concise summaries |
| Home page | Stats / Metrics | Large numeric values, compact labels, even visual rhythm |
| Home page | Core Skills | Text-led capability list with simple horizontal progress indicators |
| Home page | Framework / Process | Three-column narrative cards with restrained numbering treatment |
| Home page | Journal | Minimal editorial cards with date, title, and short summary |
| Home page | FAQ | Accessible accordion with clear open and closed states |
| Home page | CTA | Centered conversion block with high contrast and strong whitespace |
| Home page | Footer | Low-noise footer with subtle separation from the main page |
| Shared UI | Motion system | Viewport-triggered fades, subtle stagger, scale-in cards, word or line reveals, and restrained parallax media |

### 4.3 Responsiveness
- Desktop-first layout with large section spacing and broad content columns
- Tablet layout reduces column count while preserving hierarchy
- Mobile layout stacks all major modules vertically with simplified spacing and preserved typography contrast
- Touch targets remain comfortable and anchor navigation remains usable on narrow screens
