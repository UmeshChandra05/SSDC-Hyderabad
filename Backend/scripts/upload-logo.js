/**
 * upload-logo.js
 * 
 * Simple script to upload the website logo to Directus CMS.
 * This script demonstrates the workflow for migrating local assets to Directus.
 * 
 * Usage:
 *   node upload-logo.js
 * 
 * Prerequisites:
 *   - Directus must be running (docker-compose up)
 *   - Place your logo file at: ../assets/logo.png (relative to this script)
 *     OR modify LOGO_PATH below to point to your logo
 */

const fs = require('fs');
const path = require('path');

// =============================================================================
// CONFIGURATION
// =============================================================================

// Directus server URL
const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8055';

// Admin credentials (from directus/.env)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'd1r3ctu5';

// Path to the logo file (relative to this script or absolute)
const LOGO_PATH = process.env.LOGO_PATH || path.join(__dirname, '../../Frontend/public/images/logo-light.png');

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Authenticate with Directus and get an access token
 * @returns {Promise<string>} Access token
 */
async function authenticate() {
  console.log('🔐 Authenticating with Directus...');
  
  const response = await fetch(`${DIRECTUS_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Authentication failed: ${error}`);
  }

  const data = await response.json();
  console.log('✅ Authentication successful');
  return data.data.access_token;
}

/**
 * Upload a file to Directus
 * @param {string} token - Access token
 * @param {string} filePath - Path to the file to upload
 * @returns {Promise<object>} Uploaded file data
 */
async function uploadFile(token, filePath) {
  console.log(`📤 Uploading file: ${filePath}`);

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  // Read the file
  const fileBuffer = fs.readFileSync(filePath);
  const fileName = path.basename(filePath);
  const mimeType = getMimeType(fileName);

  // Build multipart form data manually for compatibility
  const boundary = '----FormBoundary' + Math.random().toString(36).substring(2);
  
  const formParts = [];
  
  // Add file field
  formParts.push(
    `--${boundary}\r\n` +
    `Content-Disposition: form-data; name="file"; filename="${fileName}"\r\n` +
    `Content-Type: ${mimeType}\r\n\r\n`
  );
  formParts.push(fileBuffer);
  formParts.push('\r\n');
  
  // Add title field
  formParts.push(
    `--${boundary}\r\n` +
    `Content-Disposition: form-data; name="title"\r\n\r\n` +
    `SSDCH Logo\r\n`
  );
  
  // End boundary
  formParts.push(`--${boundary}--\r\n`);
  
  // Combine all parts
  const body = Buffer.concat(formParts.map(part => 
    Buffer.isBuffer(part) ? part : Buffer.from(part)
  ));

  // Upload to Directus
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
    throw new Error(`Upload failed: ${error}`);
  }

  const data = await response.json();
  console.log('✅ File uploaded successfully');
  return data.data;
}

/**
 * Get MIME type from file extension
 * @param {string} fileName - File name
 * @returns {string} MIME type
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

// =============================================================================
// MAIN EXECUTION
// =============================================================================

async function main() {
  console.log('');
  console.log('='.repeat(60));
  console.log('  SSDCH Logo Upload Script');
  console.log('='.repeat(60));
  console.log('');
  console.log(`📍 Directus URL: ${DIRECTUS_URL}`);
  console.log(`📁 Logo Path: ${LOGO_PATH}`);
  console.log('');

  try {
    // Step 1: Authenticate
    const token = await authenticate();

    // Step 2: Upload the logo
    const uploadedFile = await uploadFile(token, LOGO_PATH);

    // Step 3: Display results
    console.log('');
    console.log('='.repeat(60));
    console.log('  UPLOAD COMPLETE');
    console.log('='.repeat(60));
    console.log('');
    console.log('📋 File Details:');
    console.log(`   ID: ${uploadedFile.id}`);
    console.log(`   Filename: ${uploadedFile.filename_download}`);
    console.log(`   Type: ${uploadedFile.type}`);
    console.log(`   Size: ${(uploadedFile.filesize / 1024).toFixed(2)} KB`);
    console.log('');
    console.log('🔗 URLs:');
    console.log(`   Public URL: ${DIRECTUS_URL}/assets/${uploadedFile.id}`);
    console.log(`   With filename: ${DIRECTUS_URL}/assets/${uploadedFile.id}/${uploadedFile.filename_download}`);
    console.log('');
    console.log('💡 Next Steps:');
    console.log('   1. Copy the file ID above');
    console.log('   2. Add to your Frontend .env file:');
    console.log(`      PUBLIC_DIRECTUS_URL=${DIRECTUS_URL}`);
    console.log(`      PUBLIC_LOGO_FILE_ID=${uploadedFile.id}`);
    console.log('');

  } catch (error) {
    console.error('');
    console.error('❌ Error:', error.message);
    console.error('');
    process.exit(1);
  }
}

// Run the script
main();
