import { FORMULAS } from './catalog.js';
export const LIMIT = 32;
/** Resize one edge while keeping the opposite edge fixed and the card inside the board. */
export function resizePlaced(item, dx, dy, edge) {
    const next = { ...item }, clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    if (edge.includes('e')) next.w = clamp(item.w + dx, .18, Math.min(.95, 1 - item.x));
    if (edge.includes('s')) next.h = clamp(item.h + dy, .12, Math.min(.9, 1 - item.y));
    if (edge.includes('w')) { const right = item.x + item.w; next.w = clamp(item.w - dx, .18, Math.min(.95, right)); next.x = right - next.w; }
    if (edge.includes('n')) { const bottom = item.y + item.h; next.h = clamp(item.h - dy, .12, Math.min(.9, bottom)); next.y = bottom - next.h; }
    return next;
}
export function validPlaced(list) { return Array.isArray(list) && list.length <= LIMIT && list.every(f => f && typeof f === 'object' && !Array.isArray(f) && Object.keys(f).every(k => ['id', 'formula', 'x', 'y', 'w', 'h', 'size'].includes(k)) && typeof f.id === 'string' && /^[a-zA-Z0-9-]{1,80}$/.test(f.id) && FORMULAS.some(row => row.id === f.formula) && ['x', 'y', 'w', 'h', 'size'].every(k => Number.isFinite(f[k])) && f.x >= 0 && f.y >= 0 && f.w >= .18 && f.w <= .95 && f.h >= .12 && f.h <= .9 && f.x + f.w <= 1.001 && f.y + f.h <= 1.001 && Number.isInteger(f.size) && f.size >= 14 && f.size <= 44) && new Set(list.map(x => x.id)).size === list.length; }
export function nextPlacement(list, h, w = .44) { for (let y = .04; y + h <= .98; y += .04)
    for (let x = .04; x + w <= .981; x += w + .04) {
        if (!list.some(p => x < p.x + p.w + .02 && x + w + .02 > p.x && y < p.y + p.h + .02 && y + h + .02 > p.y))
            return { x, y, w };
    } return { x: .04 + (list.length % 3) * .1, y: Math.min(.04 + (list.length % 4) * .12, 1 - h), w }; }
