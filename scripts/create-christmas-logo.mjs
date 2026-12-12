import { readFile, writeFile } from 'node:fs/promises';
const directory = new URL('../src/assets/images/', import.meta.url);
const base = await readFile(new URL('olseda-logo.svg', directory), 'utf8');
// Keep the original vector mark intact; the cap is a separate transparent vector layer.
const cap = `<g id="christmas-cap" transform="rotate(-12 380 80)">
  <path fill="#B52B36" d="M325 80C338 45 351 14 388 7C422 0 448 12 461 43C445 32 428 29 416 36C424 50 431 66 435 82Z"/>
  <path fill="#8D1D29" d="M388 7C374 23 368 43 367 72L354 74C357 42 367 20 388 7Z"/>
  <path fill="#FFFFFF" stroke="#9B8B69" stroke-width="1.5" stroke-linejoin="round" d="M318 75Q377 62 441 77L441 98Q377 86 318 98Z"/>
  <path fill="none" stroke="#E5E5E5" stroke-width="1.5" d="M326 91Q379 80 432 92"/>
  <circle cx="460" cy="44" r="12" fill="#FFFFFF" stroke="#9B8B69" stroke-width="1.5"/>
</g>`;
const seasonal = base.replace('viewBox="0 0 780 380" width="780" height="380"', 'viewBox="0 -18 780 398" width="780" height="398"').replace('<title id="title">EventsbyOlseda</title>', '<title id="title">EventsbyOlseda, Christmas edition</title>').replace('</svg>', `${cap}</svg>`);
await writeFile(new URL('olseda-logo-christmas.svg', directory), seasonal);
console.log('Created transparent Christmas SVG; original gold logo preserved.');
