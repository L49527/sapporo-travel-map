#!/usr/bin/env node
// Bump the ?v= of changed files in index.html and sw.js, and the sw.js cache names.
// Usage: node scripts/bump-version.cjs css/site.css js/app.js
//        node scripts/bump-version.cjs            (cache names only)
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const files = ['index.html', 'sw.js'];
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const now = new Date();
const stamp = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0')
  + 't' + String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');

const targets = process.argv.slice(2).map((f) => f.replace(/^\.\//, ''));
for (const t of targets) {
  if (!fs.existsSync(path.join(root, t))) {
    console.error('No such file: ' + t);
    process.exit(1);
  }
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const f of files) {
  let s = read(f);
  for (const t of targets) {
    const re = new RegExp('(\\./' + escape(t) + ')(\\?v=[\\w-]+)?(?=["\'])', 'g');
    if (!re.test(s)) console.warn(f + ': ' + t + ' not referenced');
    s = s.replace(re, '$1?v=' + stamp);
  }
  if (f === 'sw.js') {
    s = s.replace(/(sapporo-travel-(?:shell|photos)-v)(\d+)/g, (_, p, n) => p + (Number(n) + 1));
  }
  write(f, s);
}
console.log('Bumped ' + (targets.join(', ') || 'cache names') + ' -> ' + stamp);
