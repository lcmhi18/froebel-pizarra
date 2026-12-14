# Trigonometría de Secundaria

Ruta: `/boards/trigonometria/`. El catálogo anterior se retiró. Contiene únicamente las 21 tarjetas de las imágenes nuevas, agrupadas en Circunferencia (2), Sistema de medición angular (6), Área del sector circular (8) y Casos particulares del sector circular (5).

Las tarjetas de circunferencia y medición angular no llevan gráficos. Las del sector llevan un SVG local con centro, radios, ángulo y arco; las de área resaltan el sector. Las imágenes 7 y 8 repiten la misma fórmula y se representan una sola vez. La imagen 11 se integra como gráfico de las tarjetas de área, sin duplicar su fórmula.

La circunferencia x² + y² = 1 se identifica expresamente con radio 1. El nombre solicitado «Diferencia entre dos puntos» se conserva y la expresión se describe como distancia. θ se expresa en radianes para longitud y área; las tres fórmulas del área son equivalentes usando ℓ = θR. Las fórmulas se presentan con MathML, fracciones apiladas, raíces y exponentes.

Selección por tema, búsqueda, vista ampliada, movimiento, tamaño, texto y dibujo se conservan. La sala comparte identificadores cerrados y posiciones validadas; los alumnos admitidos observan. Los identificadores del catálogo antiguo siguen rechazándose.

Verificación: `npm run test:trigonometria`, `npm run test:e3`, `npm run build` y revisión en navegador.

## Casos particulares y tamaño libre

Se añaden las cinco imágenes nuevas al grupo «Casos particulares del sector circular»: sector, número de vueltas, superficie horizontal, suelo circular exterior y trayectoria del centro de radio R + r. Cada tarjeta tiene su propio gráfico; las condiciones indican rodadura sin deslizamiento y unidades iguales. El catálogo tiene ahora 21 tarjetas en cuatro grupos.

Las tarjetas tienen ocho controles en bordes y esquinas. Cada eje se modifica de forma independiente, manteniendo fijo el lado opuesto. «Tamaño» permite escribir ancho y alto como porcentaje del lienzo y aplicar ambos valores; Enter también los aplica. Los tamaños se comparten por la sala dentro de los límites existentes y se pueden deshacer.
