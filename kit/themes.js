// a = lead colour, b = second, c = third, hot = fire and warnings, sun = highlights
const T = (bg, bg2, line, text, mut, dim, a, b, c, hot, sun) => ({ bg, bg2, line, text, mut, dim, a, b, c, hot, sun });
export const THEMES = {
  midnight: T('#0B0F1A', '#141B2B', '#242E45', '#F3F6FC', '#A3AEC6', '#66728E', '#6EA8FF', '#A78BFA', '#4ADE9C', '#FF6B3D', '#FFC84A'),
  ember:    T('#140B08', '#23130D', '#3C2218', '#FFF4EC', '#D4B5A5', '#8F6C5C', '#FF7A2F', '#FFC247', '#FF4D6D', '#FF5A2A', '#FFD36B'),
  neon:     T('#07080F', '#10121F', '#262A44', '#F4F6FF', '#A4A9CC', '#666C93', '#00E5FF', '#FF3DCB', '#39FFB0', '#FF5E3A', '#FFE14A'),
  aurora:   T('#07131A', '#0E2029', '#1D3944', '#EEFBF8', '#9DC2C4', '#5D8488', '#3CE6B4', '#5BA8FF', '#B388FF', '#FF8A5B', '#FFE08A'),
  matrix:   T('#030A05', '#08160C', '#14321D', '#DFFFE8', '#8CC79D', '#4E8460', '#2BFF6F', '#A6FF4D', '#00D9A3', '#B8FF3D', '#F0FF6B'),
  gold:     T('#0F0D09', '#1B1710', '#37301F', '#FBF4E2', '#C9BC9A', '#857A5E', '#E8C266', '#B98A3A', '#F6E6B8', '#E8903A', '#FFE08A'),
  tokyo:    T('#1A1B26', '#24283B', '#363B54', '#DCE3FF', '#A0A8CD', '#6B7299', '#7AA2F7', '#BB9AF7', '#9ECE6A', '#FF9E64', '#E0AF68'),
  dracula:  T('#282A36', '#343746', '#4B4F66', '#F8F8F2', '#C3C5D4', '#8388A3', '#BD93F9', '#FF79C6', '#50FA7B', '#FFB86C', '#F1FA8C'),
  nord:     T('#2E3440', '#3B4252', '#4C566A', '#ECEFF4', '#C2CAD8', '#8A94A8', '#88C0D0', '#B48EAD', '#A3BE8C', '#D08770', '#EBCB8B'),
  github:   T('#0D1117', '#151B23', '#30363D', '#F0F6FC', '#9DA7B3', '#6E7781', '#4493F8', '#AB7DF8', '#3FB950', '#F0883E', '#E3B341'),
  light:    T('#FFFFFF', '#F4F7FA', '#D5DCE4', '#1B2128', '#57616D', '#8A94A0', '#0B6BDE', '#8250DF', '#1A8A42', '#E5561B', '#C98A00'),
  paper:    T('#FBF9F4', '#F2EEE4', '#DED7C8', '#1D1A15', '#665F53', '#978E7F', '#C8452B', '#2B6A99', '#3A8659', '#DB5A24', '#B98412'),
  sakura:   T('#FFF6F9', '#FDE9F0', '#F3CCDB', '#3B1B2A', '#86596C', '#B58A9D', '#E8487F', '#9B62D8', '#2E9E88', '#F2603F', '#D9930F'),
};
// Surfaces: w = border width, r = corner size, shadow = hard shadow in px, edge = border colour, fx = texture, type = lettering
const S = (palette, look = {}, type = '') => ({ ...T(...palette), look, type });
Object.assign(THEMES, {
  mocha: S(['#1E1E2E', '#262638', '#45475A', '#CDD6F4', '#A6ADC8', '#7F849C', '#89B4FA', '#CBA6F7', '#A6E3A1', '#FAB387', '#F9E2AF']),
  latte: S(['#EFF1F5', '#E6E9EF', '#BCC0CC', '#33364A', '#555870', '#8C8FA1', '#1E66F5', '#8839EF', '#2C8021', '#D9480F', '#B8720B']),
  gruvbox: S(['#282828', '#32302F', '#504945', '#F2E5BC', '#C9BA9B', '#928374', '#83A598', '#D3869B', '#B8BB26', '#FE8019', '#FABD2F'], { r: 8 }),
  onedark: S(['#21252B', '#2C313A', '#3E4451', '#E6EAF2', '#B4BBC8', '#7F848E', '#61AFEF', '#C678DD', '#98C379', '#E06C75', '#E5C07B'], { r: 8 }),
  rosepine: S(['#191724', '#1F1D2E', '#403D52', '#E0DEF4', '#A9A5C4', '#6E6A86', '#9CCFD8', '#C4A7E7', '#EBBCBA', '#EB6F92', '#F6C177']),
  slate: S(['#08090C', '#101217', '#262A33', '#F4F5F8', '#9A9FAB', '#62666F', '#7C83FF', '#B59AFF', '#4CC38A', '#EB5757', '#F2C94C'], { w: 1, r: 12, fx: 'spot' }),
  mono: S(['#000000', '#0A0A0A', '#333333', '#FFFFFF', '#A6A6A6', '#707070', '#FFFFFF', '#C9C9C9', '#8F8F8F', '#EDEDED', '#D4D4D4'], { w: 1, r: 10 }),
  bento: S(['#F5F5F7', '#FFFFFF', '#E1E1E6', '#1D1D1F', '#5E5E63', '#9A9AA0', '#0066CC', '#7D3FC8', '#1E7D34', '#D9480F', '#B36B00'], { w: 1, r: 28 }),
  glass: S(['#1A1C38', '#262A52', '#6E74B8', '#FFFFFF', '#C9CCEE', '#8D92C4', '#7CC8FF', '#E29BFF', '#7CF2C4', '#FF9A8A', '#FFE08A'], { w: 1.4, r: 24, fx: 'glass' }),
  mesh: S(['#FFFFFF', '#F6F9FC', '#DCE6F0', '#0A2540', '#4A5F76', '#8898AA', '#635BFF', '#D6409F', '#0E8A8A', '#E8590C', '#C58A00'], { w: 1, r: 16, fx: 'mesh' }),
  brutal: S(['#FFE45C', '#FFE45C', '#111111', '#111111', '#3A3415', '#6E6528', '#2B4BFF', '#C0268F', '#0B6B3A', '#E0301E', '#8A5A00'], { w: 3, r: 4, shadow: 7, edge: '#111111' }),
  bauhaus: S(['#F4EBDD', '#F4EBDD', '#1A1A1A', '#1A1A1A', '#4A443B', '#857B6C', '#D62B1F', '#1F4FA8', '#1A1A1A', '#D62B1F', '#B87C00'], { w: 2.5, r: 0, fx: 'bauhaus', edge: '#1A1A1A' }),
  swiss: S(['#FFFFFF', '#FFFFFF', '#D0D0D0', '#111111', '#4D4D4D', '#8A8A8A', '#E30613', '#111111', '#4D4D4D', '#E30613', '#8A6D00'], { w: 0, r: 0, fx: 'swiss' }),
  newsprint: S(['#F4F0E4', '#F4F0E4', '#2B2823', '#1B1916', '#514B41', '#857D6E', '#1B1916', '#6B2A1E', '#7A7263', '#8E1F16', '#6B5312'], { w: 1.2, r: 0, fx: 'double', edge: '#2B2823' }, 'serif'),
  contrast: S(['#000000', '#000000', '#FFFFFF', '#FFFFFF', '#E0E0E0', '#A8A8A8', '#FFFF00', '#00FFFF', '#00FF66', '#FF6A3D', '#FFD400'], { w: 3, r: 6 }),
  retro95: S(['#C0C0C0', '#C0C0C0', '#808080', '#000000', '#2E2E2E', '#5C5C5C', '#000080', '#800080', '#006400', '#A80000', '#6B5000'], { w: 2, r: 0, fx: 'bevel' }),
  amber: S(['#140C02', '#1C1104', '#4A3209', '#FFC45A', '#D99A32', '#94681F', '#FFB000', '#FFD27A', '#FFE4A8', '#FF8A1F', '#FFE08A'], { w: 2, r: 14, fx: 'scan' }, 'mono'),
  handheld: S(['#C4CF9A', '#C4CF9A', '#5A6B2F', '#0F2A0F', '#26421F', '#55703C', '#1F4A1F', '#306230', '#0F380F', '#3B5A1C', '#4A5F14'], { w: 4, r: 6, fx: 'pixels', edge: '#306230' }, 'pixel'),
  synthwave: S(['#1A1033', '#241544', '#4A2A7A', '#FBF0FF', '#C8A8E8', '#8A68B5', '#FF4FC3', '#36F0FF', '#FFE14A', '#FF7A4F', '#FFD166'], { w: 2, r: 12, fx: 'horizon' }),
  vapor: S(['#F7D9F5', '#E3E0FF', '#C9A8E6', '#33164F', '#5E3F80', '#9A7DB8', '#C2278F', '#2A7FB8', '#1E7F70', '#D9483A', '#A86A00'], { w: 2, r: 6, fx: 'mesh' }),
  arcade: S(['#0A0A14', '#12121F', '#4A4A78', '#FFFFFF', '#B8B8D8', '#7A7A9C', '#FFDE1F', '#FF3B6B', '#2FE6FF', '#FF7A1F', '#FFDE1F'], { w: 4, r: 0, fx: 'pixels' }, 'pixel'),
  cyber: S(['#0B0C10', '#14161E', '#4A4312', '#FDF6D8', '#C9BE8A', '#857B52', '#FCEE0A', '#00F0FF', '#FF2E63', '#FF2E63', '#FCEE0A'], { w: 2, r: 0, cut: 20, edge: '#FCEE0A', fx: 'lines' }),
  halftone: S(['#FFFFFF', '#FFFFFF', '#111111', '#111111', '#404040', '#7A7A7A', '#D6202B', '#111111', '#555555', '#D6202B', '#8A6A00'], { w: 3.4, r: 0, fx: 'tone', edge: '#111111' }),
  blueprint: S(['#0F3B82', '#0F3B82', '#5B86C9', '#FFFFFF', '#C9DCF7', '#8FB0E0', '#FFFFFF', '#9CD3FF', '#CFE9FF', '#FFD08A', '#FFE9A8'], { w: 1.2, r: 0, fx: 'blueprint', edge: '#BFD6F7' }, 'mono'),
  lofi: S(['#2B2230', '#362B3A', '#574558', '#FBEFE2', '#D3B9B4', '#9A8190', '#F2A98A', '#B79AD9', '#9CC5A1', '#E88873', '#F0C987'], { r: 20, fx: 'spot' }),
  botanical: S(['#F3F1E4', '#E9E9D6', '#C6CCAE', '#24331F', '#4E5E3D', '#8A9775', '#3F7A3A', '#8A5A2B', '#2F7F6E', '#B8532A', '#8F6C0C'], { w: 1.4, r: 22, fx: 'leaf' }),
});
/** how the gallery groups them */
export const THEME_SETS = { Classic: ['midnight', 'ember', 'neon', 'aurora', 'matrix', 'gold', 'github', 'light', 'paper', 'sakura'], 'Code editors': ['tokyo', 'dracula', 'nord', 'mocha', 'latte', 'gruvbox', 'onedark', 'rosepine'], Modern: ['slate', 'mono', 'bento', 'glass', 'mesh'], Bold: ['brutal', 'bauhaus', 'swiss', 'newsprint', 'contrast'], Retro: ['retro95', 'amber', 'handheld', 'synthwave', 'vapor', 'arcade'], Art: ['cyber', 'halftone', 'blueprint', 'lofi', 'botanical'] };
export const THEME_NAMES = Object.keys(THEMES);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const [x, y] = [hex(a), hex(b)]; return '#' + x.map((v, i) => Math.round(v * (1 - t) + y[i] * t).toString(16).padStart(2, '0')).join(''); };
export const lum = h => { const [r, g, b] = hex(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
export const ink = (h, dark = '#0B0D12', light = '#FFFFFF') => lum(h) > .36 ? dark : light;       // readable text on a colour
export const ramp = (stops, t) => { t = Math.min(1, Math.max(0, t)) * (stops.length - 1); const i = Math.min(stops.length - 2, Math.floor(t)); return mix(stops[i], stops[i + 1], t - i); };
export const isDark = t => lum(t.bg) < .2;
export const fire = t => isDark(t) ? { hot: t.hot, sun: t.sun } : { hot: mix(t.hot, '#FF5A1F', .6), sun: '#FFC53D' };       // light themes keep a bright flame
