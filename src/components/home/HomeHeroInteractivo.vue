<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import {
  DEFAULT_WHATSAPP_CONFIG,
  obtenerConfiguracionWhatsApp
} from '../../services/configuracionService';
import { heroTrustPillars, POWERED_BY_LABEL } from '../brochure/brochureData';

interface HeroModuleNode {
  id: string;
  label: string;
  shortDesc: string;
  icon: string;
  sectionAnchor: string;
  badge: string;
  headline: string;
  screenSrc: string;
  screenCaption: string;
  highlightPills: string[];
  featured?: boolean;
}

const waConfig = ref({ ...DEFAULT_WHATSAPP_CONFIG });

const heroNodes: HeroModuleNode[] = [
  {
    id: 'academico',
    label: 'Gestión Académica',
    shortDesc: 'Matrículas, grupos y notas',
    icon: 'fa-light fa-graduation-cap',
    sectionAnchor: '#hub-modulos',
    badge: 'Módulo Académico',
    headline: 'Planes curriculares, horarios y notas por pesos o equitativas por programa',
    screenSrc: '/images/sistema/captura-academico.png',
    screenCaption: 'Captura real — Gestión de grupos, unidades didácticas y planes de estudio',
    highlightPills: ['Prerrequisitos automáticos', 'Notas por pesos o equitativas', 'Actas oficiales']
  },
  {
    id: 'aula-virtual',
    label: 'Aula Virtual Propia',
    shortDesc: 'Lecciones, tareas y exámenes',
    icon: 'fa-light fa-chalkboard-user',
    sectionAnchor: '#hub-modulos',
    badge: '100% Nativa',
    headline: 'Lecciones, entrega de tareas y exámenes en línea con calificación al instante',
    screenSrc: '/images/sistema/pantalla-principal.png',
    screenCaption: 'Entorno SIAPP integrado — Sin depender de plataformas externas',
    highlightPills: ['Lecciones multimedia', 'Tareas con plazo', 'Calificación al instante']
  },
  {
    id: 'conectada',
    label: 'Portales Conectados',
    shortDesc: 'Admin, Docentes y Alumnos',
    icon: 'fa-light fa-users-class',
    sectionAnchor: '#portales-rol',
    badge: 'Ecosistema 360°',
    headline: 'Administradores, docentes y estudiantes conectados en tiempo real desde web y móvil',
    screenSrc: '/images/sistema/pantalla-principal.png',
    screenCaption: 'Captura real — Interfaz principal multi-sede con navegación Ribbon',
    highlightPills: ['Web y Móvil 24/7', 'Multi-sede', 'Permisos por rol'],
    featured: true
  },
  {
    id: 'financiero',
    label: 'Tesorería y Pagos',
    shortDesc: 'Tarjeta, Yape y vouchers',
    icon: 'fa-light fa-cash-register',
    sectionAnchor: '#hub-modulos',
    badge: 'Recaudación Online',
    headline: 'Pasarela con tarjeta o Yape, subida de comprobantes y recordatorios por correo',
    screenSrc: '/images/sistema/captura-academico.png',
    screenCaption: 'Plantillas de pago, cajas multi-sede y validación ágil de vouchers',
    highlightPills: ['Pasarela Tarjeta / Yape', 'Subida de vouchers', 'Recordatorios por correo']
  },
  {
    id: 'sunat',
    label: 'Facturación SUNAT',
    shortDesc: 'Boletas, facturas, XML y QR',
    icon: 'fa-light fa-file-invoice-dollar',
    sectionAnchor: '#hub-modulos',
    badge: 'SUNAT / OSE Directo',
    headline: 'Emisión instantánea de boletas, facturas y notas de crédito con XML, CDR y QR',
    screenSrc: '/images/sistema/pantalla-principal.png',
    screenCaption: 'Integración tributaria directa con envío automático al correo del estudiante',
    highlightPills: ['XML + CDR + QR', 'Contingencia automática', 'Envío por correo']
  }
];

const activeNodeId = ref<string>('conectada');
const lightbox = ref<{ src: string; title: string; subtitle: string } | null>(null);

const activeNode = computed(
  () => heroNodes.find((n) => n.id === activeNodeId.value) ?? heroNodes[2]
);

function selectNode(node: HeroModuleNode) {
  activeNodeId.value = node.id;
}

function jumpToNodeSection(node: HeroModuleNode) {
  activeNodeId.value = node.id;
  // Notificar al Hub de módulos si el usuario quiere profundizar
  window.dispatchEvent(new CustomEvent('siapp:select-module', { detail: { id: node.id } }));
  const el = document.querySelector(node.sectionAnchor);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function scrollToSection(selector: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openLightbox(src: string, title: string, subtitle: string) {
  lightbox.value = { src, title, subtitle };
}

function closeLightbox() {
  lightbox.value = null;
}

onMounted(async () => {
  try {
    const cfg = await obtenerConfiguracionWhatsApp();
    if (cfg) waConfig.value = cfg;
  } catch {
    // Usar defaults
  }
});
</script>

<template>
  <section
    data-no-reveal
    class="relative pt-8 pb-16 sm:pt-12 sm:pb-24 siapp-studio-bg overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
  >
    <!-- Halos Atmosféricos y Tramas de Estudio (Estilo SmoothAi + AlgoPage) -->
    <div class="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1D63D6]/14 dark:bg-[#1D63D6]/20 blur-3xl"></div>
    <div class="pointer-events-none absolute -top-16 -right-24 w-[440px] h-[440px] rounded-full bg-[#2563EB]/12 dark:bg-indigo-600/15 blur-3xl"></div>
    <div class="pointer-events-none absolute bottom-10 left-1/3 w-80 h-80 rounded-full bg-[#FF7300]/8 dark:bg-[#FF7300]/10 blur-3xl"></div>
    <div class="pointer-events-none absolute top-16 left-10 w-24 h-24 siapp-dots opacity-60 hidden lg:block"></div>
    <div class="pointer-events-none absolute top-44 right-12 w-24 h-28 siapp-dots opacity-55 hidden lg:block"></div>

    <!-- Etiqueta Colgante Flotante "Alístate para el 2027" (Firma visual /brochure) -->
    <a
      :href="waConfig.urlWhatsAppVentas"
      target="_blank"
      rel="noopener noreferrer"
      title="Alístate para el 2027 — Solicitar información por WhatsApp"
      class="siapp-hang-tag group hidden md:flex flex-col items-center absolute top-0 right-5 xl:right-12 z-30 cursor-pointer no-underline"
    >
      <svg viewBox="0 0 44 38" class="w-10 h-9 -mb-2.5 relative z-20 overflow-visible" fill="none">
        <path d="M 22 -4 C 13 6, 15 24, 21 34" stroke="#001F48" stroke-width="2.2" stroke-linecap="round" class="dark:stroke-blue-300" />
        <path d="M 22 -4 C 31 6, 29 24, 23 34" stroke="#1D63D6" stroke-width="2" stroke-linecap="round" />
      </svg>
      <div class="w-[132px] lg:w-[142px] rounded-2xl overflow-hidden shadow-xl">
        <div class="bg-gradient-to-br from-[#FF7D0A] via-[#FF6500] to-[#E85200] p-2 pt-3 text-center text-white relative">
          <span class="block w-3 h-3 rounded-full bg-white ring-2 ring-[#001F48]/25 mx-auto mb-1.5 shadow-inner"></span>
          <div class="border border-white/70 rounded-xl px-2 py-2">
            <div class="text-[9px] font-extrabold uppercase tracking-[0.12em] text-orange-50 leading-tight">
              Alístate para el
            </div>
            <div class="text-[34px] font-extrabold leading-none tracking-tight font-heading mt-0.5">
              2027
            </div>
            <div class="h-px bg-white/55 my-1.5 mx-1"></div>
            <div class="text-[8.5px] font-bold uppercase tracking-wider text-white/95 leading-tight">
              Digitaliza tu institución
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-r from-[#001F48] to-[#0A3370] border-t-2 border-dashed border-white/50 px-2 py-2 text-center text-white group-hover:from-[#1D63D6] group-hover:to-[#1D63D6] transition-all">
          <span class="text-[9.5px] font-extrabold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1">
            <span>Solicita Demo</span>
            <i class="fa-light fa-arrow-right text-[8px]"></i>
          </span>
        </div>
      </div>
    </a>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- CABECERA CENTRAL -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-blue-200/80 dark:border-blue-800/70 shadow-xs text-[11px] sm:text-xs font-bold text-[#001F48] dark:text-blue-200">
          <span class="w-2 h-2 rounded-full bg-[#FF7300] animate-pulse"></span>
          <span>100% Web · Aula Virtual Propia · Pasarela Tarjeta/Yape · SUNAT</span>
        </div>

        <h1 class="text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#001F48] dark:text-white tracking-tight leading-[1.06] font-heading">
          Una sola plataforma,<br />
          <span class="text-[#1D63D6] dark:text-blue-400">control total para tu institución</span>
        </h1>

        <!-- Micro-tagline tripartita inspirada en AlgoPage -->
        <div class="flex items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-extrabold tracking-wide">
          <span class="text-[#001F48] dark:text-slate-200">Gestiona</span>
          <span class="w-1.5 h-1.5 rounded-full bg-[#FF7300]"></span>
          <span class="text-[#1D63D6] dark:text-blue-400">Enseña</span>
          <span class="w-1.5 h-1.5 rounded-full bg-[#FF7300]"></span>
          <span class="text-emerald-600 dark:text-emerald-400">Recauda</span>
        </div>

        <p class="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Con <strong class="text-[#001F48] dark:text-white">SIAPP</strong> integras matrículas,
          <strong class="text-[#1D63D6] dark:text-blue-400">aula virtual propia</strong> (lecciones, tareas y exámenes con calificación al instante),
          notas configurables por programa, cobranzas en línea y facturación SUNAT.
        </p>

        <!-- Botones CTA Principales -->
        <div class="pt-1 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/contacto"
            class="px-7 py-3.5 rounded-full text-sm sm:text-base font-bold bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
          >
            <span>Solicita una cita demostrativa</span>
            <i class="fa-light fa-calendar-check text-base"></i>
          </a>

          <a
            href="/brochure"
            class="px-6 py-3.5 rounded-full text-sm sm:text-base font-bold bg-[#001F48] hover:bg-[#1D63D6] dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-lg shadow-blue-950/20 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
          >
            <i class="fa-light fa-book-open-reader"></i>
            <span>Ver Brochure Interactivo</span>
          </a>

          <button
            type="button"
            @click="scrollToSection('#hub-modulos')"
            class="px-5 py-3.5 rounded-full text-sm font-bold border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-[#001F48] dark:text-slate-200 hover:border-[#1D63D6] hover:text-[#1D63D6] dark:hover:text-blue-400 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <i class="fa-light fa-layer-group text-[#1D63D6] dark:text-blue-400"></i>
            <span>Explorar Módulos</span>
          </button>
        </div>
      </div>

      <!-- =================================================================
           MAPA ORBITAL INTERACTIVO + DOBLE DISPOSITIVO (SmoothAi + AlgoPage)
           ================================================================= -->
      <div class="relative max-w-5xl mx-auto mt-10 sm:mt-12">
        <div class="text-center mb-3">
          <span class="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#FF7300]">
            <i class="fa-light fa-hand-pointer"></i>
            <span>Haz clic en cada módulo orbital para previsualizarlo al instante</span>
          </span>
        </div>

        <!-- Arco SVG Orbital (Desktop) -->
        <svg
          class="hidden md:block pointer-events-none absolute inset-x-0 top-10 w-full h-[300px] z-0"
          viewBox="0 0 1000 320"
          fill="none"
          preserveAspectRatio="xMidYMin meet"
        >
          <path
            d="M 95 275 A 410 235 0 0 1 905 275"
            stroke="url(#siappHomeArc)"
            stroke-width="2.2"
            stroke-dasharray="7 7"
            class="siapp-circuit-animated"
          />
          <defs>
            <linearGradient id="siappHomeArc" x1="95" y1="275" x2="905" y2="275" gradientUnits="userSpaceOnUse">
              <stop stop-color="#1D63D6" stop-opacity="0.25" />
              <stop offset="0.5" stop-color="#2563EB" stop-opacity="0.88" />
              <stop offset="1" stop-color="#1D63D6" stop-opacity="0.25" />
            </linearGradient>
          </defs>
        </svg>

        <!-- 5 Nodos Orbitales Interactivos -->
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-2 items-start relative z-20 mb-6 md:mb-0">
          <button
            v-for="(node, idx) in heroNodes"
            :key="node.id"
            type="button"
            @click="selectNode(node)"
            :class="[
              'siapp-orbital-node flex flex-col items-center text-center px-1 focus:outline-none',
              activeNodeId === node.id ? 'is-active' : '',
              idx === 0 ? 'md:mt-40' : '',
              idx === 1 ? 'md:mt-9 md:-ml-4' : '',
              idx === 2 ? 'col-span-2 sm:col-span-1 md:-mt-1' : '',
              idx === 3 ? 'md:mt-9 md:-mr-4' : '',
              idx === 4 ? 'md:mt-40' : ''
            ]"
          >
            <div
              :class="[
                'siapp-orbital-circle rounded-full flex items-center justify-center text-[#1D63D6] dark:text-blue-400',
                idx === 2 ? 'w-15 h-15 sm:w-16 sm:h-16 text-2xl' : 'w-13 h-13 sm:w-14 sm:h-14 text-xl'
              ]"
            >
              <i :class="node.icon"></i>
            </div>
            <span
              :class="[
                'mt-2 text-xs font-bold leading-tight transition-colors',
                activeNodeId === node.id
                  ? 'text-[#1D63D6] dark:text-blue-400 font-extrabold'
                  : 'text-[#001F48] dark:text-slate-200'
              ]"
            >
              {{ node.label }}
            </span>
            <span class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">
              {{ node.shortDesc }}
            </span>
          </button>
        </div>

        <!-- SHOWCASE DUAL-DEVICE: LAPTOP REAL + SMARTPHONE FLOTANTE -->
        <div class="relative z-10 max-w-3xl mx-auto md:-mt-28 px-2 sm:px-6">
          <!-- Panel dinámico contextual flotante sobre la pantalla -->
          <transition name="siapp-panel-morph" mode="out-in">
            <div
              :key="activeNode.id"
              class="mb-4 siapp-studio-card rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#001F48] to-[#1D63D6] text-white flex items-center justify-center text-lg shrink-0 shadow-md">
                  <i :class="activeNode.icon"></i>
                </div>
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-xs sm:text-sm font-extrabold text-[#001F48] dark:text-white font-heading">
                      {{ activeNode.label }}
                    </span>
                    <span class="px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#C2410C] dark:text-orange-300 text-[10px] font-bold">
                      {{ activeNode.badge }}
                    </span>
                  </div>
                  <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                    {{ activeNode.headline }}
                  </p>
                  <div class="flex flex-wrap gap-1.5 mt-2">
                    <span
                      v-for="pill in activeNode.highlightPills"
                      :key="pill"
                      class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-800/60 text-[10px] font-semibold text-[#1D63D6] dark:text-blue-300"
                    >
                      <i class="fa-solid fa-check text-[8px] text-emerald-500"></i>
                      {{ pill }}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                @click="jumpToNodeSection(activeNode)"
                class="shrink-0 self-start sm:self-center px-3.5 py-2 rounded-xl bg-[#001F48] hover:bg-[#1D63D6] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Ver detalle</span>
                <i class="fa-light fa-arrow-down text-[10px]"></i>
              </button>
            </div>
          </transition>

          <!-- Dispositivos: Laptop + Smartphone (AlgoPage + Brochure) -->
          <div class="relative">
            <!-- Laptop Central -->
            <div
              @click="openLightbox(activeNode.screenSrc, `SIAPP — ${activeNode.label}`, activeNode.screenCaption)"
              class="group cursor-zoom-in transition-transform duration-300 hover:scale-[1.01]"
            >
              <div class="siapp-laptop-lid">
                <div class="flex items-center justify-between px-2 pb-1.5 text-[9px] text-slate-400">
                  <div class="flex items-center gap-1">
                    <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                    <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                  </div>
                  <span class="font-mono text-slate-300">plataforma.siapp.edu.pe</span>
                  <span class="text-emerald-400 font-semibold">● En vivo</span>
                </div>
                <div class="relative rounded-md overflow-hidden bg-white aspect-[16/9]">
                  <transition name="siapp-panel-morph" mode="out-in">
                    <img
                      :key="activeNode.screenSrc"
                      :src="activeNode.screenSrc"
                      :alt="`SIAPP - ${activeNode.label}`"
                      class="w-full h-full object-cover object-top block"
                    />
                  </transition>
                  <span class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#001F48]/90 text-white text-[10px] font-bold flex items-center gap-1.5 shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">
                    <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar captura real
                  </span>
                </div>
              </div>
              <div class="siapp-laptop-base"></div>
            </div>

            <!-- Smartphone Flotante (Derecha, inspiración AlgoPage) -->
            <div
              @click="openLightbox('/images/sistema/pantalla-movil.png', 'SIAPP Móvil — Portal Docente y Estudiante', 'Acceso fluido 24/7 desde cualquier smartphone para notas, asistencia, aula virtual y pagos.')"
              class="hidden sm:block absolute -bottom-5 -right-4 lg:-right-12 w-36 md:w-44 z-20 cursor-zoom-in transition-transform duration-300 hover:scale-105 hover:-translate-y-1"
            >
              <div class="bg-slate-950 p-2 rounded-[2rem] border-[3px] border-slate-700 shadow-2xl shadow-slate-950/60">
                <div class="rounded-[1.5rem] overflow-hidden bg-[#002352]">
                  <div class="h-4 px-2.5 flex items-center justify-between text-[7.5px] font-bold text-white/90">
                    <span>9:41</span>
                    <span class="w-9 h-2 rounded-full bg-black"></span>
                    <i class="fa-solid fa-wifi text-[7px]"></i>
                  </div>
                  <img
                    src="/images/sistema/pantalla-movil.png"
                    alt="SIAPP Móvil - Captura real"
                    class="w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            <!-- Insignia Flotante Izquierda: Pasarela + SUNAT -->
            <div class="hidden md:flex absolute -bottom-4 -left-6 lg:-left-12 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xl animate-float-slow">
              <div class="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-700/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-lg shrink-0">
                <i class="fa-sharp fa-solid fa-shield-check"></i>
              </div>
              <div>
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-extrabold text-[#001F48] dark:text-white">SUNAT &amp; Pagos Online</span>
                  <span class="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[9px] font-bold">OK</span>
                </div>
                <div class="text-[10px] text-slate-500 dark:text-slate-400">Tarjeta, Yape, Vouchers y XML/QR</div>
              </div>
            </div>
          </div>
        </div>

        <!-- BARRA BLANCA DE 4 PILARES (Estilo SmoothAi + /brochure) -->
        <div class="mt-12 sm:mt-14 siapp-studio-card rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <button
            v-for="(pillar, idx) in heroTrustPillars"
            :key="pillar.title"
            type="button"
            @click="scrollToSection(idx === 0 ? '#ecosistema' : idx === 1 ? '#hub-modulos' : idx === 2 ? '#portales-rol' : '#soporte')"
            class="flex items-center gap-3 text-left p-2.5 rounded-xl hover:bg-blue-50/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer group"
          >
            <div class="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/70 text-[#1D63D6] dark:text-blue-400 flex items-center justify-center text-lg shrink-0 group-hover:bg-[#1D63D6] group-hover:text-white transition-colors">
              <i :class="pillar.icon"></i>
            </div>
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-extrabold text-[#001F48] dark:text-white leading-tight font-heading">
                {{ pillar.title }}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                {{ pillar.desc }}
              </div>
            </div>
          </button>
        </div>

        <div class="mt-4 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {{ POWERED_BY_LABEL }}
        </div>
      </div>
    </div>

    <!-- Visor Lightbox para ampliar capturas -->
    <transition name="siapp-lightbox">
      <div
        v-if="lightbox"
        @click.self="closeLightbox"
        class="fixed inset-0 z-[100] bg-[#020B1C]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      >
        <div class="relative max-w-5xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
          <div class="bg-[#001F48] text-white px-5 py-3.5 flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-bold font-heading">{{ lightbox.title }}</div>
              <div class="text-xs text-blue-200">{{ lightbox.subtitle }}</div>
            </div>
            <button
              type="button"
              @click="closeLightbox"
              class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Cerrar visor"
            >
              <i class="fa-light fa-xmark text-lg"></i>
            </button>
          </div>
          <div class="p-3 sm:p-5 bg-slate-100 dark:bg-slate-950 flex items-center justify-center max-h-[80vh] overflow-auto">
            <img :src="lightbox.src" :alt="lightbox.title" class="max-w-full max-h-[72vh] rounded-xl shadow-lg object-contain" />
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>
