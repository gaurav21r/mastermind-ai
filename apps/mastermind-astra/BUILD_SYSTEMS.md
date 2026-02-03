# Mastermind Astra - Dual Build System

This project supports both **Next.js** and **Vite** build systems, allowing you to choose the development environment that suits your workflow.

## 🚀 Running the Project

### Option 1: Next.js (Default)
```bash
# Development mode
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

### Option 2: Vite
```bash
# Development mode
pnpm dev:vite

# Build for production
pnpm build:vite

# Preview production build
pnpm preview:vite
```

## 📁 Project Structure

### Next.js Mode
- Uses the `src/pages/` directory with Next.js file-based routing
- Files must have `.page.tsx` extension
- Builds to `/.next/` and `/out/` directories

### Vite Mode
- Uses `src/main.tsx` as the entry point
- Uses `src/App.tsx` with React Router for client-side routing
- Builds to `/dist/` directory

## 🔧 Key Files

### Next.js Configuration
- `next.config.mjs` - Next.js configuration
- `src/pages/_app.page.tsx` - Next.js app wrapper
- `src/pages/index.page.tsx` - Next.js home page

### Vite Configuration
- `vite.config.ts` - Vite configuration
- `index.html` - Vite entry HTML
- `src/main.tsx` - Vite entry point
- `src/App.tsx` - Vite app component with routing

## 📦 Dependencies

Both build systems share the same core dependencies:
- React 18.2.0
- Material-UI (MUI)
- Firebase
- Emotion (CSS-in-JS)
- TypeScript

## 🎯 When to Use Each

### Use Next.js when:
- You need SSG (Static Site Generation)
- You want file-based routing
- You need the Next.js ecosystem (Image optimization, etc.)
- Exporting static sites

### Use Vite when:
- You want faster HMR (Hot Module Replacement)
- You prefer explicit routing with React Router
- You want a lighter build setup
- Development speed is a priority

## 📝 Notes

- Both systems use the same `src/` directory
- Page components are located in `src/pages/`
- Shared components are in `src/components/`
- The `@/` alias points to `src/` in both configurations
