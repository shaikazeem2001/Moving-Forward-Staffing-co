# Design system

Tokens live in `src/styles/tokens.css`. This page explains **why** each value is what it is, so you can change one on purpose later instead of by accident.

Direction: calm, low-noise, light-first. Few borders, lots of whitespace, one accent color. Reference interaction patterns come from kitchen.co (client page as one window, folder sidebar, Kanban), not its look pixel-for-pixel.

## How the tokens work

Two layers:

1. **Primitives**: raw values (`--gray-500`, `--accent-600`). Components never use these.
2. **Semantic tokens**: meaning (`--color-text-secondary`, `--color-border`). Components only use these.

```css
/* in a component's .module.css */
.card { background: var(--color-bg); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
```

Why two layers? Dark mode later means changing what `--color-bg` points to, in one block, and no component changes. If components used `--gray-50` directly, every file would need editing.

**Rule: no hard-coded colors, sizes, radii or shadows in components. If a value is missing, add a token here first.**

**Styling approach: CSS Modules + variables.** Rejected: Tailwind. Your tokens are already CSS variables, Tailwind isn't a dependency of this client (`output.css` is a pre-built file), and adding it means a second place that defines the same values. CSS Modules gives scoped class names with no extra build tooling in Vite.

## Color

### Neutral ramp: cool gray, 50 → 900
Cool gray (not warm, not pure) keeps the UI quiet next to an indigo accent. I used the widely known Tailwind gray values because their contrast ratios are well documented. *Rejected:* a custom hue-tinted ramp: nicer on paper, but one more thing to verify and no real gain for a 20–30 person internal tool.

One extra step, `--gray-450` (`#8a919d`), exists on purpose: WCAG 1.4.11 requires input borders to have 3:1 contrast against the background. `--gray-300` is 1.47:1 and `--gray-400` is 2.54:1, both fail. So:
- decorative borders (cards, dividers): `--color-border` (gray-200, intentionally faint)
- borders you need to *see to use* (inputs, checkboxes): `--color-border-control` (3.17:1)

### One accent: indigo `#4f46e5`
Only one color draws attention, so the eye goes to the primary action. Indigo is distinct from all four status colors, so "accent" never reads as "info". *Rejected:* blue as accent (collides with the info color), and a green accent (collides with success).

### Status colors
Each hue has three values: `solid` (fills that carry white text, dots, icons), `subtle` (tinted background), `ink` (text on the subtle background). The solids are the 700-level shades, not the brighter 500/600 ones, because white text on `#16a34a` is only 3.3:1 but on `#15803d` it is 5.0:1.

| Meaning | Used for |
|---|---|
| success | task done, active account, saved |
| warning | due soon, high priority |
| danger | overdue, urgent priority, deactivate, errors |
| info | in review, neutral notices |

Do not rely on color alone: always pair it with text or an icon (a red dot next to the word "Overdue", not just a red dot).

### Client color dots
Eight categorical colors for the sidebar dots. Each is at least 3:1 on white, because a dot is a meaningful graphic.

### Measured contrast (WCAG 2.2, computed, not eyeballed)

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| text `gray-900` on white | 17.74 | 4.5 | pass |
| secondary text `gray-600` on white | 7.56 | 4.5 | pass |
| muted text `gray-500` on white | 4.83 | 4.5 | pass |
| muted text on app background `gray-50` | 4.63 | 4.5 | pass (tight) |
| white on accent button | 6.29 | 4.5 | pass |
| white on accent hover | 7.90 | 4.5 | pass |
| accent-ink on accent-subtle | 8.88 | 4.5 | pass |
| white on success / warning / danger / info solid | 5.02 / 5.02 / 6.47 / 5.93 | 4.5 | pass |
| ink on subtle (success / warning / danger / info) | 6.81 / 6.84 / 7.60 / 7.09 | 4.5 | pass |
| control border `gray-450` on white / `gray-50` | 3.17 / 3.04 | 3 | pass |
| focus ring accent on white / `gray-50` | 6.29 / 6.02 | 3 | pass |
| `gray-400` on white | 2.54 | n/a | **not allowed for text or control borders** (disabled/decorative only) |

`--color-text-muted` (gray-500) is the lowest text color allowed. Anything lighter fails AA. Disabled text is exempt by WCAG, which is the only place `--gray-400` is used.

## Spacing: 4px base

`4, 8, 12, 16, 20, 24, 32, 48`. Token name = pixels / 4, so `--space-4` is 16px and `--space-8` is 32px. The numbers 7 and 9–11 are skipped on purpose: a short list forces consistent layouts. *Rejected:* an 8px base: too coarse for dense tables and badges (a 4px nudge is common there).

## Typography

- **Font:** Inter, then the system stack. Inter is neutral and very legible at 13–14px. The doc declares it, but the font file is not loaded yet. Phase 3 adds it through the `@fontsource-variable/inter` package (self-hosted, no Google request, works offline). Until then the system font is used, which is fine.
- **Scale:** `12, 13, 14, 16, 20, 24, 30`. **14px is the body size** (dense data UI). 13px is for table cells and secondary text; 12px for badges and captions only.
- **Weights:** 400, 500, 600 only. No 700: bold headings fight a calm UI. Hierarchy comes from size and color first.
- **Line heights** are 4px multiples (16, 20, 20, 24, 28, 32, 38) so text lines up with the spacing grid.
- `--tracking-tight` (-0.01em) is for 20px and above; large text looks loose otherwise.

## Radius

`4` inputs/badges, `6` buttons, `8` cards, `12` modals, `full` for avatars and dots. The radius grows with the size of the surface, so small things look crisp and big things look soft.

## Elevation

Surfaces are separated with **1px borders**, not shadows. Shadows are only for things that float above the page and must read as "on top": dropdowns, popovers, toasts, a card being dragged (`--shadow-floating`) and modals (`--shadow-modal`). *Rejected:* shadowed cards everywhere: it looks heavy and costs readability on a screen full of tables.

## Focus

Every interactive element shows a 2px accent outline with a 2px offset, via `:focus-visible` (keyboard only, not on mouse click). It uses `outline`, not `box-shadow`, because outlines survive Windows high-contrast mode. The tokens are `--focus-color`, `--focus-width`, `--focus-offset`.

## Layout, stacking, motion

- Sidebar 264px (64px collapsed), topbar 56px, content max width 1200px.
- Control heights 28 / 32 / 40px. 32px is the default (dense, still a comfortable click target; 24px minimum target size per WCAG 2.2).
- Z-index scale: `sticky 10 < dropdown 20 < modal 30 < toast 40`. Never write a raw `z-index: 9999`.
- Motion: 120ms for hover and focus, 200ms for panels. Both drop to 0ms when the user has "reduce motion" set.

## Dark mode plan (not built)

Because components only read `--color-*` tokens, dark mode is one `:root[data-theme="dark"]` block that re-points those tokens (a commented skeleton is at the bottom of `tokens.css`). When we do it, we redo the contrast table above for the dark pairs; semantic status colors will need lighter `ink`/`solid` values.

## Known conflict to resolve in Phase 3

`src/App.css` currently styles `*` and `body` globally with a dark background and Poppins, for the old Login/Home screens. That will fight this light-first system. Plan: the new AppShell gets its own scoped styles, and Login and Home are migrated to tokens when the shell is built. Until then `tokens.css` only declares variables, so nothing visible changes.

## UI primitives (Phase 2)

All live in `src/components/ui/` and are imported from `components/ui` (the barrel `index.js`). Pages never import Radix directly: if we ever swap a library, only the wrapper changes.

- **Built on Radix:** Dialog, DropdownMenu, Popover, Tabs, Tooltip (focus handling, keyboard and ARIA come from Radix; we only style them).
- **Built by hand:** Button, Input, Select, Badge, Avatar, Card, Skeleton, Spinner, and the shared `Field` (label + hint + error wiring).
- **Select is a native `<select>`:** free keyboard, screen-reader and mobile-picker support. A custom listbox would need a lot of code to match that. Rejected: Radix Select.
- **DropdownMenu is non-modal** (`modal={false}`): a menu button does not need to hide the page from assistive tech (Tab just closes it), and non-modal avoids the scrollbar layout shift Radix adds to modal menus. Found with an automated accessibility audit.
- **Button `loading`** uses `aria-disabled` + `aria-busy` instead of `disabled`, so keyboard focus is not lost when a submit starts.
- **Token added:** `--color-danger-hover` (danger buttons needed a darker hover fill).
- **Preview:** `/dev/components` (development only, not in the production bundle) shows every component and state.

## Visual refresh (warm, soft, animated)

Direction changed after review: the first version felt generic. New look, inspired by the Clarity reference and by Apple's web design guidance:

- **Surfaces:** warm cream gradient page, white cards, translucent glass sidebar and topbar (`backdrop-filter: blur(20px) saturate(180%)`; falls back to solid under `prefers-reduced-transparency`).
- **Color:** near-black **ink** for primary buttons and the active toggle; **pastel** (lilac, peach, sky, mint, butter, rose) for KPI cards, tags and the active nav item. Indigo is now used only for links and the focus ring. Status tags are pastel with dark ink text.
- **Shape:** pill buttons, tags, toggles and search; radii are now 8 / 12 / 20 / 28 (menu items / inputs / cards / modals).
- **Elevation:** cards get a soft warm shadow (`--shadow-card`), lifted on hover (`--shadow-card-hover`); floating layers stay stronger.
- **Type:** page titles use `--text-2xl` with `--tracking-display` (-0.025em) for the tight Apple-style look.

### Motion rules
- **Easing:** `--ease-out` is now an expo-out curve (fast start, long soft landing, no bounce). Interactive UI uses critically damped motion; nothing overshoots.
- **Press:** buttons, tabs, toggles and nav links scale to `--press-scale` (0.97) in 100ms on pointer-down.
- **Hover:** cards and KPI tiles lift 3px with a deeper shadow; nav icons scale slightly; text links and card titles get an underline that slides in.
- **Page load:** `.reveal-children` staggers its children in (`--stagger` 55ms steps); route changes fade the page; KPI numbers count up.
- **Use `animation-fill-mode: backwards`, not `both`, for entrances.** `both` holds the last keyframe forever and silently blocks hover transforms (this bug was caught by a test).
- **Reduced motion:** a global rule makes all animation and transition effectively instant, and count-ups jump straight to the value.
- No scroll-jacking, no slow looping backgrounds, and input is never blocked during an animation.

### Contrast lessons from this refresh
On the darker end of the cream gradient the old muted text gray (`#6b7280`, 4.00:1) and input border (`#8a919d`, 2.63:1) failed, so they became `#5f6673` (4.78:1) and `#7d8491` (3.11:1). Every pastel + ink pair was computed before use (all at least 6.3:1), and the automated audit passes on every page.

### Sources
Guidance only (nothing was installed or executed): the `apple-design` skill in emilkowalski/skills (press scale, damped motion, reduced motion/transparency) and `apple-design-web` in s1gmamale1/apple-design-skills (translucent sticky nav, light-first, one idea per section, motion guarded by reduced-motion).

## Brand mark

Source: the supplied logo image, traced into **one continuous pen stroke** (`components/brand/logoPath.js`, generated; the redrawn outline matches the original at IoU 0.87). It is rendered as a **gold pipe with a dark-brown outline and no background tile**, so it sits directly on the cream page (`--gold-*` tokens; the `--coffee-*` tokens are kept for the brand). `Logo` is used in the sidebar (58px) and on the login page (128px); `public/favicon.svg` is the same mark, static.

- **Pipe look:** the stroke is stacked layers on the same path: a dark edge, a shaded lower side, a metallic gold body (dark - bright - dark banding), a lighter core offset toward the light, and a thin specular line, plus a soft shadow underneath. Bends read as tube corners. The stroke is 1.28x thicker than the traced hairline so it has body.
- **Struck on:** on load and on hover, a bright gold head (amber glow, so it shows on a light page) with a fading gradient comet tail "strikes" the stroke onto the tile (1.3s, fast start, soft landing).
- **Idle:** a diagonal sheen of light sweeps across the gold every 5s; a gold spark blinks at the end of the stroke every 2s. Both pause while the stroke is being written.
- **Nothing moves up and down**; all motion happens inside the mark.
- **Reduced motion:** the logo is simply drawn, with no head, tail, sheen or spark.
- The product name ("Clientflow") is a placeholder: change `APP_NAME` in `lib/brand.js` and the `<title>` in `index.html`.
- Collapsed-sidebar gotcha: a Radix `asChild` tooltip around a React Router `NavLink` merges a function `className` into garbage, so the link is wrapped in a plain `<span>` instead.
- Gotcha fixed: with round line caps a zero-length dash draws a dot, so the hidden state uses `stroke-dasharray: 1 2` (gap of 2) instead of `1`.

## Changelog

- Phase 1: tokens and this document.
- Phase 2: UI primitives and the `/dev/components` preview page.
- Brand mark: traced logo, pen-writing animation, favicon.
- Visual refresh: warm cream + pastel + ink palette, pill shapes, soft elevation, and a full motion system.
- Phases 3 + 7: app shell and role dashboards (see below). Added `Textarea`, `DataTable`, `EmptyState`, `KpiCard`.

## App shell and data (Phases 3 + 7)

- **Layout:** `components/layout/` (AppShell, Sidebar with folders, Topbar with a combobox search, PageHeader). Pages are routes only; feature folders hold their own components and API files.
- **Navigation comes from one map:** `lib/permissions.js`. It only controls what the UI *shows*; the backend enforces access.
- **Real vs mock data:** People, roles, status, managers and the audit log use the real backend. Clients, tasks and client activity are a **mock** (`src/mocks/db.js`, kept in localStorage) with the same shapes as the future models, so swapping in real endpoints only means replacing the two `*Api.js` files.
- **Kanban:** mouse drag-and-drop plus a "Move to" menu on every card (drag alone is not keyboard accessible). Updates are optimistic and roll back on failure.
- **Session safety:** every role makes one authenticated call on load, so a deactivated account is logged out with a message; logout goes through the axios layer so an expired access token is refreshed first and the server-side session is really revoked.
- **Tested:** 38 automated browser checks (all three roles, deactivate/reactivate, drag-and-drop, keyboard paths, and an axe accessibility audit of every page).
