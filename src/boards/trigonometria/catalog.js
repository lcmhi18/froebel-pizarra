// Formulario aportado por el usuario; solo datos matemáticos y texto.
export const CATEGORIES=[
  {
    "id": 1,
    "title": "Ángulos y círculo unitario",
    "notes": []
  },
  {
    "id": 2,
    "title": "Seis razones trigonométricas",
    "notes": [
      [
        {
          "text": "En un triángulo rectángulo, "
        },
        {
          "tex": "O"
        },
        {
          "text": " es el cateto opuesto al ángulo, "
        },
        {
          "tex": "A"
        },
        {
          "text": " es el adyacente y "
        },
        {
          "tex": "H"
        },
        {
          "text": " es la hipotenusa."
        }
      ]
    ]
  },
  {
    "id": 3,
    "title": "Ángulos notables",
    "notes": []
  },
  {
    "id": 4,
    "title": "Identidades pitagóricas",
    "notes": []
  },
  {
    "id": 5,
    "title": "Ángulos relacionados y reducción al primer cuadrante",
    "notes": [
      [
        {
          "text": "Aquí "
        },
        {
          "tex": "\\alpha"
        },
        {
          "text": " es el ángulo agudo de referencia."
        }
      ]
    ]
  },
  {
    "id": 6,
    "title": "Suma y diferencia de ángulos",
    "notes": [
      [
        {
          "text": "Cada fila reúne dos fórmulas. Se elige el signo superior para la suma y el inferior para la diferencia."
        }
      ]
    ]
  },
  {
    "id": 7,
    "title": "Ángulo doble, triple, mitad y reducción de potencias",
    "notes": [
      [
        {
          "text": "En las fórmulas con raíz, el signo depende del cuadrante de "
        },
        {
          "tex": "x/2"
        },
        {
          "text": ". Las del ángulo triple se obtienen aplicando las de suma a "
        },
        {
          "tex": "2x+x"
        },
        {
          "text": ". [OpenStax · Identidades y ecuaciones trigonométricas](https://openstax.org/books/precalculus/pages/7-key-concepts)"
        }
      ]
    ]
  },
  {
    "id": 8,
    "title": "Transformaciones de producto a suma y de suma a producto",
    "notes": []
  },
  {
    "id": 9,
    "title": "Resolución de triángulos",
    "notes": [
      [
        {
          "text": "Los lados "
        },
        {
          "tex": "a,b,c"
        },
        {
          "text": " están frente a los ángulos "
        },
        {
          "tex": "A,B,C"
        },
        {
          "text": ", respectivamente. En Pitágoras, "
        },
        {
          "tex": "c"
        },
        {
          "text": " es la hipotenusa."
        }
      ],
      [
        {
          "text": "Para escribir la ley de cosenos con "
        },
        {
          "tex": "b"
        },
        {
          "text": " o "
        },
        {
          "tex": "c"
        },
        {
          "text": " a la izquierda, rota las letras junto con sus ángulos. [OpenStax · Fórmulas de trigonometría](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/c-repaso-de-precalculo)"
        }
      ]
    ]
  },
  {
    "id": 10,
    "title": "Funciones inversas y ecuaciones trigonométricas",
    "notes": [
      [
        {
          "text": "Las soluciones están en radianes y "
        },
        {
          "tex": "k"
        },
        {
          "text": " es cualquier entero. Para seno y coseno, se requiere "
        },
        {
          "tex": "|u|\\le 1"
        },
        {
          "text": "."
        }
      ]
    ]
  },
  {
    "id": 11,
    "title": "Gráficas trigonométricas",
    "notes": [
      [
        {
          "text": "Para "
        },
        {
          "tex": "y=A\\sin(B(x-h))+D"
        },
        {
          "text": " o "
        },
        {
          "tex": "y=A\\cos(B(x-h))+D"
        },
        {
          "text": ", con "
        },
        {
          "tex": "A,B\\ne0"
        },
        {
          "text": ":"
        }
      ]
    ]
  }
];
export const FORMULAS=[
  {
    "id": "1-1",
    "category": 1,
    "title": "Equivalencia entre grados y radianes",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "180^\\circ=\\pi\\ \\mathrm{rad}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "1-2",
    "category": 1,
    "title": "Grados a radianes",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\theta_{\\mathrm{rad}}=\\theta_{\\mathrm{grados}}\\dfrac{\\pi}{180}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "1-3",
    "category": 1,
    "title": "Radianes a grados",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\theta_{\\mathrm{grados}}=\\theta_{\\mathrm{rad}}\\dfrac{180}{\\pi}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "1-4",
    "category": 1,
    "title": "Coordenadas en el círculo unitario",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "(x,y)=(\\cos\\theta,\\sin\\theta)"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "1-5",
    "category": 1,
    "title": "Longitud de arco",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "L=r\\theta"
          },
          {
            "text": ", con "
          },
          {
            "tex": "\\theta"
          },
          {
            "text": " en radianes"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "1-6",
    "category": 1,
    "title": "Área del sector circular",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "S=\\dfrac{r^2\\theta}{2}"
          },
          {
            "text": ", con "
          },
          {
            "tex": "\\theta"
          },
          {
            "text": " en radianes"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-1",
    "category": 2,
    "title": "Seno",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\sin\\theta=O/H"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\sin\\theta=1/\\csc\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-2",
    "category": 2,
    "title": "Coseno",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\cos\\theta=A/H"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\cos\\theta=1/\\sec\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-3",
    "category": 2,
    "title": "Tangente",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\tan\\theta=O/A"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\tan\\theta=\\sin\\theta/\\cos\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-4",
    "category": 2,
    "title": "Cotangente",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\cot\\theta=A/O"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\cot\\theta=\\cos\\theta/\\sin\\theta=1/\\tan\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-5",
    "category": 2,
    "title": "Secante",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\sec\\theta=H/A"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\sec\\theta=1/\\cos\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "2-6",
    "category": 2,
    "title": "Cosecante",
    "groups": [
      {
        "label": "En el triángulo rectángulo",
        "parts": [
          {
            "tex": "\\csc\\theta=H/O"
          }
        ]
      },
      {
        "label": "Identidad asociada",
        "parts": [
          {
            "tex": "\\csc\\theta=1/\\sin\\theta"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "3-1",
    "category": 3,
    "title": "Ángulo notable · 0°",
    "groups": [
      {
        "label": "Radianes",
        "parts": [
          {
            "tex": "0"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "0"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "1"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "0"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "3-2",
    "category": 3,
    "title": "Ángulo notable · 30°",
    "groups": [
      {
        "label": "Radianes",
        "parts": [
          {
            "tex": "\\pi/6"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "1/2"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "\\sqrt3/2"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "\\sqrt3/3"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "3-3",
    "category": 3,
    "title": "Ángulo notable · 45°",
    "groups": [
      {
        "label": "Radianes",
        "parts": [
          {
            "tex": "\\pi/4"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "\\sqrt2/2"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "\\sqrt2/2"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "1"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "3-4",
    "category": 3,
    "title": "Ángulo notable · 60°",
    "groups": [
      {
        "label": "Radianes",
        "parts": [
          {
            "tex": "\\pi/3"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "\\sqrt3/2"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "1/2"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "\\sqrt3"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "3-5",
    "category": 3,
    "title": "Ángulo notable · 90°",
    "groups": [
      {
        "label": "Radianes",
        "parts": [
          {
            "tex": "\\pi/2"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "1"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "0"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "text": "No definida"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "4-1",
    "category": 4,
    "title": "Identidad fundamental de seno y coseno",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin^2x+\\cos^2x=1"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "4-2",
    "category": 4,
    "title": "Identidad de tangente y secante",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "1+\\tan^2x=\\sec^2x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "4-3",
    "category": 4,
    "title": "Identidad de cotangente y cosecante",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "1+\\cot^2x=\\csc^2x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-1",
    "category": 5,
    "title": "Primer cuadrante",
    "groups": [
      {
        "label": "Ángulo",
        "parts": [
          {
            "tex": "\\alpha"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "\\sin\\alpha"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "\\cos\\alpha"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "\\tan\\alpha"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-2",
    "category": 5,
    "title": "Segundo cuadrante",
    "groups": [
      {
        "label": "Ángulo",
        "parts": [
          {
            "tex": "\\pi-\\alpha"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "\\sin\\alpha"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "-\\cos\\alpha"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "-\\tan\\alpha"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-3",
    "category": 5,
    "title": "Tercer cuadrante",
    "groups": [
      {
        "label": "Ángulo",
        "parts": [
          {
            "tex": "\\pi+\\alpha"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "-\\sin\\alpha"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "-\\cos\\alpha"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "\\tan\\alpha"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-4",
    "category": 5,
    "title": "Cuarto cuadrante",
    "groups": [
      {
        "label": "Ángulo",
        "parts": [
          {
            "tex": "2\\pi-\\alpha"
          }
        ]
      },
      {
        "label": "Seno",
        "parts": [
          {
            "tex": "-\\sin\\alpha"
          }
        ]
      },
      {
        "label": "Coseno",
        "parts": [
          {
            "tex": "\\cos\\alpha"
          }
        ]
      },
      {
        "label": "Tangente",
        "parts": [
          {
            "tex": "-\\tan\\alpha"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co0",
    "category": 5,
    "title": "Cofunción · seno",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\sin(\\pi/2-x)=\\cos x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co1",
    "category": 5,
    "title": "Cofunción · coseno",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\cos(\\pi/2-x)=\\sin x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co2",
    "category": 5,
    "title": "Cofunción · tangente",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\tan(\\pi/2-x)=\\cot x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co3",
    "category": 5,
    "title": "Cofunción · cotangente",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\cot(\\pi/2-x)=\\tan x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co4",
    "category": 5,
    "title": "Cofunción · secante",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\sec(\\pi/2-x)=\\csc x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-co5",
    "category": 5,
    "title": "Cofunción · cosecante",
    "groups": [
      {
        "label": "Ángulos complementarios",
        "parts": [
          {
            "tex": "\\csc(\\pi/2-x)=\\sec x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-sin",
    "category": 5,
    "title": "Paridad · sin",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\sin(-x)=-\\sin x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-sin",
    "category": 5,
    "title": "Periodicidad · sin",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\sin(x+k(2\\pi))=\\sin x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-cos",
    "category": 5,
    "title": "Paridad · cos",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\cos(-x)=\\cos x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-cos",
    "category": 5,
    "title": "Periodicidad · cos",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\cos(x+k(2\\pi))=\\cos x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-tan",
    "category": 5,
    "title": "Paridad · tan",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\tan(-x)=-\\tan x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-tan",
    "category": 5,
    "title": "Periodicidad · tan",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\tan(x+k(\\pi))=\\tan x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-cot",
    "category": 5,
    "title": "Paridad · cot",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\cot(-x)=-\\cot x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-cot",
    "category": 5,
    "title": "Periodicidad · cot",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\cot(x+k(\\pi))=\\cot x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-sec",
    "category": 5,
    "title": "Paridad · sec",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\sec(-x)=\\sec x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-sec",
    "category": 5,
    "title": "Periodicidad · sec",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\sec(x+k(2\\pi))=\\sec x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-sign-csc",
    "category": 5,
    "title": "Paridad · csc",
    "groups": [
      {
        "label": "Ángulo negativo",
        "parts": [
          {
            "tex": "\\csc(-x)=-\\csc x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-period-csc",
    "category": 5,
    "title": "Periodicidad · csc",
    "groups": [
      {
        "label": "k entero",
        "parts": [
          {
            "tex": "\\csc(x+k(2\\pi))=\\csc x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "5-general",
    "category": 5,
    "title": "Periodicidad general",
    "groups": [
      {
        "label": "k entero y T período de la función",
        "parts": [
          {
            "tex": "f(x+kT)=f(x)"
          }
        ]
      }
    ],
    "condition": "T=2π para seno, coseno, secante y cosecante; T=π para tangente y cotangente."
  },
  {
    "id": "6-1",
    "category": 6,
    "title": "Seno de una suma o diferencia",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin(a\\pm b)=\\sin a\\cos b\\pm\\cos a\\sin b"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "6-2",
    "category": 6,
    "title": "Coseno de una suma o diferencia",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos(a\\pm b)=\\cos a\\cos b\\mp\\sin a\\sin b"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "6-3",
    "category": 6,
    "title": "Tangente de una suma o diferencia",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan(a\\pm b)=\\dfrac{\\tan a\\pm\\tan b}{1\\mp\\tan a\\tan b}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-1",
    "category": 7,
    "title": "Seno del ángulo doble",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin 2x=2\\sin x\\cos x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-2",
    "category": 7,
    "title": "Coseno del ángulo doble",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos 2x=\\cos^2x-\\sin^2x=2\\cos^2x-1=1-2\\sin^2x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-3",
    "category": 7,
    "title": "Tangente del ángulo doble",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan 2x=\\dfrac{2\\tan x}{1-\\tan^2x}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-4",
    "category": 7,
    "title": "Seno del ángulo triple",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin 3x=3\\sin x-4\\sin^3x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-5",
    "category": 7,
    "title": "Coseno del ángulo triple",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos 3x=4\\cos^3x-3\\cos x"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-6",
    "category": 7,
    "title": "Tangente del ángulo triple",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan 3x=\\dfrac{3\\tan x-\\tan^3x}{1-3\\tan^2x}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-7",
    "category": 7,
    "title": "Seno del ángulo mitad",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin(x/2)=\\pm\\sqrt{\\dfrac{1-\\cos x}{2}}"
          }
        ]
      }
    ],
    "condition": "El signo ± depende del cuadrante de x/2. Las fracciones se usan donde están definidas."
  },
  {
    "id": "7-8",
    "category": 7,
    "title": "Coseno del ángulo mitad",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos(x/2)=\\pm\\sqrt{\\dfrac{1+\\cos x}{2}}"
          }
        ]
      }
    ],
    "condition": "El signo ± depende del cuadrante de x/2. Las fracciones se usan donde están definidas."
  },
  {
    "id": "7-9",
    "category": 7,
    "title": "Tangente del ángulo mitad",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan(x/2)=\\pm\\sqrt{\\dfrac{1-\\cos x}{1+\\cos x}}"
          }
        ]
      }
    ],
    "condition": "El signo ± depende del cuadrante de x/2. Las fracciones se usan donde están definidas."
  },
  {
    "id": "7-10",
    "category": 7,
    "title": "Tangente del ángulo mitad, formas alternativas",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan(x/2)=\\dfrac{\\sin x}{1+\\cos x}=\\dfrac{1-\\cos x}{\\sin x}"
          },
          {
            "text": ", donde cada fracción esté definida"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-11",
    "category": 7,
    "title": "Reducción de la potencia del seno",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin^2x=\\dfrac{1-\\cos 2x}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-12",
    "category": 7,
    "title": "Reducción de la potencia del coseno",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos^2x=\\dfrac{1+\\cos 2x}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "7-13",
    "category": 7,
    "title": "Reducción de la potencia de la tangente",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\tan^2x=\\dfrac{1-\\cos 2x}{1+\\cos 2x}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-1",
    "category": 8,
    "title": "Producto de senos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "2\\sin a\\sin b=\\cos(a-b)-\\cos(a+b)"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-2",
    "category": 8,
    "title": "Producto de cosenos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "2\\cos a\\cos b=\\cos(a-b)+\\cos(a+b)"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-3",
    "category": 8,
    "title": "Producto de seno y coseno",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "2\\sin a\\cos b=\\sin(a+b)+\\sin(a-b)"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-4",
    "category": 8,
    "title": "Producto de coseno y seno",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "2\\cos a\\sin b=\\sin(a+b)-\\sin(a-b)"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-5",
    "category": 8,
    "title": "Suma de senos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin a+\\sin b=2\\sin\\frac{a+b}{2}\\cos\\frac{a-b}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-6",
    "category": 8,
    "title": "Diferencia de senos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\sin a-\\sin b=2\\cos\\frac{a+b}{2}\\sin\\frac{a-b}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-7",
    "category": 8,
    "title": "Suma de cosenos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos a+\\cos b=2\\cos\\frac{a+b}{2}\\cos\\frac{a-b}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "8-8",
    "category": 8,
    "title": "Diferencia de cosenos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos a-\\cos b=-2\\sin\\frac{a+b}{2}\\sin\\frac{a-b}{2}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-1",
    "category": 9,
    "title": "Suma de ángulos interiores",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "A+B+C=180^\\circ"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-2",
    "category": 9,
    "title": "Teorema de Pitágoras",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "c^2=a^2+b^2"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-3",
    "category": 9,
    "title": "Ley o teorema de los senos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R"
          },
          {
            "text": ", donde "
          },
          {
            "tex": "R"
          },
          {
            "text": " es el radio circunscrito"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-4",
    "category": 9,
    "title": "Ley o teorema de los cosenos",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "a^2=b^2+c^2-2bc\\cos A"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-5",
    "category": 9,
    "title": "Coseno de un ángulo a partir de tres lados",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\cos A=\\dfrac{b^2+c^2-a^2}{2bc}"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-6",
    "category": 9,
    "title": "Área con dos lados y el ángulo comprendido",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "S=\\tfrac12bc\\sin A=\\tfrac12ca\\sin B=\\tfrac12ab\\sin C"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "9-7",
    "category": 9,
    "title": "Fórmula de Herón",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "S=\\sqrt{s(s-a)(s-b)(s-c)}"
          },
          {
            "text": ", con "
          },
          {
            "tex": "s=(a+b+c)/2"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "10-1",
    "category": 10,
    "title": "Ecuación · sin x=u",
    "groups": [
      {
        "label": "Inversa y valor principal",
        "parts": [
          {
            "tex": "\\alpha=\\arcsin u"
          },
          {
            "text": ", entre "
          },
          {
            "tex": "-\\pi/2"
          },
          {
            "text": " y "
          },
          {
            "tex": "\\pi/2"
          }
        ]
      },
      {
        "label": "Solución general",
        "parts": [
          {
            "tex": "x=\\alpha+2k\\pi"
          },
          {
            "text": " o "
          },
          {
            "tex": "x=\\pi-\\alpha+2k\\pi"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "10-2",
    "category": 10,
    "title": "Ecuación · cos x=u",
    "groups": [
      {
        "label": "Inversa y valor principal",
        "parts": [
          {
            "tex": "\\alpha=\\arccos u"
          },
          {
            "text": ", entre "
          },
          {
            "tex": "0"
          },
          {
            "text": " y "
          },
          {
            "tex": "\\pi"
          }
        ]
      },
      {
        "label": "Solución general",
        "parts": [
          {
            "tex": "x=\\pm\\alpha+2k\\pi"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "10-3",
    "category": 10,
    "title": "Ecuación · tan x=u",
    "groups": [
      {
        "label": "Inversa y valor principal",
        "parts": [
          {
            "tex": "\\alpha=\\arctan u"
          },
          {
            "text": ", entre "
          },
          {
            "tex": "-\\pi/2"
          },
          {
            "text": " y "
          },
          {
            "tex": "\\pi/2"
          },
          {
            "text": ", sin incluir los extremos"
          }
        ]
      },
      {
        "label": "Solución general",
        "parts": [
          {
            "tex": "x=\\alpha+k\\pi"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-1",
    "category": 11,
    "title": "Amplitud",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "\\lvert A\\rvert"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-2",
    "category": 11,
    "title": "Período",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "T=2\\pi/\\lvert B\\rvert"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-3",
    "category": 11,
    "title": "Desplazamiento horizontal o de fase",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "h"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-4",
    "category": 11,
    "title": "Desplazamiento vertical y línea media",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "D"
          },
          {
            "text": " y "
          },
          {
            "tex": "y=D"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-5",
    "category": 11,
    "title": "Valor máximo y mínimo",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "D+\\lvert A\\rvert"
          },
          {
            "text": " y "
          },
          {
            "tex": "D-\\lvert A\\rvert"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-6",
    "category": 11,
    "title": "Período de tangente y cotangente con el mismo argumento",
    "groups": [
      {
        "label": "",
        "parts": [
          {
            "tex": "T=\\pi/\\lvert B\\rvert"
          }
        ]
      }
    ],
    "condition": ""
  },
  {
    "id": "11-sine",
    "category": 11,
    "title": "Forma general de la función seno",
    "groups": [
      {
        "label": "Gráfica con amplitud y desplazamientos",
        "parts": [
          {
            "tex": "y=A\\sin(B(x-h))+D"
          }
        ]
      }
    ],
    "condition": "A y B distintos de cero."
  },
  {
    "id": "11-cosine",
    "category": 11,
    "title": "Forma general de la función coseno",
    "groups": [
      {
        "label": "Gráfica con amplitud y desplazamientos",
        "parts": [
          {
            "tex": "y=A\\cos(B(x-h))+D"
          }
        ]
      }
    ],
    "condition": "A y B distintos de cero."
  }
];
