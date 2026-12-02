export interface OrbitalNode {
  id: string;
  target: string;
  highlightKey?: string;
  label: string;
  shortDesc: string;
  icon: string;
  featured?: boolean;
}

export interface TransformationCard {
  id: string;
  target: string;
  icon: string;
  title: string;
  challenge: string;
  solution: string;
}

export interface LifecycleStage {
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
  icon: string;
  badge: string;
}

export interface FeatureCardItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
  tag: string;
  accent: 'blue' | 'orange' | 'emerald' | 'indigo';
}

export interface RolePortal {
  id: 'admin' | 'docente' | 'alumno';
  label: string;
  badge: string;
  headline: string;
  summary: string;
  icon: string;
  accentClass: string;
  bullets: string[];
  deviceNote: string;
}

export const POWERED_BY_LABEL = 'powered by XERTIC - Digitalización empresarial';

export const navSections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'desafio', label: 'El Desafío' },
  { id: 'conoce', label: 'Conoce SIAPP' },
  { id: 'academico', label: 'Académico' },
  { id: 'financiero', label: 'Finanzas & SUNAT' },
  { id: 'conectada', label: 'Portales' },
  { id: 'beneficios', label: 'Beneficios' },
  { id: 'contacto', label: 'Contacto' }
];

export const orbitalNodes: OrbitalNode[] = [
  {
    id: 'orb-academico',
    target: 'academico',
    label: 'Gestión Académica',
    shortDesc: 'Matrículas, grupos, notas y actas',
    icon: 'fa-light fa-graduation-cap'
  },
  {
    id: 'orb-aula',
    target: 'aula-virtual',
    label: 'Aula Virtual Propia',
    shortDesc: 'Lecciones, tareas y exámenes en línea',
    icon: 'fa-light fa-chalkboard-user'
  },
  {
    id: 'orb-conectada',
    target: 'conectada',
    label: 'Portales Conectados',
    shortDesc: 'Admin, Docentes y Estudiantes',
    icon: 'fa-light fa-users-class',
    featured: true
  },
  {
    id: 'orb-financiero',
    target: 'financiero',
    label: 'Tesorería y Pagos',
    shortDesc: 'Cajas, cuotas, tarjeta y Yape',
    icon: 'fa-light fa-cash-register'
  },
  {
    id: 'orb-sunat',
    target: 'sunat',
    label: 'Facturación SUNAT',
    shortDesc: 'Boletas, facturas, XML y QR',
    icon: 'fa-light fa-file-invoice-dollar'
  }
];

export const heroTrustPillars = [
  {
    icon: 'fa-light fa-rocket-launch',
    title: 'Solución Todo en Uno',
    desc: 'Académico, Aula Virtual y Finanzas integrados.'
  },
  {
    icon: 'fa-light fa-clock',
    title: 'Ahorro de Tiempo Real',
    desc: 'Elimina tareas manuales y hojas de cálculo.'
  },
  {
    icon: 'fa-light fa-chart-line-up',
    title: 'Control Directivo',
    desc: 'Reportes claros para decidir con precisión.'
  },
  {
    icon: 'fa-light fa-shield-check',
    title: 'Seguro y Escalable',
    desc: 'Multi-sede, permisos por rol y backups diarios.'
  }
];

export const transformationCards: TransformationCard[] = [
  {
    id: 'tr-datos',
    target: 'conoce',
    icon: 'fa-light fa-database',
    title: 'INFORMACIÓN CENTRALIZADA',
    challenge: '¿Datos dispersos en archivos y áreas?',
    solution: 'Unifica expedientes, matrículas, asistencias y pagos en una sola plataforma 100% web.'
  },
  {
    id: 'tr-procesos',
    target: 'academico',
    icon: 'fa-light fa-gears',
    title: 'PROCESOS AUTOMATIZADOS',
    challenge: '¿Horas perdidas en trámites manuales?',
    solution: 'Agiliza matrículas, cronogramas, exámenes en línea, actas oficiales y certificados.'
  },
  {
    id: 'tr-cobranzas',
    target: 'financiero',
    icon: 'fa-light fa-credit-card',
    title: 'COBRANZAS Y SUNAT',
    challenge: '¿Dificultad al controlar cuotas y cajas?',
    solution: 'Cobra con tarjeta o Yape, valida vouchers, cuadra cajas por sede y emite a SUNAT al instante.'
  },
  {
    id: 'tr-seguimiento',
    target: 'conectada',
    icon: 'fa-light fa-chart-pie-simple',
    title: 'SEGUIMIENTO EN VIVO',
    challenge: '¿Falta de visibilidad académica y directiva?',
    solution: 'Monitorea asistencias, carga de notas, morosidad y retención con alertas e informes claros.'
  }
];

export const lifecycleStages: LifecycleStage[] = [
  {
    step: '01',
    title: 'Admisión y Matrícula',
    shortDesc: 'Ficha integral y prerrequisitos',
    detail: 'Registra estudiantes con ficha completa y fotografía, y ejecuta matrículas individuales o masivas validando automáticamente los prerrequisitos académicos.',
    icon: 'fa-light fa-user-plus',
    badge: 'Inicio sin errores'
  },
  {
    step: '02',
    title: 'Grupos y Horarios',
    shortDesc: 'Planes, turnos y carga docente',
    detail: 'Configura programas, planes curriculares por créditos y horas, secciones por turno y horarios con detección inteligente de conflictos.',
    icon: 'fa-light fa-calendar-range',
    badge: 'Control curricular'
  },
  {
    step: '03',
    title: 'Aula Virtual y Notas',
    shortDesc: 'Lecciones, tareas y exámenes',
    detail: 'Publica lecciones, recibe tareas y toma exámenes en línea con calificación al instante, sincronizados con esquemas de notas por pesos o equitativos por programa.',
    icon: 'fa-light fa-chalkboard-user',
    badge: 'Aula Virtual Propia'
  },
  {
    step: '04',
    title: 'Cobranzas y SUNAT',
    shortDesc: 'Cuotas, pasarela y comprobantes',
    detail: 'Genera cronogramas desde plantillas de pago, recibe pagos en línea con tarjeta o Yape, valida vouchers y emite comprobantes electrónicos directos a SUNAT.',
    icon: 'fa-light fa-cash-register',
    badge: 'Recaudación ágil'
  },
  {
    step: '05',
    title: 'Certificación y Egreso',
    shortDesc: 'Certificados y bolsa laboral',
    detail: 'Emite certificados y constancias con firma electrónica y código de validación, y mantén contacto con tus egresados mediante seguimiento laboral y bolsa de trabajo.',
    icon: 'fa-light fa-award',
    badge: 'Ciclo completo'
  }
];

export const institutionsList = [
  {
    icon: 'fa-light fa-building-columns',
    title: 'Institutos Superiores (IEST / IESP)',
    desc: 'Gestión por carreras, planes de estudio por créditos y horas, actas oficiales y seguimiento de egresados.',
    accent: 'bg-[#001F48] text-white'
  },
  {
    icon: 'fa-light fa-screwdriver-wrench',
    title: 'CETPROs y Centros de Formación',
    desc: 'Control de módulos ocupacionales, cursos de extensión, horarios flexibles y emisión rápida de certificados.',
    accent: 'bg-[#1D63D6] text-white'
  },
  {
    icon: 'fa-light fa-school',
    title: 'Escuelas, Academias y Colegios',
    desc: 'Matrículas ágiles, control de asistencia diario, aula virtual propia y comunicación directa.',
    accent: 'bg-[#FF7300] text-white'
  },
  {
    icon: 'fa-light fa-sitemap',
    title: 'Universidades y Redes Multi-sede',
    desc: 'Operación centralizada con control por sede, roles diferenciados y reportes ejecutivos consolidados.',
    accent: 'bg-emerald-600 text-white'
  }
];

export const academicFeatures: FeatureCardItem[] = [
  {
    id: 'acad-matriculas',
    icon: 'fa-light fa-id-card',
    title: 'Matrículas y Gestión de Alumnos',
    desc: 'Matrícula individual o masiva con control automático de prerrequisitos y expediente completo del estudiante.',
    tag: 'Prerrequisitos automáticos',
    accent: 'blue'
  },
  {
    id: 'acad-grupos',
    icon: 'fa-light fa-users-rectangle',
    title: 'Grupos, Planes y Horarios',
    desc: 'Organiza programas, planes curriculares por créditos y horas, turnos, secciones y horarios sin cruces.',
    tag: 'Detección de conflictos',
    accent: 'indigo'
  },
  {
    id: 'acad-asistencia',
    icon: 'fa-light fa-fingerprint',
    title: 'Asistencia de Alumnos y Docentes',
    desc: 'Control por aula, ingreso en puerta con carnet de código de barras/QR o biométrico y alertas de riesgo de retiro.',
    tag: 'Aula · Puerta QR · Biométrico',
    accent: 'orange'
  },
  {
    id: 'acad-notas',
    icon: 'fa-light fa-sliders',
    title: 'Registro y Seguimiento de Notas',
    desc: 'Evalúa por pesos ponderados o promedio equitativo diferenciado por programa, con actas oficiales y subsanaciones.',
    tag: 'Configurable por programa',
    accent: 'emerald'
  },
  {
    id: 'acad-historial',
    icon: 'fa-light fa-clock-rotate-left',
    title: 'Historial y Récord Académico',
    desc: 'Consulta al instante la trayectoria completa del estudiante, rankings de rendimiento y cuadros de mérito.',
    tag: 'Rankings y mérito',
    accent: 'blue'
  },
  {
    id: 'acad-certificados',
    icon: 'fa-light fa-certificate',
    title: 'Certificados, Reportes y Egresados',
    desc: 'Emite certificados y constancias con firma electrónica, código de validación y sellos de agua, más bolsa laboral.',
    tag: 'Firma electrónica y QR',
    accent: 'orange'
  }
];

export const financialFeatures: FeatureCardItem[] = [
  {
    id: 'fin-cajas',
    icon: 'fa-light fa-cash-register',
    title: 'Gestión Multi-sede de Cajas',
    desc: 'Apertura, movimientos, cierres y arqueos diarios por cajero y sucursal con trazabilidad auditable.',
    tag: 'Arqueo diario exacto',
    accent: 'emerald'
  },
  {
    id: 'fin-tesoreria',
    icon: 'fa-light fa-landmark',
    title: 'Tesorería y Tasas Educativas',
    desc: 'Centraliza matrículas, pensiones, trámites, becas, descuentos y reglas de mora actualizadas.',
    tag: 'Becas, descuentos y moras',
    accent: 'blue'
  },
  {
    id: 'fin-plantillas',
    icon: 'fa-light fa-table-list',
    title: 'Plantillas de Pago y Cuotas',
    desc: 'Genera cronogramas automáticos de cuotas vinculados a cada programa, ciclo y grupo al matricular.',
    tag: 'Cronogramas automáticos',
    accent: 'orange'
  },
  {
    id: 'fin-ingresos',
    icon: 'fa-light fa-chart-mixed',
    title: 'Control de Ingresos y Egresos',
    desc: 'Supervisa la recaudación real frente a la proyectada, rendición de gastos, bancos y centros de costo.',
    tag: 'Proyección vs. real',
    accent: 'indigo'
  },
  {
    id: 'fin-medios',
    icon: 'fa-light fa-receipt',
    title: 'Comprobantes y Medios de Pago',
    desc: 'Acepta pagos en ventanilla, bancos, tarjeta y Yape, además de subida de vouchers con validación ágil.',
    tag: 'Tarjeta · Yape · Bancos',
    accent: 'emerald'
  },
  {
    id: 'fin-obligaciones',
    icon: 'fa-light fa-bell-on',
    title: 'Obligaciones y Recordatorios',
    desc: 'Identifica morosidad por sede o carrera, envía recordatorios por correo y exporta reportes contables.',
    tag: 'Alertas por correo',
    accent: 'blue'
  }
];

export const rolePortals: RolePortal[] = [
  {
    id: 'admin',
    label: 'Administradores',
    badge: 'Dirección y Gestión Multi-sede',
    headline: 'Control centralizado con navegación intuitiva y permisos granulares',
    summary: 'Gestiona todas las sedes, programas, matrículas, cajas, facturación SUNAT y reportes ejecutivos desde una interfaz Ribbon rápida y segura.',
    icon: 'fa-light fa-user-shield',
    accentClass: 'from-[#001F48] to-[#013267]',
    bullets: [
      'Control integral de sedes, programas, grupos, horarios y matrículas.',
      'Seguridad por roles, perfiles de usuario y permisos por terminal.',
      'Bandeja de trámites, supervisión académica y reportes exportables en un clic.'
    ],
    deviceNote: 'Vista real del panel administrativo de SIAPP'
  },
  {
    id: 'docente',
    label: 'Docentes',
    badge: 'Portal Docente Web y Móvil',
    headline: 'Menos papeleo y más tiempo para enseñar y acompañar al estudiante',
    summary: 'Los docentes visualizan su agenda diaria, registran asistencia, cargan notas y gestionan el aula virtual desde su computadora o smartphone.',
    icon: 'fa-light fa-chalkboard-user',
    accentClass: 'from-[#1D63D6] to-[#4F46E5]',
    bullets: [
      'Agenda diaria de clases, disponibilidad horaria y registro ágil de asistencia.',
      'Carga de calificaciones adaptada al sistema evaluativo de cada programa.',
      'Aula Virtual propia: publica lecciones, revisa tareas, exámenes y foros.'
    ],
    deviceNote: 'Captura real del Portal Docente en smartphone'
  },
  {
    id: 'alumno',
    label: 'Estudiantes',
    badge: 'Portal Estudiante 24/7',
    headline: 'Una experiencia moderna que eleva la satisfacción estudiantil',
    summary: 'Cada alumno consulta sus cursos, notas, asistencias, horarios, estado de cuenta y paga sus cuotas en línea sin hacer colas.',
    icon: 'fa-light fa-user-graduate',
    accentClass: 'from-[#FF7300] to-[#F95716]',
    bullets: [
      'Acceso inmediato a cursos, lecciones, entrega de tareas y exámenes en línea.',
      'Consulta en tiempo real de horarios, notas, asistencias y récord académico.',
      'Estado de cuenta, pago con tarjeta o Yape, subida de vouchers, trámites y bolsa laboral.'
    ],
    deviceNote: 'Portal estudiantil responsivo accesible desde cualquier navegador'
  }
];

export const executiveBenefits = [
  {
    num: '01',
    icon: 'fa-light fa-database',
    title: 'Centralización total de la información',
    desc: 'Reúne expedientes, matrículas, notas, aula virtual y cobranzas en una sola fuente oficial y confiable.'
  },
  {
    num: '02',
    icon: 'fa-light fa-shield-check',
    title: 'Mayor control institucional',
    desc: 'Permisos granulares por perfil, reglas académicas automatizadas y trazabilidad en cada movimiento.'
  },
  {
    num: '03',
    icon: 'fa-light fa-bolt',
    title: 'Reducción de tareas repetitivas',
    desc: 'Automatiza cronogramas, calificación de exámenes en línea, boletas SUNAT, actas y certificados.'
  },
  {
    num: '04',
    icon: 'fa-light fa-radar',
    title: 'Seguimiento académico y financiero',
    desc: 'Detecta oportunamente inasistencias, riesgo de retiro y cuotas vencidas con alertas claras.'
  },
  {
    num: '05',
    icon: 'fa-light fa-chart-pie',
    title: 'Información para decidir mejor',
    desc: 'Reportes gerenciales de matrículas, recaudación, morosidad y rendimiento listos para exportar.'
  },
  {
    num: '06',
    icon: 'fa-light fa-cloud-check',
    title: 'Continuidad, respaldo y escalabilidad',
    desc: 'Copias de seguridad diarias automatizadas, modalidad Nube u On-Premise que crece con tu institución.'
  }
];

export const supportChannels = [
  {
    icon: 'fa-light fa-phone-volume',
    title: 'Llamadas Directas',
    desc: 'Comunicación inmediata con especialistas para resolver consultas prioritarias.',
    accent: 'text-blue-300 bg-blue-500/20'
  },
  {
    icon: 'fa-brands fa-whatsapp',
    title: 'WhatsApp Técnico',
    desc: 'Canal ágil para enviar dudas o capturas y recibir orientación rápida.',
    accent: 'text-emerald-300 bg-emerald-500/20'
  },
  {
    icon: 'fa-light fa-book-open-cover',
    title: 'Ayuda en Línea',
    desc: 'Guías paso a paso, manuales y recursos disponibles en todo momento.',
    accent: 'text-sky-300 bg-sky-500/20'
  },
  {
    icon: 'fa-light fa-laptop-arrow-down',
    title: 'Asistencia Remota',
    desc: 'Conexión segura directa en tu pantalla para configurar y asistir al equipo.',
    accent: 'text-orange-300 bg-orange-500/20'
  }
];
