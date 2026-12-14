import { createRequire } from 'node:module';
import { f } from './svg.js';
export const LUCIDE = Object.setPrototypeOf(createRequire(import.meta.url)('./lucide.json'), null);        // line icons, ISC licence, see lucide.LICENSE
/** draw a line icon with its top-left corner at x, y */
export const icon = (c, name, x, y, size, color, width = 2, extra = '') => c.add(`<g transform="translate(${f(x)} ${f(y)}) scale(${f(size / 24, 4)})" stroke="${color}" stroke-width="${f(width * 24 / size * size / 24)}" stroke-linecap="round" stroke-linejoin="round" fill="none"${extra}>${LUCIDE[name] || LUCIDE.circle}</g>`);
