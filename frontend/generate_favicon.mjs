import { faLink } from '@fortawesome/free-solid-svg-icons';
import fs from 'fs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
<defs>
<linearGradient id="grad" x1="0%" y1="100%" x2="100%" y2="0%">
<stop offset="0%" stop-color="#9333ea"/>
<stop offset="100%" stop-color="#3b82f6"/>
</linearGradient>
</defs>
<rect width="512" height="512" rx="120" fill="url(#grad)"/>
<g transform="translate(76, 76) scale(0.70)">
<path fill="white" d="${faLink.icon[4]}"/>
</g>
</svg>`;
fs.writeFileSync('./public/favicon.svg', svg);
