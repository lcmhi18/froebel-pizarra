# Trigonometría de Secundaria

Ruta: `/boards/trigonometria/`. Se mantiene el acceso desde Secundaria y la pizarra con texto, dibujo y sala.

Por petición del usuario, se retiró todo el catálogo anterior y sus ilustraciones. `catalog.js` queda vacío. Agregar únicamente las fórmulas que el usuario envíe a partir de ahora, una por una y sin gráficos, usando el renderizador MathML existente para fracciones, raíces y exponentes.

Las fórmulas anteriores no se muestran tampoco si llega su identificador desde una sala antigua. El servidor rechaza identificadores que ya no pertenecen al catálogo. El texto y los trazos de la sala siguen funcionando.

Comprobaciones: `npm run test:trigonometria`, `npm run test:e3` y `npm run build`.
