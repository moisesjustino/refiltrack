// gerar-icones.js
const sharp = require('sharp');

// SVG do ícone (gota d'água azul)
const svg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="100" fill="#111622"/>
  <text x="256" y="360" font-size="300" text-anchor="middle" font-family="Arial">💧</text>
</svg>`);

sharp(svg).resize(192,192).png().toFile('icons/icon-192.png', () => console.log('✅ icon-192.png criado'));
sharp(svg).resize(512,512).png().toFile('icons/icon-512.png', () => console.log('✅ icon-512.png criado'));