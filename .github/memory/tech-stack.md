# Tech Stack Reference — Dinesh Wayaman Portfolio

## Version-Pinned Stack

| Package | Version | Notes |
|---------|---------|-------|
| Next.js | 16.2.2 | App Router, Static rendering |
| React | 19.2.4 | Server Components |
| TypeScript | 5.x | `strict: true` |
| Tailwind CSS | 4.x | CSS-first, no config file |
| `@tailwindcss/postcss` | 4.x | PostCSS integration |
| Node.js | 20.x | Runtime |

## Tailwind v4 Caveats

### ❌ Old (v3) syntax — DO NOT USE
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
```ts
// tailwind.config.ts — doesn't exist in this project
export default { theme: { extend: {} } };
```

### ✅ New (v4) syntax — USE THIS
```css
/* globals.css */
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-accent: #06b6d4;
  /* etc. */
}
```

### Custom tokens in v4
All design tokens are CSS custom properties in `:root {}`, exposed to Tailwind via `@theme inline {}`. No JavaScript config needed.

To use a token as a Tailwind class:
- `--color-accent` → `bg-accent`, `text-accent`, `border-accent`
- `--color-surface` → `bg-surface`
- `--color-muted` → `text-muted`

### Arbitrary values still work
`bg-[#09090B]`, `text-[14px]` — unchanged from v3.

---

## Next.js 16 App Router Patterns

### Metadata API
```ts
// app/layout.tsx
import type { Metadata } from "next";
export const metadata: Metadata = { title: "…", description: "…" };
```

### Sitemap
```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { … }
```

### Robots
```ts
// app/robots.ts
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { … }
```

### Server vs Client Components
- Default: Server Component (no directive needed)
- Client: add `"use client"` at top of file
- Rules: hooks, event listeners, browser APIs → require `"use client"`

### next/font
```ts
import { Geist } from "next/font/google";
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
```

---

## Known Gotchas

1. **Tailwind v4 `@theme`** — Use `@theme inline` (not `@theme`) to avoid reference cascades.
2. **`cn()` utility** — Not installed; use template literals or `clsx` if needed.
3. **No Framer Motion** — All animations use CSS `@keyframes` + `IntersectionObserver`.
4. **Icon components** — Inline SVG only (no `react-icons`, no `lucide-react`). Files in `components/icons/`.
5. **Path alias** — `@/` maps to project root (set in `tsconfig.json`). Always use `@/` for internal imports.
6. **`next/image`** — Required for raster images. Don't use plain `<img>` for local images.
7. **`display: "swap"`** — Set on all `next/font` calls for better CLS.
