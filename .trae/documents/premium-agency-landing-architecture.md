## 1. Architecture Design
```mermaid
flowchart TD
  A["Next.js App Router"] --> B["Route Layer"]
  B --> C["Section Components"]
  B --> D["Shared UI Components"]
  C --> E["Data Modules"]
  D --> E
  C --> F["Utility Layer"]
  D --> F
```

## 2. Technology Description
- Frontend: Next.js App Router + React + TypeScript + Tailwind CSS
- Initialization Tool: manual project adaptation from current workspace
- Backend: None
- Database: None, use local static data modules
- Styling: Tailwind utility classes with a restrained neutral token system
- Content model: local TypeScript arrays in `data/`
- Motion stack: Framer Motion for reusable viewport reveals, GSAP + ScrollTrigger for parallax and split-text orchestration, Lenis for smooth scrolling, SplitType for word or line segmentation

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Premium creative agency landing page with section-based narrative flow |

## 4. API Definitions
No backend API is required for the initial static landing page. Content is supplied from local TypeScript data files.

## 5. Data Model
### 5.1 Data Model Definition
```mermaid
erDiagram
  WORK {
    string title
    string category
    string summary
  }
  SKILL {
    string label
    number value
  }
  STAT {
    string label
    string value
  }
  JOURNAL_ENTRY {
    string date
    string title
    string summary
  }
  FAQ_ITEM {
    string question
    string answer
  }
```

### 5.2 Data Definition Notes
- `data/works.ts`: featured project summaries for the work grid
- `data/skills.ts`: capability labels and scores for progress bars
- `data/stats.ts`: short credibility metrics for the stats section
- `data/journal.ts`: editorial card content for the journal section
- `data/faqs.ts`: FAQ question and answer pairs for the accordion

## 6. Implementation Notes
- Keep `app/page.tsx` as the single homepage composition entry point
- Keep `app/layout.tsx` responsible for global metadata and stylesheet loading
- Use `components/` for reusable primitives such as navbar, cards, accordion, media, and progress indicators
- Use `sections/` for homepage modules that compose the overall narrative
- Use `lib/animations.ts` for Framer Motion variants and `lib/gsap.ts` for plugin registration and client-side animation helpers
- Favor static placeholder content and high-quality spacing before adding interactivity
- Build desktop-first, then adapt responsively for tablet and mobile breakpoints
- Keep all motion effects subtle, single-pass, and editorial so the page feels polished rather than playful
