# Vishal Murudkar – Portfolio

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, links, skills, experience and projects live in `src/data/portfolio.ts`.

- Portrait: `src/assets/portrait.webp`
- Résumé: `public/Vishal_Murudkar_Resume.pdf` (keep the same file name, or update `profile.resume`)
- Theme colors (light and dark): the CSS variables at the top of `src/app/globals.css`

## Structure

- `src/app/layout.tsx` – fonts, metadata, no-flash theme script
- `src/app/page.tsx` – page assembly and footer
- `src/components/` – Header, ThemeToggle (Auto / Light / Dark), Hero, Marquee, Expertise, Experience, Projects, Contact
