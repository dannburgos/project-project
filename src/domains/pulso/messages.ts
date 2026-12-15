// Textos del prototipo de Qubo. Todos los valores son ejemplos
// del prototipo, no datos reales. Los textos con {llaves} son plantillas.
export const pulsoMessages = {
  meta: {
    boardTitle: 'Pulso · Pantallas del prototipo',
    prototypeTitle: 'Pulso · Prototipo navegable'
  },
  device: {
    time: '9:41'
  },
  tabs: {
    label: 'Principal',
    home: 'Inicio',
    charge: 'Cobrar',
    sales: 'Ventas',
    credit: 'Pulso',
    profile: 'Perfil'
  },
  common: {
    back: 'Volver',
    notifications: 'Avisos',
    notificationsNew: 'Avisos, 1 nuevo',
    profile: 'Perfil',
    help: 'Ayuda',
    today: 'Hoy',
    greeting: 'Hola, Marta',
    avatarInitial: 'M',
    stepOne: 'Paso 1 de 3',
    stepTwo: 'Paso 2 de 3',
    stepThree: 'Paso 3 de 3'
  },
  home: {
    salesToday: 'Ventas de hoy',
    salesTodayValue: '$312.000',
    weekDays: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    ineligible: {
      chip: 'Aún no disponible',
      title: 'Tu Pulso está en camino',
      text: 'Necesitas 90 días cobrando con Qubo para ver tu oferta.',
      progressLabel: 'Llevas 66 de 90 días',
      progressRest: '· te faltan 24',
      tipsTitle: 'Cómo avanzar más rápido',
      tip: 'Cobra todas tus ventas con QR o Bre-B.',
      action: 'Cobrar ahora'
    },
    offer: {
      chip: 'Preaprobado',
      title: 'Tienes un Pulso listo',
      amount: 'Hasta $2.000.000',
      text: 'Se paga solo con un porcentaje de tus ventas. Sin papeles.',
      action: 'Ver mi oferta',
      latestSales: 'Últimas ventas',
      saleQr: 'Venta con QR',
      saleQrTime: 'Hoy, 10:42 a. m.',
      saleQrAmount: '+$45.000',
      saleBreB: 'Venta con Bre-B',
      saleBreBTime: 'Hoy, 9:15 a. m.',
      saleBreBAmount: '+$28.000'
    },
    active: {
      title: 'Tu Pulso',
      chip: 'Al día',
      amount: '$2.000.000',
      progressLabel: 'Llevas el 62 % pagado',
      paid: 'Pagado',
      paidValue: '$1.388.800',
      remaining: 'Falta',
      remainingValue: '$851.200',
      saleQr: 'Venta con QR',
      saleQrTime: 'Hoy, 10:42 a. m.',
      saleQrAmount: '+$45.000',
      saleQrPayment: 'Abonó $3.600',
      toast: 'Abono registrado · $3.600'
    },
    alert: {
      chip: 'Ventas a la baja',
      bannerTitle: 'Tus ventas bajaron',
      bannerText: 'Mira cómo ajustar tu plan.',
      bannerAction: 'Ver opciones',
      weekTitle: 'Ventas de esta semana',
      pushSource: 'Pulso · ahora',
      pushTitle: 'Tus ventas bajaron esta semana',
      pushText: 'Podemos ajustar tu plan antes de que sea un problema.'
    }
  },
  offerDetail: {
    title: 'Tu Pulso',
    youReceive: 'Recibes hoy',
    youReturn: 'Devuelves',
    fee: 'Cargo fijo',
    paidWith: 'Se paga con',
    retention: '8 % de cada venta',
    amountLabel: 'Monto que necesitas',
    lower: 'Bajar el monto',
    raise: 'Subir el monto',
    rangeLabel: 'Monto del Pulso',
    quickLabel: 'Montos rápidos',
    cap: 'Tu tope hoy es $2.000.000.',
    term: 'Terminas de pagar en unos 3 a 5 meses, según tus ventas.',
    action: 'Ver cómo se paga'
  },
  howItPays: {
    title: 'Así se paga',
    dayLabel: 'Tipo de día',
    goodDay: 'Día bueno',
    badDay: 'Día malo',
    sale: 'Venta con QR',
    forPulso: 'Para tu Pulso, 8 %',
    yours: 'Son tuyos',
    goodLine: 'Vendes más, pagas más rápido.',
    badLine: 'Vendes poco, pagas poco. Nadie te cobra una cuota.',
    minimum:
      'Cada semana hay un pago mínimo de $60.000. Si tus ventas no alcanzan, Qubo te avisa antes.',
    action: 'Entendido, continuar'
  },
  summary: {
    title: 'Resumen',
    receive: 'Recibes',
    receiveValue: '$2.000.000',
    return: 'Devuelves',
    returnValue: '$2.240.000',
    paidWith: 'Se paga con',
    paidWithValue: '8 % de cada venta',
    maxTerm: 'Plazo máximo',
    maxTermValue: '6 meses',
    legalTitle: 'Tasa y condiciones legales',
    legalText:
      'Tasa efectiva anual: [pendiente, la fija el análisis regulatorio]. Aquí va el texto legal completo, sin letra pequeña escondida.',
    consent:
      'Autorizo a Qubo a usar mis ventas cobradas para evaluar y cobrar mi Pulso. Puedo apagarlo cuando quiera.',
    action: 'Continuar',
    why: 'Acepta para continuar'
  },
  verification: {
    title: 'Es tu cuenta',
    text: 'Mira a la cámara y centra tu cara en el óvalo.',
    camera: 'Cámara frontal · imagen de ejemplo',
    goodLight: 'Buena luz',
    faceCentered: 'Cara centrada',
    privacy:
      'No necesitas tu cédula. Ya verificamos tus datos cuando abriste tu cuenta.',
    action: 'Tomar selfie'
  },
  verificationError: {
    title: 'No pudimos verificarte',
    text: 'La foto salió con poca luz. Puede pasar con cualquier celular.',
    tipLight: 'Ponte frente a una ventana o una lámpara.',
    tipFace: 'Mira a la cámara y quítate la gorra o las gafas.',
    retry: 'Intentar de nuevo',
    human: 'Hablar con una persona'
  },
  disbursement: {
    title: 'Tu Pulso',
    headline: 'Ya tienes tu plata',
    amount: '$2.000.000',
    where: 'Está en tu cuenta Qubo.',
    nextTitle: 'Qué sigue',
    nextRetention: 'Cada venta que cobres abona el 8 % solo.',
    nextAlert: 'Si tus ventas bajan, te avisamos antes.',
    action: 'Ir a mi inicio'
  },
  creditDetail: {
    title: 'Mi Pulso',
    paidTitle: 'Ya pagaste',
    paidValue: '$1.388.800',
    ofTotal: 'de $2.240.000',
    remaining: 'Falta',
    remainingValue: '$851.200',
    endsIn: 'Terminas en',
    endsInValue: '≈ 6 semanas',
    estimateNote: 'La fecha se ajusta al ritmo de tus ventas.',
    movements: 'Movimientos',
    payments: [
      {
        title: 'Abono por venta con QR',
        time: 'Hoy, 10:42 a. m.',
        amount: '$3.600'
      },
      {
        title: 'Abono por venta con Bre-B',
        time: 'Hoy, 9:15 a. m.',
        amount: '$2.240'
      },
      {
        title: 'Abono por venta con QR',
        time: 'Ayer, 6:30 p. m.',
        amount: '$5.000'
      }
    ]
  },
  adjustmentOptions: {
    title: 'Ajusta tu plan',
    text: 'Esta semana vendiste menos. Elige cómo seguir. El total que devuelves no cambia.',
    change: 'Qué cambia',
    before: 'Antes',
    after: 'Después',
    minimum: 'Mínimo semanal',
    ends: 'Terminas',
    total: 'Total a devolver',
    action: 'Confirmar ajuste',
    why: 'Elige una opción para continuar',
    pause: {
      title: 'Pausar el mínimo una semana',
      minimumBefore: '$60.000',
      minimumAfter: '$0',
      endsBefore: '≈ 6 sem.',
      endsAfter: '≈ 7 sem.',
      total: '$2.240.000'
    },
    extend: {
      title: 'Extender el plazo',
      minimumBefore: '$60.000',
      minimumAfter: '$40.000',
      endsBefore: '≈ 6 sem.',
      endsAfter: '≈ 10 sem.',
      total: '$2.240.000'
    }
  },
  adjustmentConfirmed: {
    title: 'Tu plan',
    headline: 'Listo, ajustamos tu plan',
    text: 'Esta semana no hay pago mínimo.',
    planTitle: 'Tu nuevo plan',
    minimum: 'Mínimo esta semana',
    minimumValue: '$0',
    total: 'Total a devolver',
    totalValue: '$2.240.000',
    review: 'Próxima revisión',
    reviewValue: 'En 7 días',
    action: 'Volver al inicio'
  },
  paidOff: {
    title: 'Mi Pulso',
    headline: 'Terminaste de pagar',
    text: 'Pagaste $2.240.000 con tus ventas.',
    progressLabel: '100 % pagado',
    history: 'Ganaste historial con Qubo.',
    chip: 'Nueva oferta',
    amount: 'Hasta $3.000.000',
    offerText: 'Ya puedes pedir un Pulso más grande.',
    action: 'Ver mi nueva oferta',
    later: 'Ahora no'
  },
  onboarding: {
    brand: 'Qubo',
    image: 'Imagen: Marta en su tienda cobrando con el celular',
    title: 'Cobra con QR y Bre-B',
    text: 'Cada venta que cobras con Qubo suma a tu historial.',
    benefits: [
      'Recibe pagos al instante.',
      'Mira tus ventas del día.',
      'Con el tiempo, accede a un Pulso.'
    ],
    action: 'Empezar'
  },
  charge: {
    title: 'Cobrar',
    mediumLabel: 'Medio de cobro',
    qr: 'QR',
    breB: 'Bre-B',
    qrBox: 'Código QR del comercio',
    qrBoxNote: '(imagen de ejemplo)',
    breBBox: 'Llave Bre-B del comercio',
    breBBoxNote: '(valor de ejemplo)',
    amountLabel: 'Monto (opcional)',
    amount: '$45.000',
    action: 'Compartir QR'
  },
  sales: {
    title: 'Ventas',
    todayLabel: 'Vendiste hoy',
    todayValue: '$312.000',
    weekLabel: 'Esta semana',
    pulsoLabel: 'Descontado para Pulso',
    pulsoValue: '$24.960',
    pulsoNote: 'El 8 % de lo que vendiste hoy y ayer',
    recent: 'Últimas ventas',
    items: [
      {
        title: 'Venta con QR',
        time: 'Hoy, 10:42 a. m.',
        amount: '$45.000',
        retention: 'Pulso −$3.600'
      },
      {
        title: 'Venta con Bre-B',
        time: 'Hoy, 9:15 a. m.',
        amount: '$28.000',
        retention: 'Pulso −$2.240'
      },
      {
        title: 'Venta con QR',
        time: 'Ayer, 6:30 p. m.',
        amount: '$62.500',
        retention: 'Pulso −$5.000'
      }
    ]
  },
  notifications: {
    title: 'Avisos',
    items: [
      {
        icon: 'credit',
        title: 'Tienes un Pulso preaprobado',
        text: 'Hasta $2.000.000 · Hoy',
        isNew: true
      },
      {
        icon: 'alert',
        title: 'Tus ventas bajaron esta semana',
        text: 'Mira cómo ajustar tu plan · Ayer',
        isNew: false
      },
      {
        icon: 'payment',
        title: 'Abono registrado',
        text: '$3.600 por una venta con QR · Hoy',
        isNew: false
      },
      {
        icon: 'shield',
        title: 'Tus datos están protegidos',
        text: 'Puedes apagar el uso de tus ventas cuando quieras',
        isNew: false
      }
    ],
    newLabel: 'Nuevo'
  },
  dashboard: {
    brand: 'Qubo',
    menu: ['Cartera Pulso', 'Día malo', 'Mora', 'Comercios'],
    title: 'Cartera Pulso',
    note: 'Valores de ejemplo',
    kpis: [
      { label: 'Créditos activos', value: '128', tone: 'normal' },
      { label: 'En modo día malo', value: '9', tone: 'alert' },
      { label: 'Mora mayor a 30 días', value: '3', tone: 'normal' }
    ],
    columns: ['Comercio', 'Pagado', 'Estado'],
    rows: [
      { name: 'Comercio 0142', paid: 62, status: 'Al día', tone: 'mint' },
      { name: 'Comercio 0087', paid: 35, status: 'Día malo', tone: 'amber' },
      { name: 'Comercio 0213', paid: 80, status: 'Al día', tone: 'mint' },
      { name: 'Comercio 0059', paid: 20, status: 'Mora', tone: 'error' }
    ]
  },
  player: {
    eyebrow: 'Reproductor',
    title: 'Así se mueve Pulso',
    intro:
      'El recorrido completo, paso a paso: el dedo muestra qué parte de la pantalla toca el comercio y a dónde lo lleva.',
    stepOf: 'Paso {current} de {total}',
    moments: {
      offer: 'Momento 1 · La oferta',
      badDay: 'Momento 2 · El día malo',
      close: 'Cierre del ciclo'
    },
    tapLabel: 'Toca',
    eventLabel: 'Pasa el tiempo',
    nextLabel: 'Sigue',
    endTitle: 'Fin del recorrido',
    endText:
      'El comercio vuelve al inicio con una oferta mayor. Empieza de nuevo para repetirlo.',
    pausedHint: 'En pausa. Dale play para ver el toque.',
    stateLabel: 'Saltar a un estado del inicio',
    controls: {
      play: 'Reproducir',
      pause: 'Pausar',
      previous: 'Paso anterior',
      next: 'Paso siguiente',
      restart: 'Empezar de nuevo',
      speed: 'Velocidad',
      zones: 'Zonas táctiles',
      timeline: 'Pasos del recorrido',
      group: 'Reproductor del prototipo'
    },
    speeds: [
      { value: 0.5, label: '0,5×' },
      { value: 1, label: '1×' },
      { value: 1.5, label: '1,5×' }
    ],
    events: {
      eligible: {
        title: 'Pasan 90 días cobrando con Qubo',
        text: 'El comercio cumple el tiempo y el inicio cambia: aparece su oferta preaprobada.'
      },
      salesDrop: {
        title: 'Pasan unas semanas y las ventas bajan',
        text: 'Qubo lo detecta antes de que haya mora: llega una alerta y el inicio muestra el aviso.'
      },
      paidOff: {
        title: 'El crédito llega al 100 %',
        text: 'El último abono cierra el ciclo: se celebra y se abre una oferta mayor.'
      }
    },
    hotspots: {
      'offer-open': {
        label: 'Ver mi oferta',
        effect: 'Abre el detalle de la oferta'
      },
      'ineligible-charge': {
        label: 'Cobrar ahora',
        effect: 'Abre Cobrar, donde se suman los días'
      },
      bell: { label: 'Campana', effect: 'Abre el centro de avisos' },
      back: { label: 'Volver', effect: 'Regresa a la pantalla anterior' },
      'tab-home': { label: 'Inicio', effect: 'Vuelve al inicio' },
      'tab-charge': {
        label: 'Cobrar',
        effect: 'Abre el cobro con QR o Bre-B'
      },
      'tab-sales': {
        label: 'Ventas',
        effect: 'Abre las ventas y lo que se descuenta para Pulso'
      },
      'tab-credit': {
        label: 'Pulso',
        effect: 'Abre el detalle del crédito'
      },
      'tab-profile': {
        label: 'Perfil',
        effect: 'Abre el perfil del comercio (fuera del prototipo)'
      },
      'amount-500': {
        label: '$500.000',
        effect: 'Cambia el monto y recalcula lo que devuelves'
      },
      'amount-1000': {
        label: '$1.000.000',
        effect: 'Cambia el monto y recalcula lo que devuelves'
      },
      'amount-2000': {
        label: '$2.000.000',
        effect: 'Cambia el monto y recalcula lo que devuelves'
      },
      'amount-minus': {
        label: 'Botón −',
        effect: 'Baja el monto $100.000'
      },
      'amount-plus': { label: 'Botón +', effect: 'Sube el monto $100.000' },
      'offer-continue': {
        label: 'Ver cómo se paga',
        effect: 'Lleva a Así se paga'
      },
      'day-good': {
        label: 'Día bueno',
        effect: 'Muestra una venta de $45.000 y su 8 %'
      },
      'day-bad': {
        label: 'Día malo',
        effect: 'Con una venta de $10.000 solo se retienen $800'
      },
      'how-continue': {
        label: 'Entendido, continuar',
        effect: 'Lleva al resumen y consentimiento'
      },
      'legal-toggle': {
        label: 'Tasa y condiciones legales',
        effect: 'Despliega la tasa y lo legal'
      },
      consent: {
        label: 'Autorizo a Qubo…',
        effect: 'Marca el consentimiento y activa Continuar'
      },
      'summary-continue': {
        label: 'Continuar',
        effect: 'Lleva a la verificación de identidad'
      },
      selfie: {
        label: 'Tomar selfie',
        effect: 'Verifica la identidad y desembolsa'
      },
      'verification-retry': {
        label: 'Intentar de nuevo',
        effect: 'Vuelve a la selfie guiada'
      },
      'disbursement-home': {
        label: 'Ir a mi inicio',
        effect: 'Vuelve al inicio, ya con el crédito activo'
      },
      'credit-card': {
        label: 'Tu Pulso',
        effect: 'Abre el detalle del crédito'
      },
      'alert-action': {
        label: 'Ver opciones',
        effect: 'Lleva a las opciones de ajuste'
      },
      'option-pause': {
        label: 'Pausar el mínimo',
        effect: 'Marca la opción y activa Confirmar'
      },
      'option-extend': {
        label: 'Extender el plazo',
        effect: 'Marca la opción y activa Confirmar'
      },
      'adjust-confirm': {
        label: 'Confirmar ajuste',
        effect: 'Lleva a la confirmación del nuevo plan'
      },
      'confirmed-home': {
        label: 'Volver al inicio',
        effect: 'Regresa al inicio con el plan ajustado'
      },
      'paid-off-action': {
        label: 'Ver mi nueva oferta',
        effect: 'Vuelve al inicio con una oferta mayor'
      },
      'paid-off-later': {
        label: 'Ahora no',
        effect: 'Vuelve al inicio sin pedirla'
      },
      'onboarding-start': { label: 'Empezar', effect: 'Lleva al inicio' },
      'charge-qr': {
        label: 'QR',
        effect: 'Muestra el código QR del comercio'
      },
      'charge-breb': { label: 'Bre-B', effect: 'Muestra la llave Bre-B' }
    }
  },
  board: {
    eyebrow: 'Prototipo · Qubo',
    title: 'Pantallas del prototipo',
    hint: 'Las 19 pantallas, una al lado de la otra y en orden de flujo. Todos los valores son ejemplos. Las imágenes son cajas grises con rótulo.',
    stateLabel: 'Estado',
    levels: {
      a: 'Nivel A · héroe',
      b: 'Nivel B',
      state: 'Estado',
      support: 'Apoyo'
    },
    groups: {
      journey: 'Reproductor',
      momentOne: 'Momento 1 · La oferta',
      momentTwo: 'Momento 2 · El día malo',
      support: 'Apoyo y vista interna'
    },
    groupNotes: {
      journey:
        'El recorrido completo en movimiento: dale play y mira qué toca el comercio en cada pantalla y a dónde lo lleva.',
      momentOne: 'De «no sabía que podía» a «ya tengo la plata».',
      momentTwo: 'De «me van a cobrar» a «el banco me cubrió».',
      support: 'Pantallas que sostienen el flujo.'
    },
    selector: {
      label: 'Estado del inicio',
      states: {
        ineligible: 'Sin oferta',
        offer: 'Con oferta',
        active: 'Crédito activo',
        alert: 'Con alerta'
      },
      restart: 'Volver al inicio'
    },
    zoom: {
      label: 'Tamaño',
      options: [
        { value: 1, label: '100 %' },
        { value: 0.75, label: '75 %' },
        { value: 0.5, label: '50 %' }
      ]
    },
    jump: {
      label: 'Ir a',
      journey: 'Reproductor',
      momentOne: 'Momento 1',
      momentTwo: 'Momento 2',
      support: 'Apoyo'
    }
  },
  screens: {
    ineligible: { title: 'No elegible todavía' },
    homeOffer: { title: 'Home del comercio' },
    offerDetail: { title: 'Detalle de la oferta' },
    howItPays: { title: 'Así se paga' },
    summary: { title: 'Resumen y consentimiento' },
    verification: { title: 'Verificación de identidad' },
    verificationError: { title: 'Error de verificación' },
    disbursement: { title: 'Desembolso' },
    homeActive: { title: 'Pulso en el home' },
    creditDetail: { title: 'Detalle del crédito' },
    homeAlert: { title: 'Alerta proactiva' },
    adjustmentOptions: { title: 'Opciones de ajuste' },
    adjustmentConfirmed: { title: 'Confirmación del ajuste' },
    paidOff: { title: 'Crédito pagado' },
    onboarding: { title: 'Onboarding del comercio' },
    charge: { title: 'Cobrar con QR o Bre-B' },
    sales: { title: 'Ventas y descuento de Pulso' },
    notifications: { title: 'Centro de avisos' },
    dashboard: { title: 'Vista interna de Qubo · escritorio' }
  }
} as const;
