import { execFile } from 'node:child_process';
import { rm } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const archive = join(root, 'dist/olseda-events-static.zip');

await rm(archive, { force: true });
await new Promise((resolve, reject) => {
  execFile('zip', ['-qr', archive, '.'], { cwd: join(root, 'dist/site') }, (error) => {
    if (error) reject(error);
    else resolve();
  });
});

console.log(`Packaged ${archive}`);
