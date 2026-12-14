export function rollingGraphic(kind) {
    const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 300 200'); svg.setAttribute('role','img');
    const names={rolling:'Rueda sobre un camino curvo: trayectoria de su centro Lc',flat:'Rueda sobre una superficie horizontal: trayectoria del centro Lc',curved:'Rueda por el exterior de una superficie circular de radio R', 'center-sector':'Trayectoria del centro: arco de radio R más r y ángulo θ'};
    svg.setAttribute('aria-label',names[kind]);
    const add=(tag,attrs,value)=>{const n=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(value!==undefined)n.textContent=value;svg.append(n);return n;};
    const line=(x1,y1,x2,y2,color='#193f6a',dash)=>add('line',{x1,y1,x2,y2,stroke:color,'stroke-width':2.5,...(dash?{'stroke-dasharray':dash}:{})});
    const path=(d,color,fill='none',dash)=>add('path',{d,stroke:color,fill,'stroke-width':2.5,...(dash?{'stroke-dasharray':dash}:{})});
    const label=(x,y,value,color='#193f6a',size=15)=>{const n=add('text',{x,y,fill:color,'font-family':'Nunito,sans-serif','font-weight':800,'font-size':size,'text-anchor':'middle'},value==='L_c'?'L':value);if(value==='L_c'){const sub=document.createElementNS(ns,'tspan');sub.setAttribute('baseline-shift','sub');sub.setAttribute('font-size','10');sub.textContent='c';n.append(sub);}return n;};
    const dot=(cx,cy,color='#193f6a',r=3)=>add('circle',{cx,cy,r,fill:color});
    const wheel=(x,y,r,cx,cy,name)=>{add('circle',{cx:x,cy:y,r,fill:'#9bd9ef',stroke:'#193f6a','stroke-width':2.5});line(x,y,cx,cy,'#1d75a8');dot(x,y);dot(cx,cy,'#e92d25',4);label(cx,cy+18,name,'#e92d25');label(x-10,y+16,'r','#1d75a8',12);label(x,y-r-10,'↻','#0b815b',24);};
    if(kind==='flat') {
        line(15,130,285,130);wheel(55,94,36,55,130,'A');wheel(245,94,36,245,130,'B');
        line(55,94,245,94,'#0b815b','7 5');label(150,82,'L_c','#0b815b');
        line(55,170,245,170,'#e92d25');line(55,165,55,175,'#e92d25');line(245,165,245,175,'#e92d25');label(150,189,'L_c','#e92d25');
    } else if(kind==='rolling') {
        path('M15 100 H80 C145 100 160 150 220 150 H285','#193f6a');
        path('M55 70 C135 45 165 125 245 120','#e92d25','none','7 5');
        wheel(55,70,30,55,100,'A');wheel(245,120,30,245,150,'B');label(150,64,'L_c','#e92d25');
    } else {
        const left=[73.4,115.7],right=[226.6,115.7];
        path('M73.4 115.7 A100 100 0 0 1 226.6 115.7 L150 180 Z','#193f6a',kind==='curved'?'#ffe38a':'white');
        path('M50.4 96.4 A130 130 0 0 1 249.6 96.4','#e92d25','none','7 5');
        label(150,39,'L_c','#e92d25');label(150,73,'suelo','#1d75a8',12);
        if(kind==='curved') {
            wheel(50.4,96.4,30,...left,'A');wheel(249.6,96.4,30,...right,'B');
            line(150,180,...left,'#0b815b');line(150,180,...right,'#0b815b');label(105,154,'R','#0b815b');label(195,154,'R','#0b815b');
        } else {
            line(150,180,50.4,96.4,'#0b815b');line(150,180,249.6,96.4,'#193f6a');
            label(89,153,'R + r','#0b815b');dot(150,180);
        }
        path('M134.7 167.1 A20 20 0 0 1 165.3 167.1','#0b815b');label(150,157,'θ','#0b815b');
    }
    return svg;
}
