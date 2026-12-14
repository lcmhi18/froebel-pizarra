const n = (tag, children = [], text) => ({ tag, children, ...(text === undefined ? {} : { text }) });
const symbols = { pi: 'π', theta: 'θ', alpha: 'α', pm: '±', mp: '∓', circ: '°', le: '≤', ge: '≥', ne: '≠', infty: '∞', cdot: '·' };
const functions = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan']);
export function normalizeFormula(tex) { return tex.replace(/(2?\\pi)\/(\\lvert\s*B\\rvert)/g, '\\frac{$1}{$2}').replace(/\((a\+b\+c)\)\/2/g, '\\frac{$1}{2}').replace(/(\\(?:sin|cos|tan|cot|sec|csc)\s*\\theta)\/(\\(?:sin|cos|tan|cot|sec|csc)\s*\\theta)/g, '\\frac{$1}{$2}').replace(/1\/(\\(?:sin|cos|tan|cot|sec|csc)\s*\\theta)/g, '\\frac{1}{$1}').replace(/(\\sqrt(?:\{\d+\}|\d+)|\\pi|[A-Za-z0-9]+)\/(\d+|[OAH])/g, '\\frac{$1}{$2}'); }
/** Small closed TeX reader for this fixed catalogue; its output is MathML, never HTML. */
export function formulaAST(raw) {
    const text = normalizeFormula(raw);
    let at = 0;
    const group = () => { if (text[at] === '{') {
        at++;
        const row = sequence('}');
        if (text[at++] !== '}')
            throw Error('Grupo sin cerrar');
        return n('mrow', row);
    } return atom(false); };
    const atom = (scripts = true) => {
        while (text[at] === ' ')
            at++;
        let node;
        const c = text[at++];
        if (c === undefined)
            return n('mrow');
        if (c === '{') {
            at--;
            node = group();
        }
        else if (c === '\\') {
            if (text[at] === ' ') {
                at++;
                node = n('mspace', [], undefined);
                node.width = '.2em';
            }
            else {
                const cmd = /^[A-Za-z]+/.exec(text.slice(at))?.[0];
                if (!cmd)
                    throw Error('Comando no admitido');
                at += cmd.length;
                if (['frac', 'dfrac', 'tfrac'].includes(cmd))
                    node = n('mfrac', [group(), group()]);
                else if (cmd === 'sqrt')
                    node = n('msqrt', [group()]);
                else if (['mathrm', 'text'].includes(cmd)) {
                    const children = group();
                    node = n('mtext', [], plain(children));
                }
                else if (symbols[cmd])
                    node = n(['pi', 'theta', 'alpha'].includes(cmd) ? 'mi' : 'mo', [], symbols[cmd]);
                else if (functions.has(cmd))
                    node = n('mi', [], cmd === 'sin' ? 'sen' : cmd);
                else if (['lvert', 'rvert'].includes(cmd))
                    node = n('mo', [], '|');
                else
                    throw Error('Comando no admitido: ' + cmd);
            }
        }
        else
            node = n(/\d/.test(c) ? 'mn' : /[a-zA-Z]/.test(c) ? 'mi' : 'mo', [], c === '-' ? '−' : c);
        if (scripts) {
            while (text[at] === '^' || text[at] === '_') {
                const marker = text[at++];
                node = n(marker === '^' ? 'msup' : 'msub', [node, group()]);
            }
        }
        return node;
    };
    const sequence = end => { const out = []; while (at < text.length && text[at] !== end) {
        if (text[at] === ' ') {
            at++;
            continue;
        }
        out.push(atom());
    } return out; };
    const result = n('math', [n('mrow', sequence())]);
    if (at !== text.length)
        throw Error('Fórmula incompleta');
    return result;
}
function plain(node) { return node.text ?? node.children.map(plain).join(''); }
export function formulaNode(tex) { const ns = 'http://www.w3.org/1998/Math/MathML', build = ast => { const el = document.createElementNS(ns, ast.tag); if (ast.text !== undefined)
    el.textContent = ast.text;
else
    ast.children.forEach(child => el.append(build(child))); if (ast.width)
    el.setAttribute('width', ast.width); return el; }, root = build(formulaAST(tex)); root.setAttribute('display', 'inline'); root.setAttribute('aria-label', tex.replace(/\\/g, '')); return root; }
