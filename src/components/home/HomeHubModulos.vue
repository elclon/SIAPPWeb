<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

interface HubModule {
  id: string;
  shortTitle: string;
  title: string;
  tag: string;
  icon: string;
  iconBg: string;
  description: string;
  bullets: string[];
  linkHash: string;
}

const hubModules: HubModule[] = [
  {
    id: 'academico',
    shortTitle: 'Gestión Académica',
    title: 'Gestión Académica y Evaluación por Programa',
    tag: 'Flexible por programa',
    icon: 'fa-light fa-graduation-cap',
    iconBg: 'bg-blue-50 text-[#1D63D6] border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-400 dark:border-blue-800',
    description:
      'Administra planes curriculares, matrículas con prerrequisitos automáticos, horarios sin cruces y esquemas de notas por pesos ponderados o de forma equitativa diferenciados por cada programa de estudios.',
    bullets: [
      'Notas por pesos ponderados o promedio equitativo diferenciado por programa.',
      'Matrícula individual y masiva con validación automática de prerrequisitos.',
      'Horarios por docente, aula y turno con detección de conflictos.',
      'Actas oficiales consolidadas, subsanaciones y récord académico.'
    ],
    linkHash: '/modulos#academico'
  },
  {
    id: 'aula-virtual',
    shortTitle: 'Aula Virtual Propia',
    title: 'Aula Virtual Propia: Lecciones, Tareas y Exámenes',
    tag: '100% Nativa',
    icon: 'fa-light fa-chalkboard-user',
    iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-200/80 dark:bg-cyan-950/60 dark:text-cyan-400 dark:border-cyan-800',
    description:
      'Sin depender de plataformas externas: aula virtual integrada directamente al registro de notas para publicar lecciones, recibir tareas y tomar exámenes en línea con calificación automática al instante.',
    bullets: [
      'Lecciones organizadas por unidades con materiales multimedia y recursos.',
      'Asignación y entrega de tareas con control de fechas límite y revisión.',
      'Exámenes en línea configurables con calificación automática al instante.',
      'Sincronización directa de calificaciones con el esquema de notas del programa.'
    ],
    linkHash: '/modulos#aula-virtual'
  },
  {
    id: 'financiero',
    shortTitle: 'Tesorería & Pagos',
    title: 'Pasarela Tarjeta/Yape, Vouchers y Recordatorios',
    tag: 'Recaudación 24/7',
    icon: 'fa-light fa-cash-register',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800',
    description:
      'Optimiza la recaudación institucional con cobranzas en línea mediante pasarela (tarjeta o Yape), subida de comprobantes de pago por alumnos y recordatorios de pago enviados por correo electrónico.',
    bullets: [
      'Cobranzas en línea con tarjeta de crédito/débito o Yape desde el portal.',
      'Subida de comprobantes de pago (vouchers) con bandeja rápida de validación.',
      'Recordatorios de pago automatizados a alumnos a través de correos electrónicos.',
      'Cajas diarias multi-sede, arqueos por cajero y plantillas de cronogramas.'
    ],
    linkHash: '/modulos#tesoreria'
  },
  {
    id: 'sunat',
    shortTitle: 'Facturación SUNAT',
    title: 'Facturación Electrónica Directa a SUNAT',
    tag: 'XML · CDR · QR',
    icon: 'fa-light fa-file-invoice-dollar',
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-400 dark:border-indigo-800',
    description:
      'Emite boletas, facturas y notas de crédito electrónicas desde la misma pantalla de caja o tras confirmarse un pago en línea, con XML firmado, CDR y PDF con código QR enviados al instante.',
    bullets: [
      'Emisión directa a Web Services de SUNAT u OSE en menos de 2 segundos.',
      'Boletas, facturas, notas de crédito y débito con representación impresa QR.',
      'Retransmisión automática ante contingencias o cortes de conectividad.',
      'Envío automático del comprobante electrónico al correo del estudiante.'
    ],
    linkHash: '/modulos#sunat'
  },
  {
    id: 'carnetizacion',
    shortTitle: 'Carnets & Asistencia',
    title: 'Carnetización Institucional y Control de Asistencia',
    tag: 'QR · Barras · Biométrico',
    icon: 'fa-light fa-id-card',
    iconBg: 'bg-purple-50 text-purple-600 border-purple-200/80 dark:bg-purple-950/60 dark:text-purple-400 dark:border-purple-800',
    description:
      'Diseña e imprime carnets estudiantiles y docentes con fotografía y código de barras/QR compatibles con lectores ópticos, integrado al control de asistencia en puerta, aula y relojes biométricos.',
    bullets: [
      'Impresión masiva de carnets con logo, fotografía y código de barras o QR.',
      'Lectura rápida en puerta con validación de matrícula y estado de pago.',
      'Control de asistencia por aula desde el portal docente y reloj biométrico.',
      'Alertas tempranas por acumulación de inasistencias y riesgo de retiro.'
    ],
    linkHash: '/modulos#carnetizacion'
  },
  {
    id: 'reportes',
    shortTitle: 'Reportes & Certificados',
    title: 'Certificados Digitales y Reportes Gerenciales',
    tag: 'Firma y QR',
    icon: 'fa-light fa-chart-pie-simple',
    iconBg: 'bg-orange-50 text-[#FF7300] border-orange-200/80 dark:bg-orange-950/60 dark:text-orange-400 dark:border-orange-800',
    description:
      'Decisiones directivas basadas en datos reales: proyección vs. recaudado, morosidad, rankings de rendimiento y emisión de certificados oficiales con firma electrónica y código QR de validación.',
    bullets: [
      'Certificados y constancias con firma electrónica, QR y sellos de agua.',
      'Informes ejecutivos de matrículas, retención, morosidad e ingresos.',
      'Exportación en un clic a PDF, Excel y formatos ministeriales.',
      'Bolsa de trabajo y seguimiento de egresados para licenciamiento.'
    ],
    linkHash: '/modulos#reportes'
  }
];

const activeId = ref<string>('academico');
const activeModule = computed(
  () => hubModules.find((m) => m.id === activeId.value) ?? hubModules[0]
);

// Simulador interactivo 1: Notas por pesos vs equitativo por programa
const gradingMode = ref<'pesos' | 'equitativo'>('pesos');
const sampleScores = { practica: 16, parcial: 18, final: 14 };
const computedAverage = computed(() => {
  if (gradingMode.value === 'pesos') {
    // 20% práctica + 30% parcial + 50% final
    return (sampleScores.practica * 0.2 + sampleScores.parcial * 0.3 + sampleScores.final * 0.5).toFixed(1);
  }
  return ((sampleScores.practica + sampleScores.parcial + sampleScores.final) / 3).toFixed(1);
});

// Simulador interactivo 2: Mini-examen Aula Virtual con calificación al instante
const selectedQuizOption = ref<number | null>(1);
const quizOptions = [
  { id: 0, text: 'Se califica manualmente al finalizar el ciclo', correct: false },
  { id: 1, text: 'Calificación automática al instante sincronizada a notas', correct: true },
  { id: 2, text: 'Requiere instalar una plataforma externa de pago', correct: false }
];

// Simulador interactivo 3: Pestañas de Tesorería
const financeTab = ref<'pasarela' | 'vouchers' | 'recordatorios'>('pasarela');

function handleExternalSelect(e: Event) {
  const custom = e as CustomEvent<{ id?: string }>;
  const incoming = custom.detail?.id;
  if (!incoming) return;
  if (hubModules.some((m) => m.id === incoming)) {
    activeId.value = incoming;
  }
}

onMounted(() => {
  window.addEventListener('siapp:select-module', handleExternalSelect);
});

onUnmounted(() => {
  window.removeEventListener('siapp:select-module', handleExternalSelect);
});
</script>

<template>
  <section
    id="hub-modulos"
    data-no-reveal
    class="py-18 sm:py-24 siapp-studio-bg relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
  >
    <div class="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#1D63D6]/10 blur-3xl"></div>
    <div class="pointer-events-none absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#FF7300]/8 blur-3xl"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <!-- ENCABEZADO -->
      <div class="text-center max-w-3xl mx-auto space-y-3">
        <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 dark:bg-slate-900 border border-blue-200/80 dark:border-blue-800/70 text-xs font-bold uppercase tracking-widest text-[#1D63D6] dark:text-blue-400 shadow-xs">
          <i class="fa-light fa-microchip"></i>
          <span>Arquitectura Modular Conectada</span>
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
          Todos tus módulos conectados en <span class="text-[#1D63D6] dark:text-blue-400">un solo núcleo</span>
        </h2>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Explora cada área del sistema haciendo clic en los nodos del circuito. Prueba en vivo cómo SIAPP gestiona evaluaciones por programa, aula virtual y cobranzas en línea.
        </p>
      </div>

      <!-- =================================================================
           HUB CIRCUITO INTERACTIVO (Inspirado en Imagen 1 - Innoture Solutions)
           ================================================================= -->
      <div class="relative rounded-3xl p-5 sm:p-8 lg:p-10 bg-gradient-to-b from-[#EAF3FF]/90 via-white/95 to-[#EBF3FF]/90 dark:from-[#0A1833]/90 dark:via-[#0B1730]/95 dark:to-[#09142B]/90 border border-blue-200/80 dark:border-blue-900/60 shadow-xl shadow-blue-950/5">
        <!-- SVG Líneas de Circuito Radiando del Núcleo (Desktop) -->
        <svg
          class="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="none"
        >
          <!-- Conexiones izquierda hacia centro -->
          <path d="M 270 95 L 405 95 L 445 175 L 510 175" :stroke="activeId === 'academico' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'academico' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />
          <path d="M 270 210 L 500 210" :stroke="activeId === 'aula-virtual' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'aula-virtual' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />
          <path d="M 270 325 L 405 325 L 445 245 L 510 245" :stroke="activeId === 'financiero' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'financiero' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />

          <!-- Conexiones derecha hacia centro -->
          <path d="M 930 95 L 795 95 L 755 175 L 690 175" :stroke="activeId === 'sunat' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'sunat' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />
          <path d="M 930 210 L 700 210" :stroke="activeId === 'carnetizacion' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'carnetizacion' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />
          <path d="M 930 325 L 795 325 L 755 245 L 690 245" :stroke="activeId === 'reportes' ? '#FF7300' : '#2563EB'" :stroke-width="activeId === 'reportes' ? 3 : 1.8" stroke-opacity="0.7" class="siapp-circuit-animated" />

          <!-- Puntos luminosos terminales en el núcleo -->
          <circle cx="510" cy="175" r="4.5" fill="#3B82F6" />
          <circle cx="500" cy="210" r="4.5" fill="#3B82F6" />
          <circle cx="510" cy="245" r="4.5" fill="#3B82F6" />
          <circle cx="690" cy="175" r="4.5" fill="#3B82F6" />
          <circle cx="700" cy="210" r="4.5" fill="#3B82F6" />
          <circle cx="690" cy="245" r="4.5" fill="#3B82F6" />
        </svg>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-4 items-center">
          <!-- Columna Izquierda: 3 Nodos Interactivos -->
          <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
            <button
              v-for="mod in hubModules.slice(0, 3)"
              :key="mod.id"
              type="button"
              @click="activeId = mod.id"
              :class="[
                'w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 cursor-pointer',
                activeId === mod.id
                  ? 'bg-[#001F48] text-white border-[#1D63D6] shadow-xl shadow-blue-900/25 scale-[1.02]'
                  : 'bg-white/95 dark:bg-slate-900/90 text-[#001F48] dark:text-white border-slate-200/90 dark:border-slate-700 hover:border-[#1D63D6] hover:shadow-md'
              ]"
            >
              <div
                :class="[
                  'w-11 h-11 rounded-xl border flex items-center justify-center text-xl shrink-0 transition-colors',
                  activeId === mod.id ? 'bg-[#FF7300] text-white border-orange-400/50 shadow-md' : mod.iconBg
                ]"
              >
                <i :class="mod.icon"></i>
              </div>
              <div class="min-w-0 flex-1">
                <div class="text-xs sm:text-sm font-extrabold font-heading leading-tight">{{ mod.shortTitle }}</div>
                <div :class="activeId === mod.id ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'" class="text-[11px] font-semibold mt-0.5 truncate">
                  {{ mod.tag }}
                </div>
              </div>
              <i
                :class="[
                  'fa-light fa-chevron-right text-xs shrink-0 transition-transform',
                  activeId === mod.id ? 'text-[#FF9238] translate-x-0.5' : 'text-slate-400'
                ]"
              ></i>
            </button>
          </div>

          <!-- Centro: Núcleo Laptop Brillante SIAPP (Innoture Core) -->
          <div class="lg:col-span-4 flex flex-col items-center justify-center py-2">
            <div class="relative w-full max-w-[290px]">
              <div class="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-[#1D63D6]/30 via-cyan-400/20 to-[#FF7300]/20 rounded-full blur-2xl"></div>
              <div class="relative siapp-laptop-lid">
                <div class="rounded-lg bg-gradient-to-br from-[#020E26] via-[#001F48] to-[#0A357A] p-5 text-center text-white relative overflow-hidden">
                  <div class="pointer-events-none absolute inset-0 siapp-dots-light opacity-25"></div>
                  <transition name="siapp-panel-morph" mode="out-in">
                    <div :key="activeModule.id" class="relative z-10 flex flex-col items-center space-y-2.5">
                      <div class="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-400/40 shadow-[0_0_28px_rgba(37,99,235,0.55)] flex items-center justify-center text-3xl text-cyan-300">
                        <i :class="activeModule.icon"></i>
                      </div>
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF9238]">SIAPP CORE</span>
                        <div class="text-base font-extrabold font-heading leading-tight mt-0.5">
                          {{ activeModule.shortTitle }}
                        </div>
                      </div>
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Módulo Activo · 100% Web
                      </span>
                    </div>
                  </transition>
                </div>
              </div>
              <div class="siapp-laptop-base"></div>
            </div>
          </div>

          <!-- Columna Derecha: 3 Nodos Interactivos -->
          <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
            <button
              v-for="mod in hubModules.slice(3, 6)"
              :key="mod.id"
              type="button"
              @click="activeId = mod.id"
              :class="[
                'w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 cursor-pointer',
                activeId === mod.id
                  ? 'bg-[#001F48] text-white border-[#1D63D6] shadow-xl shadow-blue-900/25 scale-[1.02]'
                  : 'bg-white/95 dark:bg-slate-900/90 text-[#001F48] dark:text-white border-slate-200/90 dark:border-slate-700 hover:border-[#1D63D6] hover:shadow-md'
              ]"
            >
              <div
                :class="[
                  'w-11 h-11 rounded-xl border flex items-center justify-center text-xl shrink-0 transition-colors',
                  activeId === mod.id ? 'bg-[#FF7300] text-white border-orange-400/50 shadow-md' : mod.iconBg
                ]"
              >
                <i :class="mod.icon"></i>
              </div>
              <div class="min-w-0 flex-1">
                <div class="text-xs sm:text-sm font-extrabold font-heading leading-tight">{{ mod.shortTitle }}</div>
                <div :class="activeId === mod.id ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'" class="text-[11px] font-semibold mt-0.5 truncate">
                  {{ mod.tag }}
                </div>
              </div>
              <i
                :class="[
                  'fa-light fa-chevron-right text-xs shrink-0 transition-transform',
                  activeId === mod.id ? 'text-[#FF9238] translate-x-0.5' : 'text-slate-400'
                ]"
              ></i>
            </button>
          </div>
        </div>
      </div>

      <!-- =================================================================
           PANEL INTERACTIVO DE DETALLE Y SIMULADOR EN VIVO DEL MÓDULO ACTIVO
           ================================================================= -->
      <transition name="siapp-panel-morph" mode="out-in">
        <div
          :key="activeModule.id"
          class="siapp-studio-card rounded-3xl overflow-hidden"
        >
          <div class="bg-[#001F48] text-white px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 text-xs sm:text-sm font-bold font-heading">
              <i :class="[activeModule.icon, 'text-[#FF9238] text-base']"></i>
              <span>{{ activeModule.title }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-blue-100 text-[10px] font-bold">
                {{ activeModule.tag }}
              </span>
              <a
                :href="activeModule.linkHash"
                class="px-3 py-1 rounded-full bg-[#FF7300] hover:bg-[#E66200] text-white text-[11px] font-bold transition-colors inline-flex items-center gap-1"
              >
                <span>Ver ficha completa</span>
                <i class="fa-light fa-arrow-right text-[10px]"></i>
              </a>
            </div>
          </div>

          <div class="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Izquierda: Descripción + Bullets -->
            <div class="lg:col-span-6 space-y-4">
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ activeModule.description }}
              </p>

              <ul class="space-y-2.5">
                <li
                  v-for="bullet in activeModule.bullets"
                  :key="bullet"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <span class="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px] mt-0.5 shrink-0">
                    <i class="fa-solid fa-check"></i>
                  </span>
                  <span>{{ bullet }}</span>
                </li>
              </ul>

              <div class="pt-2 flex flex-wrap gap-3">
                <a
                  href="/contacto"
                  class="px-5 py-2.5 rounded-full bg-[#001F48] hover:bg-[#1D63D6] text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2"
                >
                  <span>Solicitar demo de este módulo</span>
                  <i class="fa-light fa-arrow-right text-xs"></i>
                </a>
                <a
                  href="/modulos"
                  class="px-5 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 text-[#001F48] dark:text-slate-200 hover:border-[#1D63D6] text-xs sm:text-sm font-bold transition-colors"
                >
                  Ver todos los módulos
                </a>
              </div>
            </div>

            <!-- Derecha: Simulador Interactivo Específico por Módulo -->
            <div class="lg:col-span-6">
              <!-- 1. SIMULADOR NOTAS POR PESOS VS EQUITATIVO -->
              <div
                v-if="activeModule.id === 'academico'"
                class="rounded-2xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 p-5 space-y-4"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF7300]">Prueba Interactiva</span>
                    <h4 class="text-sm font-extrabold text-[#001F48] dark:text-white font-heading">
                      Configuración de Notas por Programa
                    </h4>
                  </div>
                  <div class="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      @click="gradingMode = 'pesos'"
                      :class="[
                        'px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer',
                        gradingMode === 'pesos' ? 'bg-[#001F48] text-white' : 'text-slate-500 hover:text-[#001F48] dark:hover:text-white'
                      ]"
                    >
                      Por Pesos
                    </button>
                    <button
                      type="button"
                      @click="gradingMode = 'equitativo'"
                      :class="[
                        'px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer',
                        gradingMode === 'equitativo' ? 'bg-[#1D63D6] text-white' : 'text-slate-500 hover:text-[#001F48] dark:hover:text-white'
                      ]"
                    >
                      Equitativo
                    </button>
                  </div>
                </div>

                <div class="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
                  <span>
                    <strong class="text-[#001F48] dark:text-white">
                      {{ gradingMode === 'pesos' ? 'Programa A · Enfermería Técnica' : 'Programa B · Curso de Extensión' }}
                    </strong>
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 dark:bg-blue-950 text-[#1D63D6] dark:text-blue-300">
                    {{ gradingMode === 'pesos' ? 'Ponderado (20% / 30% / 50%)' : 'Promedio Equitativo (Igual peso)' }}
                  </span>
                </div>

                <div class="grid grid-cols-3 gap-2.5 text-center">
                  <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700">
                    <div class="text-[10px] font-semibold text-slate-500">Prácticas</div>
                    <div class="text-lg font-extrabold text-[#001F48] dark:text-white font-heading">{{ sampleScores.practica }}</div>
                    <div class="text-[10px] font-bold text-[#1D63D6] dark:text-blue-400">
                      {{ gradingMode === 'pesos' ? 'Peso 20%' : 'Peso 33.3%' }}
                    </div>
                  </div>
                  <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700">
                    <div class="text-[10px] font-semibold text-slate-500">Ex. Parcial</div>
                    <div class="text-lg font-extrabold text-[#001F48] dark:text-white font-heading">{{ sampleScores.parcial }}</div>
                    <div class="text-[10px] font-bold text-[#1D63D6] dark:text-blue-400">
                      {{ gradingMode === 'pesos' ? 'Peso 30%' : 'Peso 33.3%' }}
                    </div>
                  </div>
                  <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-700">
                    <div class="text-[10px] font-semibold text-slate-500">Ex. Final</div>
                    <div class="text-lg font-extrabold text-[#001F48] dark:text-white font-heading">{{ sampleScores.final }}</div>
                    <div class="text-[10px] font-bold text-[#FF7300]">
                      {{ gradingMode === 'pesos' ? 'Peso 50%' : 'Peso 33.3%' }}
                    </div>
                  </div>
                </div>

                <div class="rounded-xl bg-gradient-to-r from-[#001F48] to-[#1D63D6] text-white p-3.5 flex items-center justify-between">
                  <div>
                    <div class="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Promedio Final Calculado</div>
                    <div class="text-xs text-white/90">Cálculo automático según reglamento del programa</div>
                  </div>
                  <div class="text-2xl font-extrabold font-heading text-[#FF9238]">
                    {{ computedAverage }}
                  </div>
                </div>
              </div>

              <!-- 2. SIMULADOR EXAMEN EN LÍNEA AULA VIRTUAL -->
              <div
                v-else-if="activeModule.id === 'aula-virtual'"
                class="rounded-2xl bg-gradient-to-br from-[#001F48] via-[#062C6B] to-[#0D449B] text-white p-5 space-y-4 shadow-xl"
              >
                <div class="flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF7300]/20 border border-[#FF9238]/40 text-orange-200 text-[10px] font-bold uppercase tracking-wider">
                    <i class="fa-solid fa-sparkles"></i> Aula Virtual · Examen en Línea
                  </span>
                  <span class="text-[11px] font-mono text-emerald-300">⏱ En vivo</span>
                </div>

                <div class="text-sm font-bold leading-snug">
                  ¿Cómo funciona la evaluación de exámenes en línea en el Aula Virtual propia de SIAPP?
                </div>

                <div class="space-y-2">
                  <button
                    v-for="opt in quizOptions"
                    :key="opt.id"
                    type="button"
                    @click="selectedQuizOption = opt.id"
                    :class="[
                      'w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer',
                      selectedQuizOption === opt.id
                        ? opt.correct
                          ? 'bg-emerald-500/25 border-emerald-400 text-white'
                          : 'bg-rose-500/25 border-rose-400 text-white'
                        : 'bg-white/10 border-white/15 text-blue-100 hover:bg-white/15'
                    ]"
                  >
                    <span>{{ opt.text }}</span>
                    <i
                      v-if="selectedQuizOption === opt.id"
                      :class="opt.correct ? 'fa-solid fa-circle-check text-emerald-300' : 'fa-solid fa-circle-xmark text-rose-300'"
                    ></i>
                  </button>
                </div>

                <div class="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span class="text-blue-100">
                    {{
                      selectedQuizOption === 1
                        ? '¡Correcto! Nota registrada automáticamente.'
                        : 'Selecciona la opción correcta para probar la calificación.'
                    }}
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[11px]">
                    {{ selectedQuizOption === 1 ? '20 / 20' : 'Prueba' }}
                  </span>
                </div>
              </div>

              <!-- 3. SIMULADOR TESORERÍA, PASARELA, VOUCHERS Y RECORDATORIOS -->
              <div
                v-else-if="activeModule.id === 'financiero'"
                class="rounded-2xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 p-5 space-y-4"
              >
                <div class="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    @click="financeTab = 'pasarela'"
                    :class="[
                      'px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all',
                      financeTab === 'pasarela' ? 'bg-[#001F48] text-white shadow-xs' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    ]"
                  >
                    Tarjeta &amp; Yape
                  </button>
                  <button
                    type="button"
                    @click="financeTab = 'vouchers'"
                    :class="[
                      'px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all',
                      financeTab === 'vouchers' ? 'bg-[#1D63D6] text-white shadow-xs' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    ]"
                  >
                    Subida de Vouchers
                  </button>
                  <button
                    type="button"
                    @click="financeTab = 'recordatorios'"
                    :class="[
                      'px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all',
                      financeTab === 'recordatorios' ? 'bg-[#FF7300] text-white shadow-xs' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    ]"
                  >
                    Recordatorios Correo
                  </button>
                </div>

                <transition name="siapp-panel-morph" mode="out-in">
                  <div v-if="financeTab === 'pasarela'" key="pas" class="space-y-2 text-xs">
                    <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div>
                        <div class="font-bold text-[#001F48] dark:text-white">Pensión Mensual · Ciclo III</div>
                        <div class="text-[11px] text-slate-500">Pago instantáneo vía Pasarela Yape</div>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">Pagado</span>
                    </div>
                    <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div>
                        <div class="font-bold text-[#001F48] dark:text-white">Matrícula Semestral 2027-I</div>
                        <div class="text-[11px] text-slate-500">Tarjeta Visa / Mastercard · 3DS</div>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">Confirmado</span>
                    </div>
                  </div>

                  <div v-else-if="financeTab === 'vouchers'" key="vou" class="space-y-2 text-xs">
                    <div class="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                      <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950 text-[#1D63D6] dark:text-blue-400 flex items-center justify-center">
                          <i class="fa-light fa-file-arrow-up text-base"></i>
                        </div>
                        <div>
                          <div class="font-bold text-[#001F48] dark:text-white">voucher_deposito_bcp.jpg</div>
                          <div class="text-[11px] text-slate-500">Subido por alumno · Operación #849201</div>
                        </div>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-[#1D63D6] dark:text-blue-300 font-bold text-[10px]">Validado</span>
                    </div>
                    <p class="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                      Tesorería aprueba el comprobante en un clic, cancela la cuota y genera la boleta SUNAT automáticamente.
                    </p>
                  </div>

                  <div v-else key="rec" class="space-y-2 text-xs">
                    <div class="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700 space-y-1.5">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-[#001F48] dark:text-white flex items-center gap-1.5">
                          <i class="fa-light fa-envelope-open-text text-[#FF7300]"></i>
                          Recordatorio de Cuota Próxima a Vencer
                        </span>
                        <span class="px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950 text-[#C2410C] dark:text-orange-300 font-bold text-[10px]">Enviado</span>
                      </div>
                      <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        Envío automatizado al correo del estudiante con el detalle de su cuota y enlace directo para pagar con tarjeta/Yape o subir su voucher.
                      </p>
                    </div>
                  </div>
                </transition>
              </div>

              <!-- 4. SIMULADOR SUNAT -->
              <div
                v-else-if="activeModule.id === 'sunat'"
                class="rounded-2xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 p-5 space-y-2.5 text-xs"
              >
                <div class="flex items-center justify-between pb-1">
                  <span class="font-extrabold text-[#001F48] dark:text-white font-heading">Monitor de Comprobantes SUNAT / OSE</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">● En línea</span>
                </div>
                <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <strong class="text-[#001F48] dark:text-white">B001-004821</strong>
                  <span class="text-slate-500 hidden sm:inline">Boleta Electrónica · XML + CDR + QR</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                </div>
                <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <strong class="text-[#001F48] dark:text-white">F001-000914</strong>
                  <span class="text-slate-500 hidden sm:inline">Factura Electrónica · Envío correo</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                </div>
                <div class="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <strong class="text-[#001F48] dark:text-white">BC01-000112</strong>
                  <span class="text-slate-500 hidden sm:inline">Nota de Crédito · Asiento automático</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                </div>
              </div>

              <!-- 5. SIMULADOR CARNETIZACIÓN Y ASISTENCIA -->
              <div
                v-else-if="activeModule.id === 'carnetizacion'"
                class="rounded-2xl bg-gradient-to-br from-[#001F48] to-[#1D63D6] text-white p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div class="space-y-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">Carnet Estudiantil SIAPP</span>
                  <div class="text-base font-extrabold font-heading">Identificación + Control en Puerta</div>
                  <p class="text-xs text-blue-100 leading-relaxed">
                    Compatible con lectores ópticos Code 128, QR y relojes biométricos ZKTeco para validar matrícula y asistencia al segundo.
                  </p>
                </div>
                <div class="bg-white text-[#001F48] rounded-2xl p-3.5 w-44 shrink-0 text-center shadow-lg">
                  <div class="w-11 h-11 rounded-full bg-blue-100 text-[#1D63D6] mx-auto flex items-center justify-center text-xl mb-1.5">
                    <i class="fa-solid fa-user-graduate"></i>
                  </div>
                  <div class="text-[11px] font-extrabold leading-tight">Alumno Regular</div>
                  <div class="text-[9px] text-slate-500">Desarrollo de Sistemas</div>
                  <div class="mt-2 pt-2 border-t border-slate-200 flex items-center justify-center gap-1.5 text-slate-800">
                    <i class="fa-solid fa-barcode text-2xl"></i>
                    <i class="fa-solid fa-qrcode text-xl text-[#1D63D6]"></i>
                  </div>
                </div>
              </div>

              <!-- 6. SIMULADOR REPORTES Y CERTIFICADOS -->
              <div
                v-else
                class="rounded-2xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 p-5 space-y-3"
              >
                <div class="grid grid-cols-2 gap-3">
                  <div class="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-bold text-slate-400 uppercase">Certificados</div>
                    <div class="text-sm font-extrabold text-[#001F48] dark:text-white font-heading mt-0.5">Firma Electrónica &amp; QR</div>
                    <div class="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">Validación pública instantánea</div>
                  </div>
                  <div class="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-bold text-slate-400 uppercase">Dirección &amp; BI</div>
                    <div class="text-sm font-extrabold text-[#1D63D6] dark:text-blue-400 font-heading mt-0.5">Excel / PDF / MINEDU</div>
                    <div class="text-[11px] text-slate-500 mt-1">Rankings, retención y morosidad</div>
                  </div>
                </div>
                <div class="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                  <span class="font-bold text-[#001F48] dark:text-white flex items-center gap-2">
                    <i class="fa-light fa-briefcase text-[#FF7300]"></i>
                    Bolsa de Trabajo &amp; Seguimiento de Egresados
                  </span>
                  <span class="px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950 text-[#C2410C] dark:text-orange-300 text-[10px] font-bold">Incluido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>
