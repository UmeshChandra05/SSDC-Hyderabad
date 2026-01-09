# SSDCH Frontend - Astro Static Website

[![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-222222?logo=github)](https://umeshchandra05.github.io/SSDC-Hyd/)

Demo website for **Siva Sivani Degree College Hyderabad (SSDCH)** - A premier educational institution affiliated with Osmania University, offering BBA, B.Sc, and B.Com programmes.

🌐 **Live Demo:** [https://umeshchandra05.github.io/SSDC-Hyd/](https://umeshchandra05.github.io/SSDC-Hyd/)

---

## ✨ Features

- **Modern Design** - Clean, professional UI with smooth animations
- **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- **Fast Performance** - Static site generation with Astro for blazing-fast load times
- **SEO Optimized** - Meta tags, sitemap, and semantic HTML
- **Accessible** - WCAG compliant with keyboard navigation support
- **Directus Integration** - Optional headless CMS for dynamic content
- **Interactive Components**:
  - Hero carousel with auto-play
  - Animated statistics counter
  - Photo gallery with lightbox
  - Partners logo carousel
  - Smooth scroll animations (AOS)
- **Floating Action Buttons** - WhatsApp chat, Download Brochure, Apply Now, Scroll to Top

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Astro](https://astro.build) v5.x | Static Site Generator |
| [Tailwind CSS](https://tailwindcss.com) v4.x | Utility-first CSS framework |
| [AOS](https://michalsnik.github.io/aos/) | Animate On Scroll library |
| [Swiper.js](https://swiperjs.com/) | Touch slider / Carousel |
| [TAOS](https://github.com/onwidget/taos) | Tailwind animations |
| Custom SVGs | Icons and graphics |

---

## 📁 Project Structure

```
Frontend/
├── public/
│   ├── brochures/              # PDF brochures
│   └── images/
│       ├── campus/             # Campus photos
│       ├── courses/            # Course images
│       ├── events/             # Event photos
│       ├── gallery/            # Gallery images
│       ├── hero/               # Hero carousel images
│       ├── icons/              # SVG icons
│       ├── management/         # Management team photos
│       └── partners/           # Partner company logos
│
├── src/
│   ├── components/             # Reusable Astro components
│   │   ├── Header.astro        # Navigation header
│   │   ├── Footer.astro        # Site footer
│   │   ├── HeroCarousel.astro  # Hero image slider
│   │   ├── AboutIntro.astro    # Introduction section
│   │   ├── AboutCollege.astro  # About SSDCH section
│   │   ├── StatsCounter.astro  # Animated statistics
│   │   ├── CoursesSection.astro# Courses overview
│   │   ├── ExperienceSection.astro # Campus experience
│   │   ├── WhyChooseSection.astro  # Why choose SSDCH
│   │   ├── GallerySection.astro    # Photo gallery
│   │   ├── CTASection.astro        # Call to action
│   │   └── PartnersCarousel.astro  # Partners slider
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro    # Main page layout
│   │
│   ├── lib/
│   │   ├── directus.ts         # Directus image helper
│   │   └── directus-images.json# Image ID mappings
│   │
│   ├── pages/                  # Route pages (20+ pages)
│   │   ├── index.astro         # Home page
│   │   ├── about-us.astro      # About page
│   │   ├── contact-us.astro    # Contact page
│   │   ├── placements.astro    # Placements info
│   │   └── ...                 # Many more pages
│   │
│   └── styles/
│       └── main.css            # Global styles & Tailwind config
│
├── .env.example                # Environment variables template
├── astro.config.mjs            # Astro configuration
├── package.json                # Dependencies & scripts
└── tsconfig.json               # TypeScript configuration
```

---

## 📄 Pages

### Main Pages
| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Main landing page with all sections |
| About Us | `/about-us` | College information |
| Contact Us | `/contact-us` | Contact form & details |

### Academic Programs
| Page | Route |
|------|-------|
| Undergraduate Programs | `/undergraduate-programs` |
| Business Administration (BBA) | `/business-administration` |
| B.Com Business Analytics | `/bachelor-of-commerce-business-analytics` |
| B.Sc AI & ML | `/artificialintelligence-machine-learning` |

### Leadership & Management
| Page | Route |
|------|-------|
| President Message | `/president-message` |
| Vice President | `/vice-president` |
| Associate VP Message | `/associate-vice-president-message` |
| Tribute to Founder | `/tribute-to-our-founder` |

### Campus & Facilities
| Page | Route |
|------|-------|
| Buildings & Classrooms | `/buildings-classrooms` |
| Computer Lab | `/computer-lab` |
| Library | `/librarys` |
| Cafeteria | `/cafeteria` |

### Events & Gallery
| Page | Route |
|------|-------|
| Event Gallery | `/event-gallery` |
| Inauguration | `/ssdch-inauguration` |
| Orientation (Shikhar 2025) | `/ssdch-orientation-shikhar-2025` |

### Resources
| Page | Route |
|------|-------|
| Placements | `/placements` |
| E-Brochures | `/e-brochures` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-conditions` |

### Error Pages
| Page | Route | Description |
|------|-------|-------------|
| 400 | `/400` | Bad Request |
| 403 | `/403` | Forbidden |
| 404 | `/404` | Not Found |
| 500 | `/500` | Server Error |
| 503 | `/503` | Service Unavailable |
| Offline | `/offline` | Offline fallback |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/UmeshChandra05/SSDC-Hyd.git
   cd SSDC-Hyd/Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:4321
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:4321 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run astro` | Access Astro CLI directly |

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Directus CMS URL (optional - falls back to local images)
PUBLIC_DIRECTUS_URL=http://localhost:8055
```

### Astro Configuration

Edit `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://umeshchandra05.github.io',
  base: '/SSDC-Hyd/',  // GitHub Pages subpath
  integrations: [sitemap()],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### For Custom Domain

```javascript
export default defineConfig({
  site: 'https://ssdchyderabad.in',
  // Remove base for root deployment
  integrations: [sitemap()],
  output: 'static',
});
```

---

## 🎨 Customization

### Brand Colors

Colors are defined in `src/styles/main.css`:

```css
@theme {
  --color-primary: #1a2162;      /* Navy Blue */
  --color-secondary: #dfbb00;    /* Gold/Yellow */
  --color-accent: #E09900;       /* Orange accent */
}
```

### Images

Replace images in `public/images/` folder:

| Folder | Content |
|--------|---------|
| `hero/` | Hero carousel slides |
| `gallery/` | Photo gallery images |
| `campus/` | Campus photos |
| `courses/` | Course images |
| `management/` | Team photos |
| `partners/` | Partner logos |
| `events/` | Event photos |
| `icons/` | SVG icons |

### Content

Edit page content directly in `.astro` files under `src/pages/`

---

## 🔗 Directus CMS Integration

The frontend can optionally fetch images from Directus CMS:

### How It Works

1. The `src/lib/directus.ts` helper manages image URLs
2. `directus-images.json` maps local paths to Directus file IDs
3. If Directus is configured, images are served from CMS
4. Falls back to local images if Directus is unavailable

### Usage in Components

```astro
---
import { getImageUrl } from '../lib/directus';
const { base } = Astro;
---

<img src={getImageUrl('images/logo.png', base)} alt="Logo" />
```

### Setting Up Directus

See [Backend README](../Backend/README.md) for Directus setup instructions.

---

## 📦 Deployment

### GitHub Pages (Automatic)

The project uses GitHub Actions for automatic deployment:

1. Push to `main` branch
2. GitHub Actions builds and deploys
3. Site available at `https://<username>.github.io/SSDC-Hyd/`

### Manual Build

```bash
npm run build
```

Output is in the `dist/` folder, ready for any static hosting.

### Vercel / Netlify

1. Connect repository to platform
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

---

## 🧩 Component Overview

### Core Components

| Component | Description |
|-----------|-------------|
| `BaseLayout.astro` | Main layout with head, meta tags, scripts |
| `Header.astro` | Navigation bar with mobile menu |
| `Footer.astro` | Site footer with links and contact |

### Home Page Components

| Component | Description |
|-----------|-------------|
| `HeroCarousel.astro` | Auto-playing image carousel |
| `AboutIntro.astro` | "A Premier Educational Institution" section |
| `AboutCollege.astro` | About SSDCH with image |
| `StatsCounter.astro` | Animated number counters |
| `CoursesSection.astro` | Academic programs overview |
| `ExperienceSection.astro` | Campus experience highlights |
| `WhyChooseSection.astro` | Key differentiators |
| `GallerySection.astro` | Photo gallery with lightbox |
| `CTASection.astro` | Call to action banner |
| `PartnersCarousel.astro` | Partners/recruiters logo slider |

---

## 📊 Performance

The site is optimized for performance:

- ⚡ Static HTML generation
- 🖼️ Optimized images
- 📦 Minimal JavaScript
- 🔄 Efficient CSS (Tailwind purging)
- 🗺️ Auto-generated sitemap

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `npm run dev`
5. Build and test with `npm run build && npm run preview`
6. Submit a pull request

---

## 📄 License

This project is for demonstration purposes. Please contact SSDCH for licensing information.

---

<p align="center">
  Built with <a href="https://astro.build">Astro</a> ⚡
</p>
