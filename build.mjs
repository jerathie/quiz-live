import fs from 'node:fs';
import { transformSync } from 'esbuild';
const qr = transformSync(fs.readFileSync('node_modules/qrcode-generator/dist/qrcode.js','utf8'), { minify: true }).code;
const tpl = fs.readFileSync('src/host.template.html','utf8');
const out = tpl.replace('/*CSS*/', () => fs.readFileSync('src/host.css','utf8'))
  .replace('/*QR*/', () => qr.replace(/<\/script/gi,'<\\/script'))
  .replace('/*JS*/', () => { const snd = {}; for (const f of fs.readdirSync('src/sounds')) if (f.endsWith('.mp3')) snd[f.replace('.mp3','')] = 'data:audio/mpeg;base64,' + fs.readFileSync('src/sounds/'+f).toString('base64');
    return fs.readFileSync('src/host.js','utf8').replace('/*SOUNDS*/{}', () => JSON.stringify(snd))
      .replace('/*TYPES2*/', () => fs.readFileSync('src/types2.js','utf8'))
      .replace('/*I18N*/', () => fs.readFileSync('src/i18n.js','utf8'))
      .replace('/*ROOMCORE*/', () => fs.readFileSync('src/room-core.js','utf8').replace(/^export /m,''))
      .replace('/*SAMPLE*/{}', () => fs.readFileSync('examples/sample.json','utf8'))
      .replace('/*DEMO*/', () => fs.readFileSync('src/demo.js','utf8'))
      .replace("/*PHONE*/''", () => JSON.stringify(fs.readFileSync('public/index.html','utf8')).replace(/<\/script/gi,'<\\/script')); });
fs.writeFileSync('public/host.html', out);
fs.copyFileSync('public/index.html','public/phone.html');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/Quiz Live.html', out);
console.log('host.html', (out.length/1024).toFixed(0)+' KB');
