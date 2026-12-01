import fs from 'node:fs';
import path from 'node:path';

const dataPath = path.join(process.cwd(), 'src', 'data', 'affiliates.json');
const affiliates = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

let failures = 0;

for (const item of affiliates) {
  if (item.status !== 'active') continue;
  for (const locale of ['es', 'en']) {
    const url = item.urls?.[locale];
    if (!url) continue;
    try {
      const res = await fetch(url, {
        method: 'HEAD',
        redirect: 'follow',
        signal: AbortSignal.timeout(10000),
      });
      // Treat 403/405 from anti-bot WAFs as warning, fail only on 404/410/5xx
      if (res.status === 404 || res.status === 410 || res.status >= 500) {
        console.error(`BROKEN [${res.status}] ${item.slug}-${locale} -> ${url}`);
        failures++;
      } else {
        console.log(`OK [${res.status}] ${item.slug}-${locale}`);
      }
    } catch (err) {
      console.error(`ERROR ${item.slug}-${locale} -> ${url}: ${err.message}`);
      failures++;
    }
  }
}

if (failures > 0) {
  console.error(`Found ${failures} broken affiliate link(s).`);
  process.exit(1);
}
console.log('All active affiliate links checked.');
