# Varsharani Patil — Developer Portfolio

A modern, responsive, accessible developer portfolio built with **React**, **Vite**, **JavaScript**, **HTML5**, **CSS3**, and **Lucide Icons**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Where to Edit Your Details

Everything you will want to update lives in **one file**:

- **`src/data/portfolioData.js`**
  - Name, headline, bio, college, availability badge (`showStatusBadge`)
  - Profile photo path (`photoUrl`)
  - GitHub, LinkedIn (`linkedinUrl`), Email (`email`)
  - Optional Formspree endpoint (`formspreeEndpoint`)
  - Technical skills (`SKILL_CATEGORIES`)
  - Projects (`PROJECTS`) — add more objects anytime!
  - Hackathons & achievements (`ACHIEVEMENTS`) — note the `needsVerification` flag on `NETRA-X`
  - Interactive learning journey (`LEARNING_JOURNEY`)

## Adding Personal Assets

See `public/README-ASSETS.md` for full details:

1. **Resume PDF:** Drop your file at `public/resume.pdf`. Every Download Resume button and the Resume preview auto-detect it once added.
2. **Profile Photo:** Drop your photo at `public/profile-photo.jpg` and set `photoUrl: '/profile-photo.jpg'` in `src/data/portfolioData.js`.
3. **Project Screenshots:** Place images inside `public/projects/` and set each project's `imageUrl`.

## Enabling the Contact Form (Formspree)

The contact form includes accessible validation out of the box and avoids pretending to send messages when no backend is connected.

1. Create a free form at [https://formspree.io/](https://formspree.io/).
2. Copy your form endpoint URL (e.g. `https://formspree.io/f/yourFormId`).
3. Paste it into `PROFILE.formspreeEndpoint` in `src/data/portfolioData.js`.

Until configured, the form validates inputs and provides a working `mailto:` fallback (when `PROFILE.email` is set) plus a **Copy Message** button.

## Project Structure

```
portfolio/
├── index.html                  # SEO metadata, fonts, favicon
├── public/
│   ├── favicon.svg             # Minimal code-brace favicon
│   └── README-ASSETS.md        # Guide for resume, photo, screenshots
└── src/
    ├── main.jsx                # React entrypoint
    ├── App.jsx                 # Assembles sections + scrollspy + reveal
    ├── data/
    │   └── portfolioData.js    # Single editable config file
    ├── hooks/
    │   ├── useResumeDownload.js
    │   ├── useScrollReveal.js
    │   └── useScrollSpy.js
    ├── styles/
    │   ├── variables.css       # Design tokens & WCAG-checked palette
    │   └── global.css          # Shared layout, buttons, cards, animations
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── About.jsx / .css
        ├── Skills.jsx / .css
        ├── Projects.jsx / .css
        ├── ProjectPreview.jsx
        ├── Achievements.jsx / .css
        ├── LearningJourney.jsx / .css
        ├── Resume.jsx / .css
        ├── Contact.jsx / .css
        ├── Footer.jsx / .css
        ├── BackToTop.jsx / .css
        └── SocialLinks.jsx
```

## Deployment

This project is ready to deploy on **Vercel**, **Netlify**, or **GitHub Pages** with zero extra setup:
- Build command: `npm run build`
- Output directory: `dist`
