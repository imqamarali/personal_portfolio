# Qamar Ali — Portfolio

Personal portfolio built with **React 19 + Vite**, deployed on **Vercel**.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Edit content

All text, skills, clients, projects and screenshots are in [`src/data.jsx`](src/data.jsx).
Layout components live in `src/components/`, styles in `src/styles.css`.
Images are WebP files in `public/` (`logos/`, `screens/`, `profile.webp`, `hero-bg.webp`).

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repository.
3. Vercel detects Vite automatically (build `npm run build`, output `dist`). Click **Deploy**.

Every push to the main branch redeploys the site automatically.
