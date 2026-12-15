import sharp from 'sharp';

// Keep the name and URL inside the central crop used by social link cards.
const glyphs = [];
const symbols = '.:-=+';
for (let row = 0; row < 45; row++) {
  for (let col = 0; col < 87; col++) {
    const x = col * 14;
    const y = row * 14;
    const u = x / 1200;
    const v = y / 630;
    const curve = 0.5 + Math.sin(u * 6.2 - 0.8) * 0.25;
    const field = Math.exp(-Math.pow((v - curve) / 0.13, 2));
    const edge = Math.pow(Math.abs(u - 0.5) * 2, 0.65);
    const value = field * (0.18 + edge * 0.82);
    if (value < 0.12 || (row * 17 + col * 23) % 11 < 2) continue;
    const colour = u < 0.48 ? '#b29aff' : '#ffab8f';
    const char = symbols[Math.min(4, Math.floor(value * 5))];
    glyphs.push(`<text x="${x}" y="${y}" fill="${colour}" opacity="${(value * 0.5).toFixed(3)}">${char}</text>`);
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="violet"><stop stop-color="#342354" stop-opacity=".55"/><stop offset="1" stop-color="#101014" stop-opacity="0"/></radialGradient><radialGradient id="peach"><stop stop-color="#59312e" stop-opacity=".4"/><stop offset="1" stop-color="#101014" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#101014"/>
<ellipse cx="100" cy="175" rx="430" ry="250" fill="url(#violet)"/><ellipse cx="1130" cy="420" rx="420" ry="240" fill="url(#peach)"/>
<g font-family="Consolas,monospace" font-size="12">${glyphs.join('')}</g>
<text x="600" y="316" text-anchor="middle" font-family="Arial, sans-serif" font-size="88" font-weight="600" letter-spacing="-4" fill="#eeedf3">Armaan Mathur<tspan fill="#ff987c">.</tspan></text>
<text x="600" y="370" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" letter-spacing=".6" fill="#b9b2c7">armaanmathur.com</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/social-preview-v2.png');
