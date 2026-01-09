# SSDC-Hyd - Siva Sivani Degree College Hyderabad

[![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Directus](https://img.shields.io/badge/Directus-11.x-6644FF?logo=directus&logoColor=white)](https://directus.io)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)

A full-stack web application for **Siva Sivani Degree College Hyderabad (SSDCH)** - a premier educational institution affiliated with Osmania University, offering BBA, B.Sc (AI & ML), and B.Com (Business Analytics) programmes.

🌐 **Live Demo:** [https://umeshchandra05.github.io/SSDC-Hyd/](https://umeshchandra05.github.io/SSDC-Hyd/)

---

## 📋 Overview

This monorepo contains a complete website solution for SSDCH, featuring:

- **Frontend** - A modern, responsive Astro-based static website
- **Backend** - Directus CMS for content management with migration scripts

The project follows a headless CMS architecture where Directus serves as the content backend, and the Astro frontend fetches and displays the content.

---

## 🏗️ Project Structure

```
SSDC-Hyd/
├── Frontend/                    # Astro static website
│   ├── src/
│   │   ├── components/          # Reusable Astro components
│   │   ├── layouts/             # Page layouts
│   │   ├── pages/               # Route pages (20+ pages)
│   │   ├── lib/                 # Utilities & Directus integration
│   │   └── styles/              # Global CSS & Tailwind config
│   ├── public/                  # Static assets (images, fonts, etc.)
│   └── package.json
│
├── Backend/
│   ├── scripts/                 # Migration & utility scripts
│   │   ├── upload-logo.js       # Single logo upload script
│   │   └── upload-all-images.js # Batch image migration to Directus
│   │
│   └── SSDC-Hyd_Directus-CMS/   # Directus CMS setup
│       ├── directus/            # Docker-based Directus instance
│       │   ├── docker-compose.yaml
│       │   ├── data/            # PostgreSQL data
│       │   ├── uploads/         # Uploaded files
│       │   └── extensions/      # Directus extensions
│       ├── astro/               # Advanced Astro CMS template
│       └── template/            # Directus data templates
│
└── README.md                    # This file
```

---

## ✨ Features

### Frontend
- 🎨 **Modern Design** - Clean, professional UI with smooth animations
- 📱 **Fully Responsive** - Optimized for all devices
- ⚡ **Fast Performance** - Static site generation for blazing-fast load times
- 🔍 **SEO Optimized** - Meta tags, sitemap, and semantic HTML
- ♿ **Accessible** - WCAG compliant with keyboard navigation
- 🎠 **Interactive Components** - Hero carousel, stats counter, gallery lightbox
- 💬 **Floating Action Buttons** - WhatsApp, Download Brochure, Apply Now

### Backend
- 🗄️ **Directus CMS** - Headless CMS for content management
- 🐳 **Docker Compose** - Easy deployment with PostgreSQL & Redis
- 📤 **Migration Scripts** - Batch upload images and assets
- 🔐 **Authentication** - Secure admin panel access

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend Framework** | [Astro](https://astro.build) v5.x |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) v4.x |
| **Animations** | [AOS](https://michalsnik.github.io/aos/) (Animate On Scroll) |
| **Carousel** | [Swiper.js](https://swiperjs.com/) |
| **CMS** | [Directus](https://directus.io) v11.x |
| **Database** | PostgreSQL 16 (with PostGIS) |
| **Cache** | Redis 6 |
| **Containerization** | Docker Compose |
| **Deployment** | GitHub Pages (Frontend), Docker (Backend) |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Docker](https://www.docker.com/) & Docker Compose (for CMS)
- npm, yarn, or pnpm

### Quick Start

#### 1. Clone the Repository

```bash
git clone https://github.com/UmeshChandra05/SSDC-Hyd.git
cd SSDC-Hyd
```

#### 2. Start the Frontend (Static Site)

```bash
cd Frontend
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

#### 3. Start Directus CMS (Optional)

```bash
cd Backend/SSDC-Hyd_Directus-CMS/directus
docker-compose up -d
```

Access Directus at [http://localhost:8055](http://localhost:8055)

#### 4. Migrate Images to Directus (Optional)

```bash
cd Backend/scripts
npm install
npm run upload-all
```

---

## 📁 Detailed Documentation

- **[Frontend README](./Frontend/README.md)** - Detailed frontend documentation
- **[Backend README](./Backend/README.md)** - Backend & CMS setup guide
- **[Migration Scripts](./Backend/scripts/README.md)** - Image migration tools
- **[Astro CMS Template](./Backend/SSDC-Hyd_Directus-CMS/astro/README.md)** - Advanced Astro + Directus setup

---

## 🌐 Pages & Routes

The website includes 20+ pages covering:

| Category | Pages |
|----------|-------|
| **Main** | Home, About Us, Contact Us |
| **Programs** | Undergraduate Programs, BBA, B.Com, B.Sc AI & ML |
| **Leadership** | President Message, Vice President, Associate VP |
| **Campus** | Buildings, Computer Lab, Library, Cafeteria |
| **Events** | Inauguration, Orientation (Shikhar 2025), Gallery |
| **Resources** | Placements, E-Brochures, Founder Tribute |
| **Legal** | Privacy Policy, Terms & Conditions |
| **Errors** | 400, 403, 404, 500, 503, Offline |

---

## 🎨 Customization

### Brand Colors

```css
--color-primary: #1a2162;    /* Navy Blue */
--color-secondary: #dfbb00;  /* Gold/Yellow */
--color-accent: #E09900;
```

### Environment Variables

**Frontend** (`.env`):
```env
PUBLIC_DIRECTUS_URL=http://localhost:8055
```

**Backend** (Directus):
- `ADMIN_EMAIL` - Admin login email
- `ADMIN_PASSWORD` - Admin password
- `PUBLIC_URL` - Public Directus URL
- See `docker-compose.yaml` for full configuration

---

## 📦 Deployment

### Frontend (GitHub Pages)

The project uses GitHub Actions for automatic deployment:

1. Push to `main` branch
2. GitHub Actions builds and deploys
3. Site available at `https://<username>.github.io/SSDC-Hyd/`

### Backend (Docker)

```bash
cd Backend/SSDC-Hyd_Directus-CMS/directus
docker-compose up -d
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is for demonstration purposes. Please contact SSDCH for licensing information.

---

## 📞 Contact

**Siva Sivani Degree College Hyderabad**  
- Website: [ssdchyderabad.in](https://ssdchyderabad.in)
- Demo: [SSDC-Hyd GitHub Pages](https://umeshchandra05.github.io/SSDC-Hyd/)

---

<p align="center">
  Made with ❤️ for SSDCH
</p>
