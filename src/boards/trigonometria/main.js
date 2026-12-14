import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-800.css';
import '@fontsource/fredoka/latin-600.css';
import '../fracciones/style.css';
import './style.css';
import { FORMULAS, CATEGORIES } from './catalog.js';
import { formulaNode } from './math.js';
import { sectorGraphic } from './sector.js';
const CARD_COLORS = ['#2563eb', '#f97316', '#7c3aed', '#db2777', '#16a34a', '#08918c'];
import { LIMIT, validPlaced, nextPlacement, resizePlaced } from './model.js';
import { attachDrawing } from '../fracciones/annotations.js';
import { CombinedAdapter } from '../operaciones-combinadas/adapter';
import { attachLive } from '../../live/attach';
import pencil from '@phosphor-icons/core/assets/regular/pencil.svg';
import text from '@phosphor-icons/core/assets/regular/text-t.svg';
import ruler from '@phosphor-icons/core/assets/regular/ruler.svg';
import image from '@phosphor-icons/core/assets/regular/image.svg';
import hand from '@phosphor-icons/core/assets/regular/hand.svg';
import eraser from '@phosphor-icons/core/assets/regular/eraser.svg';
import undo from '@phosphor-icons/core/assets/regular/arrow-counter-clockwise.svg';
import trash from '@phosphor-icons/core/assets/regular/trash.svg';
import eyeClosed from '@phosphor-icons/core/assets/regular/eye-closed.svg';
import eye from '@phosphor-icons/core/assets/regular/eye.svg';
const $ = id => document.getElementById(id), el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined)
    n.textContent = text; if (cls)
    n.className = cls; return n; }, button = (text, action, cls) => { const n = el('button', text, cls); n.type = 'button'; n.onclick = action; return n; };
const icons = { pencil, text, ruler, image, hand, eraser, undo, trash, 'eye-closed': eyeClosed, eye };
document.querySelectorAll('[data-icon]').forEach(n => { const img = el('img'); img.src = icons[n.dataset.icon]; img.alt = ''; n.append(img); });
const query = new URLSearchParams(location.search), adapter = new CombinedAdapter(query.has('room') && query.get('role') !== 'teacher' ? 'student' : 'teacher'), selected = new Set();
let dimensionsOpen = null;
let drawing, placedKey = '', drawingKey = '', history = [], panelOpen = true, large = false, previousPanel = true, libraryRole, exam = false;
const editable = () => adapter.canEdit, placed = () => (adapter.getState().fields.formulas || []).filter(f => FORMULAS.some(row => row.id === f.formula)), catalog = new Map(FORMULAS.map(f => [f.id, f]));
const clean = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), clamp = (n, a, b) => Math.max(a, Math.min(b, n));
function parts(target, list) { list.forEach(p => target.append(p.tex ? formulaNode(p.tex) : document.createTextNode(p.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')))); }
function contents(formula) { const body = el('div', undefined, 'formula-body' + (formula.groups.length >= 3 ? ' formula-grid' : '')); if (formula.graphic) { const illustration = el('div', undefined, 'sector-illustration'); illustration.append(sectorGraphic(formula.graphic)); body.append(illustration); } for (const group of formula.groups) {
    const line = el('div', undefined, 'formula-line');
    if (group.label)
        line.append(el('small', group.label));
    const value = el('div', undefined, 'formula-value');
    parts(value, group.parts);
    line.append(value);
    body.append(line);
} if (formula.condition)
    body.append(el('p', formula.condition, 'formula-condition')); return body; }
function error(message) { $('formula-error').hidden = !message; $('formula-error').textContent = message || ''; }
function theme(card, formula) { card.style.setProperty('--formula-accent', CARD_COLORS[FORMULAS.findIndex(f => f.id === formula.id) % CARD_COLORS.length]); }
function preview(formula) {
    const dialog = $('formula-preview');
    $('preview-title').textContent = formula.title;
    const card = el('article', undefined, 'preview-card');
    theme(card, formula);
    card.append(contents(formula));
    $('preview-content').replaceChildren(card);
    $('preview-place').disabled = !editable();
    $('preview-place').onclick = () => { place([formula.id]); dialog.close(); };
    dialog.showModal();
}
function commit(next, remember = true) { if (!editable())
    return; if (!validPlaced(next)) {
    error('No se pudo colocar esa fórmula. Usa hasta ' + LIMIT + ' tarjetas dentro del lienzo.');
    return;
} if (remember) {
    history.push(structuredClone(placed()));
    if (history.length > 40)
        history.shift();
} placedKey = JSON.stringify(next); adapter.commit(s => s.fields.formulas = next); error(''); }
function place(ids, position) { if (!editable())
    return; const valid = ids.filter(id => catalog.has(id)); if (placed().length + valid.length > LIMIT) {
    error('Puedes colocar hasta ' + LIMIT + ' fórmulas. Quita alguna antes de añadir más.');
    return;
} drawing.activate('move'); const next = structuredClone(placed()); valid.forEach((id, i) => { const f = catalog.get(id), long = f.groups.some(g => g.parts.some(p => (p.tex || '').length > 42)) || !!f.condition || matchMedia('(max-width:600px)').matches, h = Math.min(.85, .25 + f.groups.length * .06 + (f.condition ? .08 : 0) + (f.graphic ? .28 : 0)), slot = nextPlacement(next, h, matchMedia('(max-width:600px)').matches ? .86 : f.graphic ? .28 : long ? .86 : .44), w = slot.w, x = position ? clamp(position.x, 0, 1 - w) : slot.x, y = position ? clamp(position.y, 0, 1 - h) : slot.y; next.push({ id: crypto.randomUUID(), formula: id, x, y, w, h, size: 24 }); }); commit(next);
    setPanel(false); }
function refreshSelection() { const count = selected.size; $('place-selected').textContent = `Colocar seleccionadas (${count})`; $('place-selected').disabled = !editable() || !count; $('clear-selected').disabled = !count; }
function library() {
    const search = clean($('formula-search').value), category = $('formula-category').value, filtered = FORMULAS.filter(f => (category === 'all' || f.category === Number(category)) && clean(f.title + ' ' + CATEGORIES.find(c => c.id === f.category).title + ' ' + f.groups.map(g => g.parts.map(p => p.tex || p.text).join(' ')).join(' ')).includes(search));
    $('formula-library').replaceChildren();
    $('formula-count').textContent = `${filtered.length} de ${FORMULAS.length} fórmulas`;
    $('notes-content').replaceChildren();
    const notes = CATEGORIES.filter(c => category === 'all' || c.id === Number(category));
    notes.forEach(c => { const group = el('div'); group.append(el('strong', c.title)); c.notes.forEach(note => { const p = el('p'); parts(p, note); group.append(p); }); $('notes-content').append(group); });
    if (!filtered.length)
        $('formula-library').append(el('p', FORMULAS.length ? 'No encontramos esa fórmula. Prueba con otro nombre o tema.' : 'Aún no hay fórmulas. Aquí se agregarán las que envíes, una por una y sin gráficos.', 'no-results'));
    for (const f of filtered) {
        const card = el('article', undefined, 'library-card');
        card.draggable = editable();
        card.ondragstart = e => { if (!editable()) {
            e.preventDefault();
            return;
        } e.dataTransfer.setData('application/x-froebel-trig', f.id); e.dataTransfer.effectAllowed = 'copy'; };
        const heading = el('div', undefined, 'library-heading'), label = el('label'), check = el('input');
        check.type = 'checkbox';
        check.checked = selected.has(f.id);
        check.disabled = !editable();
        check.setAttribute('aria-label', 'Seleccionar ' + f.title);
        check.onchange = () => { check.checked ? selected.add(f.id) : selected.delete(f.id); refreshSelection(); };
        label.append(check, el('span', f.title));
        heading.append(label);
        theme(card, f);
        const actions = el('div', undefined, 'formula-card-actions');
        const zoom = button('⌕', () => preview(f), 'formula-zoom');
        zoom.setAttribute('aria-label', 'Ampliar vista de ' + f.title);
        zoom.draggable = false;
        zoom.onpointerdown = e => e.stopPropagation();
        actions.append(zoom);
        card.append(heading, actions, contents(f));
        const add = button('Colocar en la pizarra', () => place([f.id]), 'place-one');
        add.disabled = !editable();
        card.append(add);
        $('formula-library').append(card);
        requestAnimationFrame(() => fit(card, 24));
    }
    refreshSelection();
}
function setPanel(open) { panelOpen = open; $('formula-panel').hidden = !open; $('trig-layout').classList.toggle('panel-closed', !open); $('formula-toggle').textContent = open ? 'Ocultar fórmulas' : 'Mostrar fórmulas'; $('formula-toggle').setAttribute('aria-expanded', String(open)); }
function gesture(event, item, node, kind) { if (!editable() || (kind === 'move' && drawing.tool() !== 'move'))
    return; event.preventDefault(); event.stopPropagation(); const handle = event.currentTarget; handle.setPointerCapture(event.pointerId); const rect = $('board').getBoundingClientRect(), start = { x: event.clientX, y: event.clientY }, original = { ...item }; let next = { ...item }; const move = e => { const dx = (e.clientX - start.x) / rect.width, dy = (e.clientY - start.y) / rect.height; if (kind === 'move') {
    next.x = clamp(original.x + dx, 0, 1 - next.w);
    next.y = clamp(original.y + dy, 0, 1 - next.h);
}
else {
    next = resizePlaced(original, dx, dy, kind);
} position(node, next); fit(node, next.size); }; const finish = () => { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', end); handle.removeEventListener('pointercancel', cancel); }; const end = () => { finish(); if (JSON.stringify(next) !== JSON.stringify(original)) commit(placed().map(f => f.id === item.id ? next : f)); }; const cancel = () => { finish(); position(node, original); fit(node, original.size); }; handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', cancel); }
function position(node, item) { Object.assign(node.style, { left: item.x * 100 + '%', top: item.y * 100 + '%', width: item.w * 100 + '%', height: item.h * 100 + '%' }); }
function fit(node, size) { const width = node.querySelector('.formula-body').clientWidth - 20; for (const m of node.querySelectorAll('math')) {
    m.style.fontSize = size + 'px';
    const measured = m.getBoundingClientRect().width;
    if (measured > width && width > 0)
        m.style.fontSize = Math.max(12, size * width / measured) + 'px';
} }
function renderPlaced() { const list = placed(), key = JSON.stringify(list) + '|' + editable(); if (key === renderPlaced.key)
    return; renderPlaced.key = key; $('placed-formulas').replaceChildren(); $('empty-hint').hidden = list.length > 0; $('placed-count').textContent = `${list.length} fórmula${list.length === 1 ? '' : 's'} en tu pizarra`; for (const item of list) {
    const f = catalog.get(item.formula);
    if (!f)
        continue;
    const card = el('article', undefined, 'placed-card');
    theme(card, f);
    card.dataset.formula = item.formula;
    card.dataset.cardId = item.id;
    position(card, item);
    const header = el('div', undefined, 'placed-heading'), move = button(f.title, () => { }, 'move-formula');
    move.setAttribute('aria-label', 'Mover ' + f.title);
    move.onpointerdown = e => gesture(e, item, card, 'move');
    const remove = button('×', () => commit(placed().filter(p => p.id !== item.id)));
    remove.setAttribute('aria-label', 'Quitar ' + f.title);
    header.append(move, remove);
    const body = contents(f), footer = el('div', undefined, 'placed-tools');
    const dimensions = el('div', undefined, 'formula-dimensions'), dimensionInputs = {};
    dimensions.hidden = dimensionsOpen !== item.id;
    for (const [axis, caption, edge] of [['w', 'Ancho', 'e'], ['h', 'Alto', 's']]) {
        const label = el('label', caption + ' '), input = el('input');
        input.type = 'number'; input.min = axis === 'w' ? 18 : 12;
        input.max = Math.floor(Math.min(axis === 'w' ? .95 : .9, 1 - item[axis === 'w' ? 'x' : 'y']) * 100);
        input.step = '1'; input.value = String(Math.round(item[axis] * 100));
        input.dataset.initialValue = input.value;
        input.setAttribute('aria-label', caption + ' en porcentaje de ' + f.title);
        dimensionInputs[axis] = input;
        label.append(input, document.createTextNode('%')); dimensions.append(label);
    }
    const applyDimensions = () => {
        const w = dimensionInputs.w.valueAsNumber, h = dimensionInputs.h.valueAsNumber;
        if (!Number.isFinite(w) || !Number.isFinite(h)) return;
        const dx = dimensionInputs.w.value === dimensionInputs.w.dataset.initialValue ? 0 : w / 100 - item.w;
        const dy = dimensionInputs.h.value === dimensionInputs.h.dataset.initialValue ? 0 : h / 100 - item.h;
        if (!dx && !dy) return;
        const changed = resizePlaced(item, dx, dy, 'se');
        commit(placed().map(p => p.id === item.id ? changed : p));
    };
    const applySize = button('Aplicar', applyDimensions);
    applySize.setAttribute('aria-label', 'Aplicar tamaño de ' + f.title);
    dimensions.append(applySize);
    dimensions.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); applyDimensions(); } };
    const smaller = button('A−', () => commit(placed().map(p => p.id === item.id ? { ...p, size: Math.max(14, p.size - 2) } : p))), bigger = button('A+', () => commit(placed().map(p => p.id === item.id ? { ...p, size: Math.min(44, p.size + 2) } : p))), resize = button('Tamaño', () => { dimensions.hidden = !dimensions.hidden; dimensionsOpen = dimensions.hidden ? null : item.id; resize.setAttribute('aria-expanded', String(!dimensions.hidden)); }, 'size-formula');
    smaller.setAttribute('aria-label', 'Reducir ' + f.title);
    bigger.setAttribute('aria-label', 'Ampliar ' + f.title);
    resize.setAttribute('aria-label', 'Redimensionar ' + f.title);
    resize.setAttribute('aria-expanded', String(!dimensions.hidden));
    footer.append(el('span', 'Arrastra los bordes'), smaller, bigger, resize, dimensions);
    card.append(header, body, footer);
    const edges = { n: 'alto desde arriba', s: 'alto desde abajo', e: 'ancho desde la derecha', w: 'ancho desde la izquierda', ne: 'tamaño desde arriba a la derecha', nw: 'tamaño desde arriba a la izquierda', se: 'tamaño desde abajo a la derecha', sw: 'tamaño desde abajo a la izquierda' };
    for (const [edge, caption] of Object.entries(edges)) {
        const handle = button('', () => {}, 'formula-handle handle-' + edge);
        handle.setAttribute('aria-label', 'Cambiar ' + caption + ' de ' + f.title);
        handle.title = caption;
        handle.onpointerdown = e => gesture(e, item, card, edge);
        handle.onkeydown = e => { const steps = { ArrowLeft: [-.01, 0], ArrowRight: [.01, 0], ArrowUp: [0, -.01], ArrowDown: [0, .01] }; const step = steps[e.key]; if (!step || !editable()) return; e.preventDefault(); const changed = resizePlaced(item, step[0], step[1], edge); commit(placed().map(p => p.id === item.id ? changed : p)); };
        card.append(handle);
    }
    card.querySelectorAll('button,input').forEach(b => b.disabled = !editable());
    $('placed-formulas').append(card);
    requestAnimationFrame(() => fit(card, item.size));
} drawing?.refresh(); }
function render() { const listKey = JSON.stringify(placed()); if (placedKey !== listKey) {
    placedKey = listKey;
    history = [];
} renderPlaced(); $('undo-formula').disabled = !editable() || !history.length; $('clear-formulas').disabled = !editable() || !placed().length; if (libraryRole !== editable()) {
    libraryRole = editable();
    library();
} refreshSelection(); const items = adapter.getState().fields.drawing || [], dk = JSON.stringify(items); $('empty-hint').hidden = placed().length > 0 || items.length > 0; if (drawing && dk !== drawingKey) {
    drawingKey = dk;
    drawing.set(items);
} drawing?.refresh(); }
CATEGORIES.forEach(c => { const option = el('option', c.title); option.value = c.id; $('formula-category').append(option); });
$('formula-search').oninput = library;
$('formula-category').onchange = library;
$('place-selected').onclick = () => { place([...selected]); };
$('clear-selected').onclick = () => { selected.clear(); library(); };
$('formula-toggle').onclick = () => setPanel(!panelOpen);
$('panel-close').onclick = () => setPanel(false);
$('tools-toggle').onclick = () => { const hidden = $('toolbar').hidden = !$('toolbar').hidden; $('tools-toggle').textContent = hidden ? 'Mostrar herramientas' : 'Ocultar herramientas'; };
$('large-toggle').onclick = () => { large = !large; if (large) {
    previousPanel = panelOpen;
    setPanel(false);
}
else
    setPanel(previousPanel); document.body.classList.toggle('large-board', large); $('large-toggle').textContent = large ? 'Tamaño normal' : 'Pizarra grande'; };
$('undo-formula').onclick = () => { if (!editable() || !history.length)
    return; commit(history.pop(), false); };
$('clear-formulas').onclick = () => commit([]);
$('hide-answers').onclick = () => { exam = true; $('placed-formulas').classList.add('hidden-formulas'); };
$('show-answers').onclick = () => { exam = false; $('placed-formulas').classList.remove('hidden-formulas'); };
$('board').addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('application/x-froebel-trig'))
    e.preventDefault(); });
$('board').addEventListener('drop', e => { const id = e.dataTransfer.getData('application/x-froebel-trig'); if (!catalog.has(id) || !editable())
    return; e.preventDefault(); const r = $('board').getBoundingClientRect(); place([id], { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); });
const by = id => $(id);
drawing = attachDrawing({ canvas: $('annotation-canvas'), toolbar: $('toolbar'), canEdit: editable, onChange: items => { drawingKey = JSON.stringify(items); adapter.commit(state => state.fields.drawing = items); }, textUI: { button: by('text-button'), panel: by('text-options'), editor: by('text-editor'), up: by('text-up'), down: by('text-down'), size: by('text-size'), color: by('text-color'), close: by('text-close'), error: by('text-error'), signs: [...document.querySelectorAll('[data-text-sign]')] }, fractionUI: { panel: $('fraction-options'), n: $('fraction-n'), d: $('fraction-d'), error: $('drawing-error') } });
new ResizeObserver(() => document.querySelectorAll('.placed-card').forEach(card => { const f = placed().find(p => p.id === card.dataset.cardId); if (f)
    fit(card, f.size); })).observe($('board'));
adapter.subscribe(render);
const live = attachLive(adapter, { boardId: 'trigonometria', workspace: $('workspace'), slot: $('live-slot') });
live.subscribe(view => { $('room-status').hidden = view.status === 'active' && !view.error; $('room-status').textContent = view.error || (view.status === 'waiting' ? 'Esperando la aceptación del profesor…' : view.status === 'paused' ? 'La clase está en pausa.' : 'Conectando a la sala…'); });
if (live.mode === 'solo')
    $('live-slot').append(button('Clase', () => location.assign('/profesor/?board=trigonometria')));
window.addEventListener('pageshow', library);
render();
