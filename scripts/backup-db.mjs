import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const backupsDir = path.join(process.cwd(), 'backups');
fs.mkdirSync(backupsDir, { recursive: true });

const stamp = new Date().toISOString().slice(0, 10);
const outFile = path.join(backupsDir, `martilloazul-${stamp}.sql`);

const sql = execSync('wsl docker exec dnny-postgres-1 pg_dump -U postgres -d martilloazul', {
  maxBuffer: 50 * 1024 * 1024,
});

fs.writeFileSync(outFile, sql);
console.log(`PostgreSQL backup saved: ${outFile} (${sql.length} bytes)`);
