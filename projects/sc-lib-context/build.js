/**
 * Build script for raw source distribution
 * Copies TypeScript source files to dist without compilation
 *
 * Usage:
 *   node build.js         - Build only
 *   node build.js --pack  - Build and create .tgz
 */

const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const SOURCE_DIR = __dirname;
const DEST_DIR = path.resolve(__dirname, '../../dist/sc-lib-context');
const SHOULD_PACK = process.argv.includes('--pack');

// Files and folders to copy
const ITEMS_TO_COPY = [
  'common',
  'core',
  'shared',
  'public-api.ts',
  'package.json',
  'README.md',
  'documentation.json'
];

// Clean and create dest directory
if (fs.existsSync(DEST_DIR)) {
  fs.rmSync(DEST_DIR, { recursive: true });
}
fs.mkdirSync(DEST_DIR, { recursive: true });

/**
 * Recursively copy directory
 */
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Copy a single file
 */
function copyFile(src, dest) {
  fs.copyFileSync(src, dest);
}

// Process each item
console.log('Building sc-lib-context (raw source)...\n');

for (const item of ITEMS_TO_COPY) {
  const srcPath = path.join(SOURCE_DIR, item);
  const destPath = path.join(DEST_DIR, item);

  if (!fs.existsSync(srcPath)) {
    console.log(`  ! Skipping ${item} (not found)`);
    continue;
  }

  const stat = fs.statSync(srcPath);
  if (stat.isDirectory()) {
    copyDir(srcPath, destPath);
    console.log(`  + Copied ${item}/`);
  } else {
    copyFile(srcPath, destPath);
    console.log(`  + Copied ${item}`);
  }
}

// Create index.ts that re-exports public-api
const indexContent = `// Entry point - re-exports public API
export * from './public-api';
`;
fs.writeFileSync(path.join(DEST_DIR, 'index.ts'), indexContent);
console.log('  + Created index.ts');

console.log(`\n[OK] Built to: ${DEST_DIR}`);

// Pack if requested
if (SHOULD_PACK) {
  console.log('\nCreating .tgz package...\n');
  try {
    const result = execSync('npm pack', {
      cwd: DEST_DIR,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe']
    });
    const tgzName = result.trim();
    const tgzPath = path.join(DEST_DIR, tgzName);
    console.log(`[OK] Package created: ${tgzPath}`);
  } catch (error) {
    console.error('[ERROR] Failed to create package:', error.message);
    process.exit(1);
  }
}
