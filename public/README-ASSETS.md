# Portfolio Assets Guide

Place your personal files directly in this `public/` folder so Vite serves them cleanly from the site root (`/`).

## 1. Resume PDF
- **File path:** `public/resume.pdf`
- Once added, all **Download Resume** buttons and the live PDF preview in the Resume section will work automatically.

## 2. Profile Photo
- **Suggested path:** `public/profile-photo.jpg` (or `.png` / `.webp`)
- Then open `src/data/portfolioData.js` and set:
  ```js
  photoUrl: '/profile-photo.jpg',
  ```
- Square or portrait photos (at least `600x600px`) look sharpest.

## 3. Project Screenshots
Create a folder `public/projects/` and add screenshots for your projects, for example:
- `public/projects/vasundhara-ai.png`
- `public/projects/pdf-summarizer.png`
- `public/projects/clash-of-bytes.png`

Then update each project's `imageUrl` field inside `src/data/portfolioData.js`.
Until you add screenshots, each project card displays a clean, custom-built technical preview banner.
