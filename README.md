# Minimal Authentication

A lightweight React + TypeScript example that demonstrates basic authentication flows with context-based state management.

## Prerequisites
- Node.js 18+
- npm 9+

## Getting Started
1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open the local URL printed in the terminal to explore the app.

## Available Scripts
- `npm run dev` — launch Vite in development mode
- `npm run build` — create an optimized production bundle
- `npm run preview` — serve the build locally for inspection
- `npm run lint` — run ESLint checks

## Project Structure Highlights
- `src/context/AuthContext.tsx` handles auth state and exposes login/logout helpers
- `src/pages/Login.tsx` renders the login form and demo credential hint
- `src/pages/Dashboard.tsx` and `src/pages/Home.tsx` show authenticated vs. public views

## Customization Tips
- Update `AuthContext` to integrate with a real backend or token service
- Add route guards or session persistence as needed

## License
This project is provided as-is for learning and experimentation.
