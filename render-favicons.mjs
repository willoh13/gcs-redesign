// render each SVG variant to PNG at favicon sizes
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const variants = {
  a: `<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0E0E10"/><text x="32" y="46" text-anchor="middle" font-family="Impact,Helvetica Neue,sans-serif" font-weight="900" font-size="42" fill="#E8D11C">G</text><rect x="6" y="58" width="52" height="3" fill="#E8D11C"/></svg>`,
  b: `<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0E0E10"/><polygon points="22,8 42,8 48,14 56,14 56,24 60,28 60,36 56,40 56,50 48,50 42,56 22,56 16,50 8,50 8,40 4,36 4,28 8,24 8,14 16,14" fill="#3A3D42"/><rect x="22" y="30" width="20" height="4" fill="#E8D11C"/></svg>`,
  c: `<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0E0E10"/><rect x="6" y="6" width="52" height="3" fill="#E8D11C"/><text x="32" y="42" text-anchor="middle" font-family="Impact,Helvetica Neue,sans-serif" font-weight="900" font-size="28" fill="#EDEAE0">GCS</text><rect x="6" y="55" width="52" height="3" fill="#E8D11C"/></svg>`,
  d: `<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0E0E10"/><g stroke="#E8D11C" stroke-width="6" stroke-linecap="round"><line x1="32" y1="14" x2="32" y2="50"/><line x1="14" y1="32" x2="50" y2="32"/><line x1="20" y1="20" x2="44" y2="44"/><line x1="44" y1="20" x2="20" y2="44"/></g><circle cx="32" cy="32" r="3" fill="#E8D11C"/></svg>`,
};

await fs.mkdir('img/favicons', {recursive: true});

for (const [name, svg] of Object.entries(variants)) {
  for (const size of [16, 32, 64, 180, 512]) {
    const wrapped = `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent}svg{display:block}</style></head><body>${svg.replace(/width="64"/g,`width="${size}"`).replace(/height="64"/g,`height="${size}"`)}</body></html>`;
    await fs.writeFile(`favicon-tmp-${name}-${size}.html`, wrapped);
    const out = `img/favicons/${name}-${name==='a'?'g-mono':name==='b'?'i-beam':name==='c'?'gcs-bars':'spark'}-${size}.png`;
    await new Promise((res,rej)=>{
      const p = spawn('google-chrome', ['--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
        `--screenshot=${out}`, '--window-size='+size+','+size, `favicon-tmp-${name}-${size}.html`], {cwd:'/tmp/gcs-redesign'});
      p.on('exit', c => c===0?res():rej(new Error('chrome exit '+c)));
      p.on('error', rej);
    });
    await fs.unlink(`favicon-tmp-${name}-${size}.html`).catch(()=>{});
    console.log('rendered', name, size, '->', out);
  }
}
console.log('done');
