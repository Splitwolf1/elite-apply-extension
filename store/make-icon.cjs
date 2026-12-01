// Store icon: 128×128 PNG, 96 px artwork with 16 px transparent padding (Chrome Web Store rule).
// node store/make-icon.cjs
const sharp = require('sharp')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
<rect x="16" y="16" width="96" height="96" rx="22" fill="#2f5bff"/>
<g transform="translate(29.4 29.4) scale(1.08)">
<path d="M16 6h22l12 12v36a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#fff"/>
<path d="M21 48L31 38L41 28" fill="none" stroke="#9fb4ff" stroke-width="5" stroke-linecap="round"/>
<circle cx="21" cy="48" r="5" fill="#2f5bff"/><circle cx="31" cy="38" r="5" fill="#2f5bff"/>
<path d="M41 19q1 8 9 9q-8 1-9 9q-1-8-9-9q8-1 9-9z" fill="#2f5bff"/>
</g></svg>`
sharp(Buffer.from(svg), { density: 288 }).resize(128, 128).png().toFile('store/images/store-icon-128.png').then(() => console.log('✔ store-icon-128.png'))
