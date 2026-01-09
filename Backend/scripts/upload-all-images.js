/**
 * upload-all-images.js
 * 
 * Batch uploads all images from Frontend/public/images to Directus CMS.
 * Generates a JSON mapping file for use in the Astro frontend.
 * 
 * Usage:
 *   node upload-all-images.js
 */

const fs = require('fs');
const path = require('path');

// =============================================================================
// CONFIGURATION
// =============================================================================

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8055';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'd1r3ctu5';
const IMAGES_DIR = path.join(__dirname, '../../Frontend/public/images');
const OUTPUT_FILE = path.join(__dirname, '../../Frontend/src/lib/directus-images.json');

// Supported image extensions
const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get MIME type from file extension
 */
function getMimeType(fileName) {
  const ext = path.extname(fileName).toLowerCase();
  const mimeTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

/**
 * Recursively get all image files from a directory
 */
function getAllImages(dir, baseDir = dir) {
  const images = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      images.push(...getAllImages(fullPath, baseDir));
    } else if (IMAGE_EXTENSIONS.includes(path.extname(item).toLowerCase())) {
      // Get relative path from images folder (e.g., "campus/building-1.jpg")
      const relativePath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      images.push({
        fullPath,
        relativePath,
        fileName: item,
      });
    }
  }

  return images;
}

/**
 * Authenticate with Directus
 */
async function authenticate() {
  console.log('🔐 Authenticating with Directus...');

  const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });

  if (!response.ok) {
    throw new Error(`Authentication failed: ${await response.text()}`);
  }

  const data = await response.json();
  console.log('✅ Authentication successful\n');
  return data.data.access_token;
}

/**
 * Upload a single file to Directus
 */
async function uploadFile(token, filePath, relativePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const fileName = path.basename(filePath);
  const mimeType = getMimeType(fileName);

  // Build multipart form data
  const boundary = '----FormBoundary' + Math.random().toString(36).substring(2);

  const formParts = [];

  // File field
  formParts.push(
    `--${boundary}\r\n` +
    `Content-Disposition: form-data; name="file"; filename="${fileName}"\r\n` +
    `Content-Type: ${mimeType}\r\n\r\n`
  );
  formParts.push(fileBuffer);
  formParts.push('\r\n');

  // Title field (use relative path as title for easy identification)
  formParts.push(
    `--${boundary}\r\n` +
    `Content-Disposition: form-data; name="title"\r\n\r\n` +
    `${relativePath}\r\n`
  );

  // Folder field (store folder info in description for reference)
  const folder = path.dirname(relativePath);
  if (folder !== '.') {
    formParts.push(
      `--${boundary}\r\n` +
      `Content-Disposition: form-data; name="description"\r\n\r\n` +
      `Folder: ${folder}\r\n`
    );
  }

  formParts.push(`--${boundary}--\r\n`);

  const body = Buffer.concat(formParts.map(part =>
    Buffer.isBuffer(part) ? part : Buffer.from(part)
  ));

  const response = await fetch(`${DIRECTUS_URL}/files`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
    },
    body: body,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Upload failed for ${relativePath}: ${error}`);
  }

  const data = await response.json();
  return data.data;
}

/**
 * Sleep helper for rate limiting
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// =============================================================================
// MAIN EXECUTION
// =============================================================================

async function main() {
  console.log('');
  console.log('='.repeat(60));
  console.log('  SSDCH Bulk Image Upload Script');
  console.log('='.repeat(60));
  console.log('');

  try {
    // Step 1: Get all images
    console.log('📂 Scanning for images...');
    const images = getAllImages(IMAGES_DIR);
    console.log(`   Found ${images.length} images\n`);

    if (images.length === 0) {
      console.log('No images found. Exiting.');
      return;
    }

    // Step 2: Authenticate
    const token = await authenticate();

    // Step 3: Upload all images
    console.log('📤 Uploading images to Directus...\n');

    const imageMap = {};
    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      const progress = `[${i + 1}/${images.length}]`;

      try {
        process.stdout.write(`${progress} Uploading: ${img.relativePath}... `);
        const uploaded = await uploadFile(token, img.fullPath, img.relativePath);

        // Map: "images/campus/building-1.jpg" -> file ID
        const key = `images/${img.relativePath}`;
        imageMap[key] = uploaded.id;

        console.log(`✅ ${uploaded.id}`);
        successCount++;

        // Small delay to avoid overwhelming the server
        await sleep(100);
      } catch (error) {
        console.log(`❌ ${error.message}`);
        failCount++;
      }
    }

    // Step 4: Save the mapping file
    console.log('\n📝 Saving image mapping...');

    // Ensure directory exists
    const outputDir = path.dirname(OUTPUT_FILE);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(imageMap, null, 2));
    console.log(`   Saved to: ${OUTPUT_FILE}`);

    // Step 5: Summary
    console.log('\n' + '='.repeat(60));
    console.log('  UPLOAD COMPLETE');
    console.log('='.repeat(60));
    console.log(`\n✅ Successful: ${successCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`\n📁 Image mapping saved to:\n   ${OUTPUT_FILE}`);
    console.log(`\n🔗 Directus URL: ${DIRECTUS_URL}`);
    console.log('\n💡 Next: Update .env with PUBLIC_DIRECTUS_URL and restart Astro\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

main();
