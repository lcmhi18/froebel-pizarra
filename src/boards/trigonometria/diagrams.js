const NS = 'http://www.w3.org/2000/svg';
export const CARD_COLORS = ['#2563eb', '#f97316', '#7c3aed', '#db2777', '#16a34a', '#08918c'];
export function diagram(formula) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 300 175');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Esquema de ' + formula.title);
    const add = (tag, attrs, text) => {
        const node = document.createElementNS(NS, tag);
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
        if (text !== undefined) node.textContent = text;
        svg.append(node); return node;
    };
    const line = (x1, y1, x2, y2, color = '#203b91', width = 3) => add('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': width });
    const text = (x, y, value, color = '#152955', size = 17) => add('text', { x, y, fill: color, 'font-size': size, 'font-family': 'Nunito, sans-serif', 'font-weight': 800, 'text-anchor': 'middle' }, value);
    const path = (d, stroke, fill = 'none', width = 3) => add('path', { d, stroke, fill, 'stroke-width': width, 'stroke-linejoin': 'round' });
    const circle = (x, y, r, stroke, fill = 'none') => add('circle', { cx: x, cy: y, r, stroke, fill, 'stroke-width': 3 });
    const dot = (x, y, color) => add('circle', { cx: x, cy: y, r: 4, fill: color });
    const title = formula.title.toLowerCase(), cat = formula.category;
    if ([2, 9].includes(cat)) {
        const right = cat === 2 || title.includes('pitágoras');
        const apex = right ? [58, 25] : [140, 25];
        path(`M 58 140 L ${apex[0]} ${apex[1]} L 252 140 Z`, '#233b91', '#eff7ff');
        if (right) {
            path('M 58 125 H 73 V 140', '#152955', 'none', 2);
            const pit = title.includes('pitágoras');
            text(42, 87, pit ? 'a' : 'O', '#e32b78'); text(153, 161, pit ? 'b' : 'A', '#138b56'); text(165, 74, pit ? 'c' : 'H', '#f57516');
            path('M 220 140 A 32 32 0 0 0 224 123', '#7c3aed'); text(207, 130, 'θ', '#7c3aed');
        } else {
            text(82, 78, 'c', '#f57516'); text(220, 78, 'a', '#e32b78'); text(154, 161, 'b', '#138b56');
            text(84, 133, 'A'); text(140, 51, 'B'); text(227, 133, 'C');
            if (title.includes('área') || title.includes('herón')) {
                const altitude = line(140, 25, 140, 140, '#f57516', 2); altitude.setAttribute('stroke-dasharray', '5 4');
                text(155, 101, 'h', '#f57516');
            }
        }
        text(150, 17, right ? 'Triángulo rectángulo' : 'Triángulo ABC', '#52648b', 12);
    } else if ([10, 11].includes(cat)) {
        line(25, 88, 278, 88, '#637392', 1.5); line(65, 20, 65, 151, '#637392', 1.5);
        text(284, 94, 'x', '#52648b', 12); text(57, 18, 'y', '#52648b', 12);
        const cosine = title.includes('cos'), tangent = title.includes('tan') || title.includes('cot');
        const points = [];
        for (let i = 0; i <= 200; i++) {
            const x = 30 + i * 1.2, angle = (x - 65) / 33;
            const y = 88 - 45 * (tangent ? (title.includes('cot') ? 1 / Math.tan(angle) : Math.tan(angle)) : cosine ? Math.cos(angle) : Math.sin(angle));
            if (y < 24 || y > 150) { points.push(null); continue; }
            points.push([x, y]);
        }
        let d = '', previous = false;
        for (const p of points) { if (!p) { previous = false; continue; } d += `${previous ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)} `; previous = true; }
        path(d, '#7c3aed');
        text(150, 170, tangent ? 'Período π' : 'Período 2π', '#7c3aed', 13);
        if (cat === 10) {
            line(25, 62, 278, 62, '#e32b78', 2); text(267, 53, 'u', '#e32b78');
            dot(85, 62, '#e32b78'); text(165, 17, 'Intersección con y = u', '#52648b', 12);
        } else if (title.includes('amplitud') || title.includes('máximo')) {
            line(120, 88, 120, 43, '#e32b78', 3); text(132, 65, '|A|', '#e32b78', 13);
        }
    } else {
        const cx = 146, cy = 86, r = 62;
        circle(cx, cy, r, '#263d98', '#fff6ce');
        line(58, cy, 235, cy, '#7c3aed', 1.5); line(cx, 9, cx, 162, '#7c3aed', 1.5);
        const notable = cat === 3 ? Number(title.match(/\d+/)?.[0] || 30) : 40;
        const a = notable * Math.PI / 180, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
        line(cx, cy, px, py, '#f57516');
        line(cx, cy, px, cy, '#16a34a', 4); line(px, cy, px, py, '#e32b78', 4);
        dot(cx, cy, '#e32b78'); dot(px, py, '#203b91');
        path(`M ${cx + 23} ${cy} A 23 23 0 0 0 ${cx + 23 * Math.cos(a)} ${cy - 23 * Math.sin(a)}`, '#203b91', 'none', 2);
        text(cx + 35, cy - 8, cat === 3 ? notable + '°' : 'θ', '#203b91', 13);
        text(cx - 10, cy + 17, 'O', '#e32b78', 12);
        if (cat === 4 || cat === 2) { text(191, 110, 'cos θ', '#138b56', 13); text(244, 64, 'sen θ', '#db2777', 13); }
        else if ([6, 7, 8].includes(cat)) {
            const angle = cat === 7 ? (title.includes('mitad') ? a / 2 : title.includes('triple') ? 3 * a : 2 * a) : a + .65;
            const bx = cx + r * Math.cos(angle), by = cy - r * Math.sin(angle);
            line(cx, cy, bx, by, '#7c3aed'); text(160, 17, cat === 7 ? (title.includes('mitad') ? 'θ / 2' : title.includes('triple') ? '3θ' : '2θ') : 'a + b', '#7c3aed', 13);
        } else if (cat === 5) { text(191, 49, 'I', '#138b56', 12); text(102, 49, 'II', '#db2777', 12); text(102, 131, 'III', '#f57516', 12); text(191, 131, 'IV', '#7c3aed', 12); }
        text(150, 172, cat === 3 ? 'Ángulo notable' : cat === 1 ? 'Círculo unitario · r = 1' : cat === 4 ? 'sen² θ + cos² θ = 1' : 'Relación entre ángulos', '#52648b', 12);
    }
    return svg;
}
