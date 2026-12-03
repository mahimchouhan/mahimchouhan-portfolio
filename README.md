# Mahim Chouhan portfolio (Next.js 16)

App Router, TypeScript, static export. Turbopack runs in dev by default.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out, deploy it anywhere (Vercel, Netlify, GitHub Pages)

- Projects and proof screenshots: `data/projects.json`, images in `public/img`
- Search Console chart data: `data/chart.json`
- Sections: `components/` (Hero, Totals, Case, Skills, Experience, Contact)
- Fonts load from Google Fonts at build time (needs internet on the first build)
