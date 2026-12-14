# Trigonometría de Secundaria

Ruta: `/boards/trigonometria/`. Nueva tarjeta de Trigonometría visible al elegir Secundaria en el portal de profesores. Se reutiliza el arte existente de Secundaria con título y acceso propios.

El formulario recoge los once grupos del archivo del usuario: 85 tarjetas, incluidas las formas generales de las gráficas y la periodicidad mencionadas en el texto. Contiene grados/radianes, razones, ángulos notables, identidades, reducción de cuadrante, sumas y diferencias, ángulos múltiples, transformaciones, triángulos, inversas y gráficas. Las condiciones originales se conservan en las tarjetas o en Condiciones y notación. sen y sin se presentan como seno.

Las fórmulas se dibujan con MathML nativo y un lector cerrado del subconjunto de TeX usado en este catálogo. No se interpreta HTML ni se carga un renderizador o suscripción externos. Las razones y divisiones simples se apilan como fracciones. El catálogo es estático; la sala comparte únicamente identificadores conocidos, posiciones, tamaño y anotaciones validadas.

La selección múltiple permite colocar varias fórmulas juntas. Se pueden mover desde el título, redimensionar desde la esquina, ampliar/reducir letra, quitar y deshacer cambios. La colocación inicial busca espacios separados; las expresiones largas reciben tarjetas anchas. El formulario tiene búsqueda, filtros, cierre y reapertura. En móvil se cierra tras colocar para dejar visible el lienzo.

Texto y dibujo reutilizan las herramientas ya comprobadas de las otras pizarras: Enter, ↑/↓ para exponentes, fracciones escritas, símbolos θ/π/°, trazos, imágenes, movimiento y tamaño. El menú de herramientas y el panel de fórmulas se ocultan de forma independiente. El profesor controla la sala; los alumnos admitidos observan.

Límites: 32 tarjetas simultáneas, tamaños 14–44, coordenadas normalizadas dentro del lienzo. Las fórmulas muy largas se ajustan a la anchura disponible y conservan desplazamiento si fuera necesario. No se migra `app/` ni se cambian las pizarras Konva/SVG existentes.

Verificación: `npm run test:trigonometria` comprueba los once grupos, todas las expresiones y condiciones matemáticas, estructura de fracciones/raíces/potencias, colocación y límites. `npm run test:e3` incluye compartir/mover fórmulas, texto y trazos, y rechazo de cambios de alumnos o estados inválidos. Revisión real en navegador de selección, búsqueda, movimiento, tamaño, deshacer, texto multilínea, exponentes, símbolos y dibujo.
