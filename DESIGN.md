# Design System

Reference document for brendanbennett.github.io. Use these tokens to keep related projects visually consistent.

## Colour Palette

The site uses a single **dark theme** with a green-tinted palette, paired with a light sage sidebar. No light mode.

| Token | Hex | Usage |
|-------|-----|-------|
| `--bg` | `#111a14` | Main background |
| `--bg-sidebar` | `#dde7de` | Light sidebar background |
| `--surface` | `#182119` | Raised surfaces, cards |
| `--text` | `#c8d5cb` | Body text |
| `--text-muted` | `#7a8f7e` | Secondary / caption text |
| `--accent` | `#5a9e6f` | Links, primary accent |
| `--accent-dim` | `#3d6b4a` | Dimmed accent, secondary elements |
| `--border` | `#243328` | Borders and dividers |

**Inside the sidebar** these tokens are re-mapped for the light background:

| Token | Hex |
|-------|-----|
| `--surface` | `#cbdacd` |
| `--text` | `#1b2a20` |
| `--text-muted` | `#435548` |
| `--accent` | `#22613a` |
| `--accent-dim` | `#3d7a52` |
| `--border` | `#b4c7b8` |

**Additional values:**

- Heading text: `#dce8df`
- Link hover: `#7ec492`
- Code background: `rgba(90, 158, 111, 0.15)`

## Typography

### Font Families

| Role | Stack | CSS Variable |
|------|-------|-------------|
| Content / headings | Libre Baskerville, Georgia, serif | `--font-serif` |
| UI / navigation | Inter, system-ui, sans-serif | `--font-sans` |

Self-hosted in `public/fonts` (variable, Latin subset), preloaded in `Base.astro`:

```
Libre Baskerville: 400, 400 italic, 700
Inter: 300, 400, 500, 600
```

### Type Scale

| Element | Family | Size | Weight | Line Height |
|---------|--------|------|--------|-------------|
| h1 | serif | 2rem | 700 | 1.3 |
| h2 | serif | 1.4rem | 700 | 1.3 |
| h3 | serif | 1.15rem | 700 | 1.3 |
| Body | sans | 1rem (16px) | 300 | 1.7 |
| Prose (articles) | serif | 1.05rem | 400 | 1.8 |
| Nav links | sans | 0.9rem | 400 | — |
| CV name (h1) | serif | 1.75rem | 700 | 1.3 |
| CV section headers | serif | 1.05rem | 400 | 1.3 |
| CV entry titles | serif | 0.9rem | 700 | 1.3 |
| CV text | serif | 0.85rem | 400 | 1.6 |
| Date stamps | sans | 0.8rem | 400 | — |
| Subtitle / intro | serif | 1.1rem | 400 | — |

### Letter Spacing

- Site name: `0.02em`
- Nav links: `0.01em`
- Date stamps: `0.05em`

## Borders and Radii

| Element | Radius |
|---------|--------|
| Buttons, tags | `12px` |
| Sidebar tabs | `12px 0 0 12px` (`12px 12px 0 0` on mobile) |
| Avatars | `50%` (circle) |
| Inline code | `3px` |

Border style is consistently `1px solid var(--border)`.

## Shadows

None. The design is flat throughout.

## Transitions

Standard transition: `0.15s ease` on hover states (links, buttons). Sidebar tabs peek `2em` (80% of their height) out from the right edge on hover (fully out when current) over `0.4s cubic-bezier(0.22, 1, 0.36, 1)` on desktop; instant on mobile and with reduced motion. On navigation the new tab opens to full width while the old one collapses.

## Spacing

| Context | Value |
|---------|-------|
| Sidebar width | `220px` (fixed on desktop; content scrolls) |
| Main content padding | `3rem 4rem` |
| Section gap | `1.25rem – 2.5rem` |
| Nav gap | `0` |
| Nav link padding | `0.5rem 0.75rem` |
| List item gap | `0.75rem` |

## Responsive Breakpoint

Single breakpoint at **768px**:

- Layout switches from sidebar + content row to stacked column
- Nav becomes folder tabs along the bottom of the top bar; the current tab is filled with `--bg` so it opens into the page, with `#dce8df` text and `10px` curves at its base
- Main content padding reduces to `2rem 1.5rem`

## Links

- Default: `var(--accent)` with underline (`text-underline-offset: 2px`)
- Hover: `#7ec492`

## Lists

- Standard bullets
- Padding-left: `1.1rem` (CV)

## Icons

- Size: `14px × 14px` inline SVGs
- GitHub link button (`GitHubLink.astro`): `#2f4236` fill, no border; `16px` logo with an even `3px` margin inside the rounded left end, then a `10px` arrow; hover fill `var(--accent-dim)`
