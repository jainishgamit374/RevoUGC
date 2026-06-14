import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const PROJECT_ROOT = process.cwd();
const SCAN_DIRS = ['src', 'server'];
const CODE_EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx']);
const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git']);

function walk(dir, files = []) {
  const entries = readdirSync(dir);

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stats = statSync(fullPath);

    if (stats.isDirectory()) {
      if (!IGNORE_DIRS.has(entry)) {
        walk(fullPath, files);
      }
      continue;
    }

    if (CODE_EXTENSIONS.has(extname(entry))) {
      files.push(fullPath);
    }
  }

  return files;
}

function hasAltAttribute(imgTag) {
  return /\balt\s*=\s*['"][^'"]*['"]/i.test(imgTag);
}

function hasPosterAttribute(videoTag) {
  return /\bposter\s*=\s*['"][^'"]*['"]/i.test(videoTag);
}

function runAudit() {
  const files = SCAN_DIRS.flatMap((relativeDir) => walk(join(PROJECT_ROOT, relativeDir)));

  const findings = {
    missingImgAlt: [],
    missingVideoPoster: [],
    consoleLogs: [],
    apiWithoutHandling: [],
  };

  for (const filePath of files) {
    const content = readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const relativePath = filePath.replace(`${PROJECT_ROOT}/`, '');

    const imgTags = content.match(/<img\b[^>]*>/gi) || [];
    imgTags.forEach((imgTag) => {
      if (!hasAltAttribute(imgTag)) {
        findings.missingImgAlt.push({ file: relativePath, tag: imgTag.slice(0, 160) });
      }
    });

    const videoTags = content.match(/<video\b[^>]*>/gi) || [];
    videoTags.forEach((videoTag) => {
      if (!hasPosterAttribute(videoTag)) {
        findings.missingVideoPoster.push({ file: relativePath, tag: videoTag.slice(0, 160) });
      }
    });

    lines.forEach((line, index) => {
      if (/console\.log\s*\(/.test(line)) {
        findings.consoleLogs.push({ file: relativePath, line: index + 1, code: line.trim() });
      }

      if (/\b(fetch\s*\(|axios\.)/.test(line)) {
        const context = lines.slice(Math.max(0, index - 4), index + 8).join('\n');
        const hasTryCatch = /try\s*\{[\s\S]*catch\s*\(/.test(context);
        const hasCatchChain = /\.catch\s*\(/.test(context);

        if (!hasTryCatch && !hasCatchChain) {
          findings.apiWithoutHandling.push({ file: relativePath, line: index + 1, code: line.trim() });
        }
      }
    });
  }

  const totalIssues =
    findings.missingImgAlt.length +
    findings.missingVideoPoster.length +
    findings.consoleLogs.length +
    findings.apiWithoutHandling.length;

  console.log('\nPre-launch audit results');
  console.log('------------------------');
  console.log(`Missing img alt: ${findings.missingImgAlt.length}`);
  console.log(`Missing video poster: ${findings.missingVideoPoster.length}`);
  console.log(`console.log occurrences: ${findings.consoleLogs.length}`);
  console.log(`API calls without obvious handling: ${findings.apiWithoutHandling.length}`);

  if (findings.missingImgAlt.length) {
    console.log('\n[Missing alt attributes]');
    findings.missingImgAlt.slice(0, 10).forEach((item) => {
      console.log(`- ${item.file}`);
    });
  }

  if (findings.missingVideoPoster.length) {
    console.log('\n[Missing video poster attributes]');
    findings.missingVideoPoster.slice(0, 10).forEach((item) => {
      console.log(`- ${item.file}`);
    });
  }

  if (findings.consoleLogs.length) {
    console.log('\n[console.log found]');
    findings.consoleLogs.slice(0, 20).forEach((item) => {
      console.log(`- ${item.file}:${item.line} ${item.code}`);
    });
  }

  if (findings.apiWithoutHandling.length) {
    console.log('\n[Potential unhandled API calls]');
    findings.apiWithoutHandling.slice(0, 20).forEach((item) => {
      console.log(`- ${item.file}:${item.line} ${item.code}`);
    });
  }

  if (totalIssues > 0) {
    console.log(`\nAudit failed with ${totalIssues} issue(s).`);
    process.exit(1);
  }

  console.log('\nAudit passed. No blocking issues found.');
}

runAudit();
