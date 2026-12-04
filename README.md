# Muthukumar K — Android + AI Engineer Portfolio

Personal engineering portfolio for **Muthukumar K** (Senior Android Developer | AI-Powered Development · Vibe Coding · Mobile Security), designed around the **"Engineering Beyond the Screen"** dark-graphite and electric-lime Bento design system.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 (`Space Grotesk`, `Manrope`, `JetBrains Mono`)
- **Motion:** Framer Motion (with `MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React
- **Hosting:** Static build deployed to GitHub Pages via GitHub Actions

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD
├── public/
│   ├── favicon.svg
│   └── Muthukumar_K_Senior_Android_Developer_AI_Resume.pdf   # Place resume PDF here
├── src/
│   ├── assets/
│   │   └── profile-photo.jpg      # Optional portrait photo (jpg/jpeg/png/webp)
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   └── ui/                    # BentoCard, Modal, PortraitAvatar, SectionHeader, TechTag
│   ├── data/                      # Typed resume & portfolio data modules
│   ├── hooks/                     # Scroll-spy & clipboard helpers
│   ├── sections/                  # Hero, About, AIEngineering, Expertise, Experience, Projects, Security, Philosophy, Education, Contact
│   ├── styles/index.css
│   ├── App.tsx
│   └── main.tsx
├── vite.config.ts
└── package.json
```

## Required Assets Before Publishing

1. **Resume PDF:** Place your resume file at:
   `public/Muthukumar_K_Senior_Android_Developer_AI_Resume.pdf`
   The **Download Resume** buttons in the Navbar, Hero, and Contact sections link directly to `${import.meta.env.BASE_URL}Muthukumar_K_Senior_Android_Developer_AI_Resume.pdf`.
2. **Portrait Photo:** Place your portrait image at:
   `src/assets/profile-photo.jpg` (also supports `.jpeg`, `.png`, or `.webp`, or `public/profile-photo.jpg`).
   If the image file is not yet added, the UI gracefully displays a geometric `MK` placeholder without breaking the build.

## Local Development

Prerequisites: **Node.js 20+** and **npm**.

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript strict type-checking
npm run typecheck

# Create production static build in dist/
npm run build

# Preview production build locally
npm run preview
```

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml` configured for automatic deployment from the `main` branch:

1. Push this repository to GitHub with `main` as the default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or trigger the workflow manually from the **Actions** tab).
5. The workflow installs dependencies, runs `npm run typecheck`, sets `VITE_BASE_PATH` automatically from `actions/configure-pages`, builds `dist/`, and publishes to GitHub Pages.
