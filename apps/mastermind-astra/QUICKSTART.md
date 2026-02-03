# Quick Start Guide

## Running with Next.js (Original Setup)
```bash
pnpm dev
```
Then open http://localhost:3000

## Running with Vite (New Setup)
```bash
pnpm dev:vite
```
Then open http://localhost:3000

## Key Differences

| Feature | Next.js | Vite |
|---------|---------|------|
| **Entry Point** | `src/pages/_app.page.tsx` | `src/main.tsx` |
| **Routing** | File-based (pages/) | React Router (client-side) |
| **HMR Speed** | Good | Faster ⚡ |
| **Build Output** | `.next/` & `out/` | `dist/` |
| **SSG/SSR** | ✅ Yes | ❌ No (SPA only) |
| **Build Size** | Larger | Smaller |

## Available Scripts

```bash
# Next.js
pnpm dev           # Start Next.js dev server
pnpm build         # Build Next.js for production
pnpm start         # Start Next.js production server

# Vite
pnpm dev:vite      # Start Vite dev server
pnpm build:vite    # Build Vite for production
pnpm preview:vite  # Preview Vite production build
```

## File Structure

```
apps/mastermind-astra/
├── index.html              # Vite entry (ignored by Next.js)
├── next.config.mjs         # Next.js config
├── vite.config.ts          # Vite config
├── src/
│   ├── main.tsx           # Vite entry point
│   ├── App.tsx            # Vite router & layout
│   ├── index.css          # Vite styles
│   └── pages/
│       ├── _app.page.tsx  # Next.js app wrapper
│       ├── index.page.tsx # Shared homepage
│       └── ...
```

## Tips

1. **Both systems share the same components** - Your page components in `src/pages/` work with both!
2. **Faster development** - Use Vite for quicker HMR during development
3. **Static export** - Use Next.js when you need SSG features
4. **No conflicts** - Both can coexist; `.next/`, `out/`, and `dist/` are separate
