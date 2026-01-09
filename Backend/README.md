# SSDCH Backend - Directus CMS & Migration Tools

[![Directus](https://img.shields.io/badge/Directus-11.x-6644FF?logo=directus&logoColor=white)](https://directus.io)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-6-DC382D?logo=redis&logoColor=white)](https://redis.io/)

Backend infrastructure for **Siva Sivani Degree College Hyderabad (SSDCH)** website, featuring Directus CMS for content management and migration scripts for asset handling.

---

## 📋 Overview

The backend consists of two main components:

1. **Migration Scripts** (`scripts/`) - Node.js scripts for uploading images and assets to Directus
2. **Directus CMS** (`SSDC-Hyd_Directus-CMS/`) - Complete headless CMS setup with Docker

---

## 📁 Directory Structure

```
Backend/
├── scripts/                        # Migration & utility scripts
│   ├── package.json                # Script dependencies
│   ├── README.md                   # Script documentation
│   ├── upload-logo.js              # Single logo upload
│   └── upload-all-images.js        # Batch image migration
│
└── SSDC-Hyd_Directus-CMS/          # Directus CMS setup
    ├── package.json                # CMS template metadata
    ├── README.md                   # CMS overview
    │
    ├── directus/                   # Docker-based Directus
    │   ├── docker-compose.yaml     # Docker services config
    │   ├── data/                   # PostgreSQL database files
    │   │   └── database/
    │   ├── uploads/                # Uploaded files storage
    │   └── extensions/             # Directus extensions
    │
    ├── astro/                      # Advanced Astro + Directus template
    │   ├── package.json            # Dependencies (React, Radix UI, etc.)
    │   ├── README.md               # Template documentation
    │   ├── src/
    │   │   ├── components/         # React + Shadcn components
    │   │   ├── lib/                # Directus SDK integration
    │   │   ├── pages/              # Astro pages
    │   │   └── types/              # TypeScript types
    │   └── ...
    │
    └── template/                   # Directus data templates
        ├── package.json
        ├── README.md
        └── src/
```

---

## 🚀 Quick Start

### Prerequisites

- [Docker](https://www.docker.com/) & Docker Compose
- [Node.js](https://nodejs.org/) v18+
- npm or pnpm

### 1. Start Directus CMS

```bash
cd Backend/SSDC-Hyd_Directus-CMS/directus
docker-compose up -d
```

Access Directus admin panel at: **http://localhost:8055**

Default credentials (from docker-compose):
- Email: `admin@example.com`
- Password: `d1r3ctu5`

### 2. Run Migration Scripts

```bash
cd Backend/scripts
npm install

# Upload single logo
npm run upload-logo

# Upload all images
npm run upload-all
```

---

## 📦 Components

### Migration Scripts

Located in `scripts/` directory:

| Script | Purpose | Command |
|--------|---------|---------|
| `upload-logo.js` | Upload website logo to Directus | `npm run upload-logo` |
| `upload-all-images.js` | Batch upload all images from Frontend | `npm run upload-all` |

#### Configuration

Scripts use environment variables:

```env
DIRECTUS_URL=http://localhost:8055
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=d1r3ctu5
```

#### What `upload-all-images.js` Does

1. Scans `Frontend/public/images/` for all image files
2. Authenticates with Directus admin API
3. Uploads each image to Directus files
4. Generates `Frontend/src/lib/directus-images.json` mapping

Supported formats: `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.webp`

---

### Directus CMS

The `SSDC-Hyd_Directus-CMS/directus/` folder contains a Docker Compose setup:

#### Services

| Service | Image | Port | Purpose |
|---------|-------|------|---------|
| `directus` | `directus/directus:11.12.0` | 8055 | Headless CMS |
| `database` | `postgis/postgis:16-master` | - | PostgreSQL database |
| `cache` | `redis:6` | - | Redis caching |

#### Key Features

- **Admin Panel** - Visual content management
- **REST & GraphQL APIs** - Content delivery
- **File Storage** - Asset management
- **User Management** - Role-based access
- **Webhooks** - Event notifications
- **Extensions** - Custom functionality

#### Environment Variables

Create a `.env` file in the `directus/` folder:

```env
# Database
DB_USER=directus
DB_PASSWORD=directus
DB_DATABASE=directus

# Directus
DIRECTUS_SECRET=your-secret-key
DIRECTUS_PORT=8055
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=d1r3ctu5

# Cache
CACHE_ENABLED=true
CACHE_AUTO_PURGE=true

# WebSockets
WEBSOCKETS_ENABLED=true

# URLs
PUBLIC_URL=http://localhost:8055

# CORS
CORS_ENABLED=true
CORS_ORIGIN=http://localhost:4321

# Extensions
EXTENSIONS_PATH=./extensions
EXTENSIONS_AUTO_RELOAD=true
EXTENSIONS_ROLLDOWN=true
```

---

### Advanced Astro Template

The `SSDC-Hyd_Directus-CMS/astro/` folder contains a feature-rich Astro template:

#### Tech Stack

- **Astro** v5.x with SSR support
- **React** v19 for interactive components
- **Shadcn/UI** components (Radix UI based)
- **Directus SDK** for API integration
- **Tailwind CSS** for styling
- **TypeScript** for type safety

#### Features

- 🔌 Full Directus integration
- 📝 Visual editing support
- 🎨 Pre-built UI components
- 📄 Dynamic page builder
- 👁️ Live preview mode
- 🚀 Vercel/Netlify deployment ready

#### Getting Started with Astro Template

```bash
cd Backend/SSDC-Hyd_Directus-CMS/astro
pnpm install
pnpm run dev
```

See [astro/README.md](./SSDC-Hyd_Directus-CMS/astro/README.md) for detailed documentation.

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f directus

# Restart Directus
docker-compose restart directus

# Reset database (WARNING: deletes all data)
docker-compose down -v
rm -rf data/database/*
docker-compose up -d
```

---

## 🔄 Workflow

### Content Management Workflow

1. **Start Directus** - Run Docker Compose
2. **Upload Assets** - Use migration scripts or Directus UI
3. **Create Content** - Use Directus admin panel
4. **Fetch in Frontend** - Use Directus SDK or REST API
5. **Build & Deploy** - Generate static site

### Image Migration Workflow

```
Frontend/public/images/
        ↓
    upload-all-images.js
        ↓
    Directus Files
        ↓
    directus-images.json
        ↓
    Frontend src/lib/
```

---

## 🔗 API Endpoints

When Directus is running:

| Endpoint | Description |
|----------|-------------|
| `http://localhost:8055` | Admin panel |
| `http://localhost:8055/admin` | Admin dashboard |
| `http://localhost:8055/items/{collection}` | REST API |
| `http://localhost:8055/graphql` | GraphQL endpoint |
| `http://localhost:8055/assets/{file-id}` | File assets |

### Example API Calls

```bash
# Get all files
curl http://localhost:8055/files

# Get specific asset
curl http://localhost:8055/assets/{file-id}

# Authenticate
curl -X POST http://localhost:8055/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"d1r3ctu5"}'
```

---

## 📚 Additional Documentation

- [Migration Scripts README](./scripts/README.md)
- [Directus CMS Template README](./SSDC-Hyd_Directus-CMS/README.md)
- [Astro Template README](./SSDC-Hyd_Directus-CMS/astro/README.md)
- [Directus Official Docs](https://docs.directus.io/)

---

## 🛠️ Troubleshooting

### Common Issues

**Docker containers not starting:**
```bash
# Check Docker status
docker-compose ps

# View logs for errors
docker-compose logs
```

**Database connection failed:**
```bash
# Ensure database is healthy
docker-compose exec database pg_isready

# Restart services
docker-compose restart
```

**Upload scripts failing:**
- Verify Directus is running (`http://localhost:8055`)
- Check admin credentials in script or environment
- Ensure images exist in `Frontend/public/images/`

**Port 8055 already in use:**
```bash
# Change port in docker-compose.yaml or .env
DIRECTUS_PORT=8056
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Test with Docker Compose
5. Submit a pull request

---

## 📄 License

This project is for demonstration purposes. Please contact SSDCH for licensing information.

---

<p align="center">
  Powered by <a href="https://directus.io">Directus</a> 🐰
</p>
