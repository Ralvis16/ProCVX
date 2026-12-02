#!/usr/bin/env node
// Bumps every local "?v=N" cache-busting query in index.html to (highest N) + 1,
// and renames the service worker cache to match ("procvx-vN"), so every release
// reinstalls the offline copy instead of mixing old and new files.
// Usage: node tools/bump-version.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'index.html');
const swFile = path.join(__dirname, '..', 'sw.js');
const html = fs.readFileSync(file, 'utf8');
const sw = fs.readFileSync(swFile, 'utf8');
const pattern = /((?:src|href)="(?!https?:)[^"?]+\.(?:js|css))\?v=(\d+)"/g;
const cachePattern = /const CACHE_NAME = 'procvx-v\d+';/;

const versions = [...html.matchAll(pattern)].map(m => Number(m[2]));
if (versions.length === 0) {
    console.error('No "?v=" references found in index.html');
    process.exit(1);
}
if (!cachePattern.test(sw)) {
    console.error('No CACHE_NAME found in sw.js');
    process.exit(1);
}
const next = Math.max(...versions) + 1;
fs.writeFileSync(file, html.replace(pattern, `$1?v=${next}"`));
fs.writeFileSync(swFile, sw.replace(cachePattern, `const CACHE_NAME = 'procvx-v${next}';`));
console.log(`Updated ${versions.length} references and the service worker cache to v${next}`);
