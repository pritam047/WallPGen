
Wallpaper Generator - React (Vite) scaffold
-------------------------------------------
What's included:
- Vite + React source (src/)
- TailwindCSS config (tailwind.config.cjs)
- Simple editor using canvas for overlays and text
- Uses Unsplash Source (no API key) for quick category images

How to run locally:
1. Install Node.js (18+ recommended)
2. cd into the project folder
3. npm install
4. npm run dev
5. Open http://localhost:5173 in your browser

How to build for production:
1. npm run build
2. The production `dist/` folder can be deployed to Netlify, Vercel, or GitHub Pages.

Notes:
- Unsplash Source is used for convenience (no API key) but for production use the official Unsplash API (requires a backend proxy to hide keys) or add OpenAI DALL·E through a secure server.
- The image editor is intentionally minimal; you can replace canvas processing with server-side Sharp for heavy edits.
