// Textos del prototipo «Encuentra tu Toyota» (lienzo 5, en
// .claude/knowledge/toyota/encuentra-tu-toyota-lienzo-5.html). Los textos con
// {llaves} son plantillas
export const toyotaAdvisorMessages = {
  meta: {
    boardTitle: 'Toyota · Encuentra tu Toyota · Pantallas'
  },
  board: {
    eyebrow: 'Prototipo · Toyota — Beyond the Model',
    title: 'Encuentra tu Toyota',
    hint: 'Las pantallas del recorrido a tamaño real (1440 px). Las cards grises marcan dónde va cada imagen.',
    frames: {
      home: {
        title: 'Home',
        note: 'con el inicio del módulo'
      },
      useCity: {
        title: 'Pregunta 1',
        note: 'al marcar «Día a día en ciudad»'
      },
      useFamily: {
        title: 'Pregunta 1',
        note: 'al sumar «Viajes en familia»'
      },
      car: { title: 'Pregunta 2', note: 'Tu carro' },
      priorities: { title: 'Pregunta 3', note: 'Tus prioridades' },
      budget: { title: 'Pregunta 4', note: 'Tu presupuesto' },
      profile: { title: 'Tu perfil', note: '' },
      edit: { title: 'Tu perfil', note: 'cambiando el presupuesto' },
      searching: {
        title: 'Buscando tu Toyota',
        note: 'el loader pasa por 4 carros y entrega el resultado'
      },
      result: {
        title: 'Resultado',
        note: 'la ganadora, sus razones y la comparación'
      }
    }
  },
  site: {
    wordmark: 'TOYOTA',
    menu: ['Vehículos', 'Encuentra tu Toyota', 'Cotizador', 'Concesionarios'],
    legal:
      'Concepto de diseño para portafolio. No es un sitio oficial de Toyota. Datos y precios sugeridos de toyota.com.co, consultados el 18 de noviembre de 2026.'
  },
  visual: {
    campaign: {
      code: 'IMG 01',
      text: 'Foto de portada: carro visto desde atrás en tres cuartos, de noche, con destellos rojos, ubicado a la derecha · 16:9 · mín. 2880 × 1620 px'
    },
    cycle: {
      code: 'IMG 03 → 07',
      text: 'En reposo pasa por los 5 modelos, uno cada 3 s, con fundido'
    },
    cycleEmpty: 'Pasa por los 5 modelos sin fijar ninguno',
    cycleScan: 'Pasa por los 5 modelos mientras respondes',
    // Código de la foto de cada modelo en la lista de recursos
    codes: {
      yaris: 'IMG 03',
      corollaCross: 'IMG 04',
      hilux: 'IMG 05',
      rav4: 'IMG 06',
      fortuner: 'IMG 07'
    },
    cutout: '{model} · PNG sin fondo',
    offline: 'Último modelo visto, en gris',
    side: {
      code: 'IMG 08',
      text: '{model} de perfil completo (vista lateral izquierda), fondo de estudio gris · 16:10 · mín. 2400 × 1500 px. Los puntos se ubican sobre la foto final.'
    }
  },
  home: {
    headerCta: 'Empezar asesoría',
    hero: {
      imageAlt: 'Toyota GR Supra negro visto desde atrás, bajo luces rojas',
      eyebrow: 'Más que un carro',
      titleTop: 'Cada camino',
      titleAccent: 'tiene su Toyota',
      lead: 'Autos, camionetas, pick-ups e híbridos para cada forma de moverte.',
      primary: 'Ver modelos',
      secondary: 'Cotizar'
    },
    module: {
      eyebrow: 'Encuentra tu Toyota',
      title: 'Tu respuesta marca el camino',
      primary: 'Empezar asesoría',
      animation: 'Animación de carros que se transforman'
    },
    banner: {
      title: 'Un Toyota para ti',
      accent: 'un camino sin límites',
      text: 'Cotiza el modelo que te interesa o agenda una prueba de manejo.',
      cta: 'Cotizar ahora',
      image:
        'Toyota GR Supra negro de espaldas, con las luces traseras rojas encendidas',
      services: [
        { title: 'Cotización', note: 'en línea' },
        { title: 'Prueba de', note: 'manejo' },
        { title: 'Concesionarios', note: 'en Colombia' }
      ]
    },
    catalog: {
      title: 'Explora los modelos',
      link: 'Ver catálogo completo ↗'
    }
  },

  advisor: {
    blocks: {
      use: 'Tu uso',
      car: 'Tu carro',
      priorities: 'Tus prioridades',
      budget: 'Tu presupuesto'
    },
    counter: 'Pregunta {current} de {total} · {block}',
    optional: 'Opcional',
    home: '← Inicio',
    back: '← Atrás',
    next: 'Siguiente →',
    toProfile: 'Ver perfil →',
    slotLeftOne: 'Te queda 1 · opcional',
    slotLeftMany: 'Te quedan {count} · opcional',
    budgetNoSay: 'Prefiero no decirlo',
    // Los rangos sobre la regla: «Hasta / $100 M»
    bands: {
      upTo100: { prefix: 'Hasta', value: '$100 M' },
      from100to150: { prefix: 'Entre', value: '$100 y $150 M' },
      from150to220: { prefix: 'Entre', value: '$150 y $220 M' },
      over220: { prefix: 'Más de', value: '$220 M' }
    },
    // Encabezados de las respuestas de «Tu carro»
    carRows: {
      people: { title: 'Personas que viajan', hint: 'Contándote a ti' },
      body: { title: 'Tipo de carro', hint: 'Opcional' },
      engine: { title: 'Motor', hint: 'Opcional' }
    },
    // Lo que cuenta cada prioridad, debajo de su nombre
    priorityHints: {
      space: 'Alto, largo y altura al piso',
      comfort: 'Transmisión automática',
      safety: 'Los 5 la cumplen',
      saving: 'Motor híbrido',
      technology: 'Pantalla y conectividad',
      power: 'Caballos de fuerza',
      versatility: 'Uso mixto'
    }
  },
  // Lo ya respondido, como dato debajo de cada pregunta y en el resultado
  said: {
    use: 'Tu uso',
    car: 'Tu carro',
    priorities: 'Prioridades',
    budget: 'Presupuesto',
    people: 'Personas'
  },
  radar: {
    and: ' y '
  },
  profile: {
    eyebrow: 'Antes de ver tus resultados',
    title: 'Tu perfil',
    lead: 'Si algo no está bien, cámbialo aquí. No tienes que empezar de nuevo.',
    summaryLabel: 'En pocas palabras',
    interpretation: 'Interpretación',
    // Lectura del perfil de ejemplo del tablero (la redacta el sistema)
    summary:
      'Buscas una SUV híbrida para el día a día en ciudad y viajes en familia, con espacio y comodidad, de hasta $150 millones.',
    rows: {
      use: 'Tu uso',
      car: 'Tu carro',
      priorities: 'Prioridades',
      budget: 'Presupuesto'
    },
    countsAs: 'Cuenta como: {list}',
    budgetNote: 'Deja fuera los modelos que arrancan por encima',
    people: '{value} personas',
    change: 'Cambiar',
    back: '← Atrás',
    cta: 'Ver resultados →',
    ctaIdle: 'Ver resultados',
    cancel: 'Cancelar',
    save: 'Guardar cambio'
  },
  // Cómo se lee cada etiqueta en «Cuenta como»
  countsAs: {
    city: 'tamaño para ciudad',
    space: 'espacio',
    saving: 'ahorro',
    comfort: 'transmisión automática',
    technology: 'tecnología',
    power: 'potencia',
    versatility: 'versatilidad',
    cargo: 'carga',
    terrain: 'terreno',
    sevenSeats: '7 puestos',
    car: 'automóvil',
    suv: 'SUV',
    pickup: 'pick-up',
    hybrid: 'motor híbrido',
    combustion: 'gasolina o diésel'
  },
  searching: {
    loader: 'Cargando tus resultados',
    phrase: 'Estamos buscando el Toyota que va contigo'
  },
  result: {
    eyebrow: 'Tus resultados',
    title: 'Estos Toyota se ajustan a lo que buscas',
    change: 'Cambiar respuestas',
    radarTop: 'Blanco fijado',
    featuredTag: 'La que más se ajusta a ti',
    from: 'Desde {price}',
    suggested: 'Precio sugerido',
    matchAll: 'Cumple tus {total} prioridades',
    matchSome: 'Cumple {met} de tus {total} prioridades',
    reasonsTitle: 'Por qué te la recomendamos',
    asked: 'Pediste {tag}',
    missing: 'Le falta',
    alternatives: 'También te pueden servir',
    compare: 'Comparar',
    detail: 'Ver detalle',
    detailArrow: 'Ver detalle →',
    legal:
      'Precios sugeridos al público por Automotores Toyota Colombia, consultados el 18 de noviembre de 2026. Pueden variar según el concesionario.',
    bar: {
      count: 'Comparar {count} de 3',
      add: '+ Agregar',
      remove: 'Quitar {model}',
      removeMark: '×',
      cta: 'Comparar'
    }
  },
  resultPage: {
    heroTitle: 'Tu Toyota es',
    heroCta: 'Cotizar este modelo',
    heroSecondary: 'Ver las otras opciones',
    heroImage:
      'Foto principal: {model} de frente en tres cuartos, en un ambiente oscuro, ubicada a la derecha',
    facts: { match: 'Coincidencia', price: 'Precio desde', engine: 'Motor' },
    matchValue: '{met} de {total} prioridades',
    reasonsEyebrow: 'Por qué es para ti',
    reasonsTitle: 'Todo lo que pediste, en un solo carro',
    reasonsLead:
      'Cruzamos tus respuestas con la ficha oficial. Esto es lo que más pesa en tu recomendación.',
    reasonImages: {
      city: 'Foto: el carro maniobrando en una calle de ciudad',
      space: 'Foto: interior amplio y baúl abierto',
      saving: 'Foto: detalle del puerto de combustible o tablero de consumo',
      comfort: 'Foto: asientos y palanca de la transmisión automática',
      technology: 'Foto: pantalla central con el celular conectado',
      power: 'Foto: el carro subiendo una pendiente',
      versatility: 'Foto: el carro cargado para dos usos distintos',
      cargo: 'Foto: platón con carga',
      terrain: 'Foto: llanta sobre terreno destapado',
      sevenSeats: 'Foto: las tres filas de asientos',
      car: 'Foto: perfil del automóvil',
      suv: 'Foto: perfil de la camioneta',
      pickup: 'Foto: perfil de la pick-up',
      hybrid: 'Foto: motor híbrido con el capó abierto',
      combustion: 'Foto: detalle del motor'
    },
    ctaEyebrow: 'Dale el siguiente paso',
    ctaTitle: 'Agenda una prueba de manejo',
    ctaAccent: 'y conoce tu {model}',
    ctaBoxTitle: '{version} · {price}',
    ctaBoxNote: 'Precio sugerido de la versión de entrada',
    ctaImage: 'Foto: manos en el timón durante una prueba de manejo',
    quote: 'Cotizar',
    testDrive: 'Agendar prueba',
    compareEyebrow: 'Compara',
    compareTitle: 'Tu ganadora frente a las otras opciones',
    compareLead:
      'Primero las que entran en tu presupuesto, ordenadas por lo cerca que están de lo que buscas; después, las que se pasan.',
    winner: 'Ganadora',
    cardImage: 'Foto: {model}',
    rows: {
      budget: 'Tu presupuesto',
      met: 'Cumple',
      missing: 'Le falta',
      price: 'Precio desde',
      type: 'Tipo',
      versions: 'Versiones'
    },
    inBudget: 'Dentro',
    over: 'Se pasa {amount}',
    nothing: 'Nada de lo que pediste',
    complete: 'Nada, cumple todo',
    unavailable: 'No disponible'
  },
  specs: {
    seats: 'Puestos',
    engine: 'Motor',
    power: 'Potencia',
    transmission: 'Transmisión',
    traction: 'Tracción',
    length: 'Largo',
    width: 'Ancho',
    height: 'Alto',
    clearance: 'Altura al piso',
    airbags: 'Bolsas de aire',
    payload: 'Capacidad de carga',
    trunk: 'Baúl'
  },
  tags: {
    city: 'Ciudad',
    space: 'Espacio',
    saving: 'Ahorro',
    comfort: 'Comodidad',
    technology: 'Tecnología',
    power: 'Potencia',
    versatility: 'Versatilidad',
    cargo: 'Carga',
    terrain: 'Terreno',
    sevenSeats: '7 puestos',
    car: 'Automóvil',
    suv: 'SUV',
    pickup: 'Pick-up',
    hybrid: 'Híbrido',
    combustion: 'Gasolina o diésel'
  }
} as const;

export function fillTemplate(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}
