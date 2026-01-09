# SSDCH Migration Scripts

Scripts for migrating assets and content from local files to Directus CMS.

## Prerequisites

1. **Directus must be running**
   ```bash
   cd ../SSDC-Hyd_Directus-CMS/directus
   docker-compose up -d
   ```

2. **Install dependencies**
   ```bash
   cd Backend/scripts
   npm install
   ```

## Scripts

### upload-logo.js

Uploads the website logo to Directus.

**Usage:**
```bash
npm run upload-logo
```

**What it does:**
1. Authenticates with Directus using admin credentials
2. Uploads the logo file to Directus Files
3. Prints the file ID and public URL

**Configuration (via environment variables):**
- `DIRECTUS_URL` - Directus server URL (default: `http://localhost:8055`)
- `ADMIN_EMAIL` - Admin email (default: `admin@example.com`)
- `ADMIN_PASSWORD` - Admin password (default: `d1r3ctu5`)
- `LOGO_PATH` - Path to logo file (default: `../../Frontend/public/images/logo-light.png`)

**Example output:**
```
📋 File Details:
   ID: a1b2c3d4-e5f6-7890-abcd-ef1234567890
   Filename: logo-light.png
   Type: image/png

🔗 URLs:
   Public URL: http://localhost:8055/assets/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

## After Upload

1. Copy the file ID from the script output
2. Update `Frontend/.env`:
   ```env
   PUBLIC_DIRECTUS_URL=http://localhost:8055
   PUBLIC_LOGO_FILE_ID=<your-file-id>
   ```
3. Restart the Astro dev server

## Next Steps

After verifying the logo workflow:
- Batch upload all images (create `upload-all-images.js`)
- Migrate text content to Directus collections
- Set up Directus data model for navigation, SEO, etc.
