// Gráfico solo para las tarjetas del sector circular autorizadas por el usuario.
import { rollingGraphic } from './rolling.js';
export function sectorGraphic(kind) {
    if (['rolling','flat','curved','center-sector'].includes(kind)) return rollingGraphic(kind);
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 300 190');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', kind === 'sector' ? 'Sector de área S, radio R, arco ℓ y ángulo central θ' : 'Circunferencia con centro O, radio R, arco ℓ y ángulo central θ');
    if (kind === 'case-sector') svg.setAttribute('aria-label','Sector circular de radio r, ángulo θ en radianes y arco ℓ');
    const add = (tag, attrs, text) => { const n = document.createElementNS(ns, tag); for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,String(v)); if(text!==undefined)n.textContent=text;svg.append(n);return n; };
    const label = (x,y,text,color='#153f65',size=17) => add('text',{x,y,fill:color,'font-size':size,'font-family':'Nunito, sans-serif','font-weight':800,'text-anchor':'middle'},text);
    if(kind==='full') {
        svg.setAttribute('aria-label','Vuelta completa: arco igual a toda la circunferencia, radio R y ángulo 2π radianes');
        add('circle',{cx:130,cy:94,r:71,fill:'#def1fb',stroke:'#ff9b00','stroke-width':6});
        add('line',{x1:130,y1:94,x2:201,y2:94,stroke:'#e82651','stroke-width':3});
        add('circle',{cx:130,cy:94,r:3.5,fill:'#e82651'});
        label(117,110,'O');label(168,85,'R','#e82651');label(130,60,'2π rad','#169d92');
        label(231,98,'ℓ','#ec8500',23);label(130,181,'Una vuelta completa','#47648b',13);
        return svg;
    }
    add('circle',{cx:130,cy:94,r:71,fill:kind==='circle'?'#def1fb':'white',stroke:'#193f6a','stroke-width':2.5});
    if(kind==='sector' || kind==='case-sector') add('path',{d:'M130 94 L184.4 48.4 A71 71 0 0 1 184.4 139.6 Z',fill:'#ffe361',stroke:'none'});
    add('path',{d:'M184.4 48.4 L130 94 L184.4 139.6',fill:'none',stroke:'#e82651','stroke-width':3});
    add('path',{d:'M184.4 48.4 A71 71 0 0 1 184.4 139.6',fill:'none',stroke:'#ff9b00','stroke-width':7,'stroke-linecap':'round'});
    add('path',{d:'M148.4 78.6 A24 24 0 0 1 148.4 109.4',fill:'none',stroke:'#169d92','stroke-width':2.5});
    for (const [cx,cy] of [[130,94],[184.4,48.4],[184.4,139.6]]) add('circle',{cx,cy,r:3.5,fill:'#e82651'});
    label(119,107,'O');label(148,58,kind==='case-sector'?'r':'R','#e82651');label(148,136,kind==='case-sector'?'r':'R','#e82651');
    label(161,99,'θ','#169d92',16);label(217,99,'ℓ','#ec8500',23);
    label(191,39,'A');label(191,158,'B');
    if(kind==='sector') label(182,101,'S','#087954',20);
    label(130,181,kind==='sector'?'S: área del sector':kind==='case-sector'?'r: radio · θ: radianes':'O: centro · R: radio', '#47648b',13);
    return svg;
}
