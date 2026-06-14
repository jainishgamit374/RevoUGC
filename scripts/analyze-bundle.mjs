import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const assetDir = join(process.cwd(), 'dist', 'assets');

function toKb(bytes) {
  return (bytes / 1024).toFixed(2);
}

function readFiles(dir) {
  return readdirSync(dir)
    .map((name) => {
      const fullPath = join(dir, name);
      const stats = statSync(fullPath);
      return {
        name,
        size: stats.size,
      };
    })
    .sort((a, b) => b.size - a.size);
}

const files = readFiles(assetDir);
const totalBytes = files.reduce((sum, file) => sum + file.size, 0);

console.log('\nBundle size report (largest first):');
files.forEach((file) => {
  const warn = file.size > 200 * 1024 ? '  <-- review this chunk' : '';
  console.log(`- ${file.name}: ${toKb(file.size)} KB${warn}`);
});

console.log(`\nTotal assets size: ${toKb(totalBytes)} KB\n`);
console.log('Optimization checklist:');
console.log('- Keep route-level lazy imports for non-critical pages.');
console.log('- Move heavy libraries into async routes/components.');
console.log('- Convert large images to WebP and serve responsive sizes.');
console.log('- Monitor any chunk above 200 KB and split by feature.\n');
