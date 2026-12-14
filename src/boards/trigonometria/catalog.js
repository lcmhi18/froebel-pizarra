// Solo las fórmulas de las imágenes enviadas por el usuario.
const tex = value => ({tex:value});
const group = (value,label='') => ({label,parts:[tex(value)]});
const formula = (id,category,title,groups,condition='',graphic) => ({id,category,title,groups,condition,...(graphic?{graphic}: {})});
export const CATEGORIES = [
 {id:1,title:'Circunferencia',notes:[[{text:'La ecuación x² + y² = 1 corresponde al centro (0, 0) y radio 1.'}]]},
 {id:2,title:'Sistema de medición angular',notes:[[{text:'S: medida sexagesimal; C: medida centesimal; R: medida en radianes. En la parametrización, k es el mismo valor en las tres medidas.'}]]},
 {id:3,title:'Área del sector circular',notes:[[{text:'θ debe estar en radianes. R y ℓ se expresan en la misma unidad; S se expresa en unidades cuadradas. Para el sector considerado: 0 < θ ≤ 2π.'}]]},
 {id:4,title:'Casos particulares del sector circular',notes:[[{text:'En los casos de rodadura se supone que la rueda no desliza. Lc es la longitud recorrida por el centro; r es el radio de la rueda y debe ser positivo. Lc y r deben estar en la misma unidad. En el suelo circular exterior, R es el radio del suelo y la trayectoria del centro tiene radio R + r. θ se expresa en radianes.'}]]}
];
export const FORMULAS = [
 formula('circ-distancia',1,'Diferencia entre dos puntos',[
  group('r=\\sqrt{(x-h)^2+(y-k)^2}','Distancia entre (x, y) y (h, k)'),
  group('(x-h)^2+(y-k)^2=r^2','Ecuación de la circunferencia')
 ],'Centro (h, k), punto (x, y) y radio r > 0.'),
 formula('circ-origen',1,'Circunferencia con centro en el origen',[
  group('x^2+y^2=1')
 ],'Centro (0, 0) y radio 1: circunferencia unitaria.'),
 formula('angular-grado-minutos',2,'Grados a minutos',[group("1^\\circ=60′")]),
 formula('angular-minuto-segundos',2,'Minutos a segundos',[group('1′=60″')]),
 formula('angular-grado-segundos',2,'Grados a segundos',[group('1^\\circ=3600″')]),
 formula('angular-vuelta',2,'Una vuelta completa',[group('360^\\circ=400^g=2\\pi\\ \\mathrm{rad}')],'Una vuelta completa.'),
 formula('angular-media-vuelta',2,'Media vuelta',[group('180^\\circ=200^g=\\pi\\ \\mathrm{rad}')]),
 formula('angular-parametro',2,'Medidas de un mismo ángulo',[
  group('S=9k','Sexagesimal'),group('C=10k','Centesimal'),group('R=\\frac{\\pi k}{20}','Radianes')
 ],'S, C y R representan el mismo ángulo; k es un parámetro común.'),
 formula('sector-elementos',3,'Elementos de la circunferencia',[
  {label:'Elementos',parts:[{text:'O: centro · R: radio · θ: ángulo central · ℓ: longitud del arco.'}]}
 ],'La circunferencia es el borde; la región interna está dentro de ella.','circle'),
 formula('sector-longitud-arco',3,'Longitud de arco',[group('ℓ=\\theta\\cdot R')],
  'θ en radianes; R es el radio y ℓ la longitud del arco. 0 < θ ≤ 2π.','arc'),
 formula('sector-arco-completo',3,'Arco de una vuelta completa',[
  group('\\theta=2\\pi\\ \\mathrm{rad}'),group('ℓ=2\\pi R')
 ],'En una vuelta, el arco es toda la circunferencia.','full'),
 formula('sector-radianes',3,'Equivalencias en radianes',[
  group('360^\\circ=2\\pi\\ \\mathrm{rad}','Una vuelta'),
  group('180^\\circ=\\pi\\ \\mathrm{rad}','Media vuelta'),
  group('90^\\circ=\\frac{\\pi}{2}\\ \\mathrm{rad}','Un cuarto de vuelta')
 ],'Estas equivalencias permiten expresar el ángulo en radianes.','arc'),
 formula('sector-conversion',3,'De grados a radianes',[
  group('\\theta_{\\mathrm{rad}}=\\frac{\\theta_{\\mathrm{grados}}\\cdot\\pi}{180}')
 ],'Multiplica la medida en grados por π y divide entre 180.','arc'),
 formula('sector-area-angulo',3,'Área con ángulo y radio',[
  group('S=\\frac{\\theta\\cdot R^2}{2}')
 ],'θ en radianes; R es el radio; S es el área en unidades². 0 < θ ≤ 2π.','sector'),
 formula('sector-area-arco-radio',3,'Área con arco y radio',[
  group('S=\\frac{ℓ\\cdot R}{2}')
 ],'ℓ es la longitud del arco y R el radio, ambos en la misma unidad.','sector'),
 formula('sector-area-arco-angulo',3,'Área con arco y ángulo',[
  group('S=\\frac{ℓ^2}{2\\theta}')
 ],'θ en radianes y distinto de cero. Equivalente a S = θR²/2 porque ℓ = θR.','sector'),
 formula('caso-sector-circular',4,'Sector circular',[
  group('ℓ=\\theta\\cdot r')
 ],'r: radio · θ: ángulo central en radianes · ℓ: longitud del arco.','case-sector'),
 formula('caso-numero-vueltas',4,'Número de vueltas',[
  group('n_v=\\frac{L_c}{2\\pi\\cdot r}')
 ],'Lc: longitud que recorre el centro; r: radio de la rueda. Rodadura sin deslizamiento y longitudes en la misma unidad.','rolling'),
 formula('caso-superficie-horizontal',4,'Superficie plana horizontal',[
  group('n_v=\\frac{L_c}{2\\pi\\cdot r}')
 ],'El centro recorre una línea horizontal. Lc y r en la misma unidad; la rueda no desliza.','flat'),
 formula('caso-superficie-curva',4,'Superficie circular curva',[
  group('n_v=\\frac{L_c}{2\\pi\\cdot r}')
 ],'R: radio del suelo circular · r: radio de la rueda · θ: ángulo de A a B · Lc: trayectoria del centro. Rodadura exterior sin deslizamiento.','curved'),
 formula('caso-trayectoria-centro',4,'El centro describe un sector circular',[
  group('L_c=\\theta\\cdot(R+r)','Arco que describe el centro'),
  group('n_v=\\frac{L_c}{2\\pi\\cdot r}','Número de vueltas'),
  group('\\theta_{\\mathrm{rad}}=\\frac{A^\\circ\\cdot\\pi}{180^\\circ}','Si el ángulo está en grados')
 ],'Rodadura por el exterior del suelo circular, sin deslizar. θ en radianes; R, r y Lc en la misma unidad.','center-sector')
];
