# Rama Krishna Popuri — Career Portfolio

Developer-style portfolio with hover highlights, graduation photo showcase, and clickable AWS certification viewer.

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

## Add Your Photos

Copy your images into `public/images/`:

| File | Purpose |
|------|---------|
| `graduation.jpg` | Main hero graduation photo (featured) |

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

## Add Your AWS Certificate

Copy your certificate files into `public/certificates/`:

| File | Purpose |
|------|---------|
| `aws-solutions-architect.jpg` | Opens in certificate modal when clicked |
| `aws-solutions-architect.pdf` | Download / open PDF link |

Click **CERTIFICATION** on the hero card, the credentials section, or the **CERT** button in the header to view.

## Features

- Dark terminal-inspired design (similar to modern dev portfolios)
- Words and skill tags **glow orange on hover**
- Graduation photo highlighted as main profile card
- Professional photo shown as secondary card
- Clickable AWS certification opens modal viewer
- Responsive mobile navigation

## Deploy

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

## Customize

Edit `src/data/resume.ts` to update experience, skills, and contact info.
