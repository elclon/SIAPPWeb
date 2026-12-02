<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  DEFAULT_WHATSAPP_CONFIG,
  obtenerConfiguracionWhatsApp
} from '../../services/configuracionService';
import {
  POWERED_BY_LABEL,
  navSections,
  orbitalNodes,
  heroTrustPillars,
  transformationCards,
  lifecycleStages,
  institutionsList,
  academicFeatures,
  financialFeatures,
  rolePortals,
  executiveBenefits,
  supportChannels
} from './brochureData';

const waConfig = ref({ ...DEFAULT_WHATSAPP_CONFIG });

// Estado del libro horizontal (páginas 0..7)
const currentPage = ref(0);
const totalPages = navSections.length;
const transitionName = ref<'book-next' | 'book-prev'>('book-next');
const isFullscreen = ref(false);
const userExitedFullscreen = ref(false);
const activeSpotlight = ref<string | null>(null);

// Estados interactivos por página
const activeStageIdx = ref(0);
const activeFinanceTab = ref<'pasarela' | 'sunat' | 'cajas'>('pasarela');
const activeRoleId = ref<'admin' | 'docente' | 'alumno'>('alumno');

// Visor Lightbox para ampliar capturas reales
const lightboxImage = ref<{ src: string; title: string; subtitle: string } | null>(null);

const activeStage = computed(() => lifecycleStages[activeStageIdx.value]);
const activeRole = computed(
  () => rolePortals.find((r) => r.id === activeRoleId.value) ?? rolePortals[2]
);
const currentPageNumber = computed(() => String(currentPage.value + 1).padStart(2, '0'));
const totalPagesFormatted = computed(() => String(totalPages).padStart(2, '0'));
const progressPercent = computed(() => ((currentPage.value + 1) / totalPages) * 100);

const pageMap: Record<string, number> = {
  inicio: 0,
  desafio: 1,
  conoce: 2,
  academico: 3,
  'aula-virtual': 3,
  financiero: 4,
  sunat: 4,
  conectada: 5,
  beneficios: 6,
  contacto: 7
};

let spotlightTimer: ReturnType<typeof setTimeout> | null = null;
let wheelCooldown = 0;

// Gestos táctiles horizontales (Swipe en WhatsApp móvil)
let touchStartX = 0;
let touchStartY = 0;
let touchTracking = false;

function goToPage(index: number, highlightKey?: string) {
  const clamped = Math.max(0, Math.min(totalPages - 1, index));
  if (clamped === currentPage.value) {
    if (highlightKey) triggerSpotlight(highlightKey);
    return;
  }

  transitionName.value = clamped > currentPage.value ? 'book-next' : 'book-prev';
  currentPage.value = clamped;

  if (highlightKey) {
    setTimeout(() => triggerSpotlight(highlightKey), 380);
  }
}

function goToSection(sectionId: string, highlightKey?: string) {
  const idx = pageMap[sectionId];
  if (typeof idx === 'number') {
    goToPage(idx, highlightKey);
  }
}

function nextPage() {
  if (currentPage.value < totalPages - 1) {
    goToPage(currentPage.value + 1);
  }
}

function prevPage() {
  if (currentPage.value > 0) {
    goToPage(currentPage.value - 1);
  }
}

function triggerSpotlight(key: string) {
  if (spotlightTimer) clearTimeout(spotlightTimer);
  activeSpotlight.value = null;
  requestAnimationFrame(() => {
    activeSpotlight.value = key;
    spotlightTimer = setTimeout(() => {
      activeSpotlight.value = null;
    }, 1300);
  });
}

function handleOrbitalClick(node: (typeof orbitalNodes)[number]) {
  if (node.target === 'sunat') {
    activeFinanceTab.value = 'sunat';
    goToPage(4, 'sunat-panel');
    return;
  }
  if (node.target === 'financiero') {
    activeFinanceTab.value = 'pasarela';
    goToPage(4, 'sunat-panel');
    return;
  }
  if (node.target === 'aula-virtual') {
    goToPage(3, 'aula-virtual');
    return;
  }
  goToSection(node.target, node.target);
}

function handleTouchStart(e: TouchEvent) {
  if (lightboxImage.value || e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchTracking = true;
}

function handleTouchEnd(e: TouchEvent) {
  if (!touchTracking || lightboxImage.value || e.changedTouches.length !== 1) return;
  touchTracking = false;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.15) {
    if (dx < 0) nextPage();
    else prevPage();
  }
}

function handleWheel(e: WheelEvent) {
  if (lightboxImage.value) return;
  const now = Date.now();
  if (now - wheelCooldown < 680) return;

  // Priorizar gesto horizontal (trackpad / mouse) o rueda suave cuando el lienzo no tiene scroll interno
  const sheet = document.querySelector('.book-sheet') as HTMLElement | null;
  const hasVerticalScroll = sheet ? sheet.scrollHeight > sheet.clientHeight + 12 : false;

  if (Math.abs(e.deltaX) > 28 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    wheelCooldown = now;
    if (e.deltaX > 0) nextPage();
    else prevPage();
    return;
  }

  if (!hasVerticalScroll && Math.abs(e.deltaY) > 34) {
    wheelCooldown = now;
    if (e.deltaY > 0) nextPage();
    else prevPage();
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (lightboxImage.value) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    e.preventDefault();
    nextPage();
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    prevPage();
  } else if (e.key === 'Home') {
    e.preventDefault();
    goToPage(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    goToPage(totalPages - 1);
  }
}

function openLightbox(src: string, title: string, subtitle: string) {
  lightboxImage.value = { src, title, subtitle };
}

function closeLightbox() {
  lightboxImage.value = null;
}

function getFullscreenElement(): Element | null {
  const doc = document as Document & { webkitFullscreenElement?: Element | null };
  return document.fullscreenElement || doc.webkitFullscreenElement || null;
}

async function enterFullscreenSilently() {
  if (getFullscreenElement() || userExitedFullscreen.value) return;
  try {
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    if (el.requestFullscreen) {
      await el.requestFullscreen({ navigationUI: 'hide' }).catch(() => el.requestFullscreen());
    } else if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
    }
    isFullscreen.value = !!getFullscreenElement();
  } catch {
    // Algunos navegadores bloquean fullscreen automático hasta el primer gesto del usuario
  }
}

async function toggleFullscreen() {
  try {
    const doc = document as Document & { webkitExitFullscreen?: () => Promise<void> | void };
    if (!getFullscreenElement()) {
      userExitedFullscreen.value = false;
      await enterFullscreenSilently();
    } else {
      userExitedFullscreen.value = true;
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
      isFullscreen.value = false;
    }
  } catch {
    isFullscreen.value = !!getFullscreenElement();
  }
}

async function exitPresentation() {
  userExitedFullscreen.value = true;
  try {
    const doc = document as Document & { webkitExitFullscreen?: () => Promise<void> | void };
    if (getFullscreenElement()) {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    }
  } catch {
    // Continuar hacia la salida de la presentación
  }
  window.location.href = '/';
}

function handleFullscreenChange() {
  const active = !!getFullscreenElement();
  if (isFullscreen.value && !active) {
    userExitedFullscreen.value = true;
  }
  isFullscreen.value = active;
}

function handleFirstGestureFullscreen(e: Event) {
  if (userExitedFullscreen.value || getFullscreenElement()) return;
  const target = e.target as HTMLElement | null;
  // No activar fullscreen si el usuario tocó un enlace externo (WhatsApp, teléfono, correo) o el botón de salir
  if (target?.closest('a[target="_blank"], a[href^="mailto:"], a[href^="tel:"], [data-exit-btn], [data-fullscreen-btn]')) {
    return;
  }
  enterFullscreenSilently();
}

function getAccentBadgeClass(accent: 'blue' | 'orange' | 'emerald' | 'indigo') {
  switch (accent) {
    case 'orange':
      return 'bg-orange-50 text-[#FF7300] border-orange-200/70';
    case 'emerald':
      return 'bg-emerald-50 text-emerald-600 border-emerald-200/70';
    case 'indigo':
      return 'bg-indigo-50 text-indigo-600 border-indigo-200/70';
    default:
      return 'bg-blue-50 text-[#1D63D6] border-blue-200/70';
  }
}

function getAccentTagText(accent: 'blue' | 'orange' | 'emerald' | 'indigo') {
  switch (accent) {
    case 'orange':
      return 'text-[#C2410C]';
    case 'emerald':
      return 'text-emerald-700';
    case 'indigo':
      return 'text-indigo-700';
    default:
      return 'text-[#1D63D6]';
  }
}

onMounted(async () => {
  window.addEventListener('keydown', handleKeydown);
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
  // En navegadores móviles (Chrome Android), click y touchend sí activan Fullscreen API en el primer toque
  window.addEventListener('click', handleFirstGestureFullscreen, { capture: true });
  window.addEventListener('touchend', handleFirstGestureFullscreen, { capture: true });

  // Intentar pantalla completa nativa inmediatamente al abrir
  enterFullscreenSilently();

  try {
    const cfg = await obtenerConfiguracionWhatsApp();
    if (cfg) waConfig.value = cfg;
  } catch {
    // Mantener defaults oficiales
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
  window.removeEventListener('click', handleFirstGestureFullscreen, true);
  window.removeEventListener('touchend', handleFirstGestureFullscreen, true);
  if (spotlightTimer) clearTimeout(spotlightTimer);
});
</script>

<template>
  <div
    class="brochure-book-app selection:bg-[#1D63D6] selection:text-white"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
    @wheel.passive="handleWheel"
  >
    <!-- Lomo sutil lateral del libro -->
    <div class="book-spine-left"></div>
    <div class="book-spine-right"></div>

    <!-- ===================================================================
         BARRA SUPERIOR LIMPIA: MARCA / MAPA + CONTACTO PERMANENTE + SALIR
         =================================================================== -->
    <header class="relative z-40 shrink-0 h-13 sm:h-14 px-3 sm:px-6 flex items-center justify-between gap-2 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <!-- Izquierda: Botón Volver al Mapa (en págs 2-8) o Logo discreto en pág 1 -->
      <div class="flex items-center gap-2.5 min-w-0">
        <button
          v-if="currentPage > 0"
          type="button"
          @click="goToPage(0)"
          aria-label="Volver al mapa principal"
          class="h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl bg-white border border-slate-200/90 shadow-xs text-[#001F48] hover:text-[#1D63D6] hover:border-blue-300 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <i class="fa-light fa-arrow-left text-xs sm:text-sm"></i>
          <span class="hidden sm:inline text-xs font-bold">Mapa SIAPP</span>
        </button>

        <div v-else class="flex items-center gap-2 min-w-0">
          <img src="/images/sistema/isotipoazul.png" alt="SIAPP" class="h-6 w-auto shrink-0" />
          <span class="hidden xl:inline text-[11px] font-semibold text-slate-500 truncate">
            {{ POWERED_BY_LABEL }}
          </span>
        </div>

        <span
          v-if="currentPage > 0"
          class="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 pl-1 truncate"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-[#FF7300]"></span>
          <span>{{ navSections[currentPage].label }}</span>
        </span>
      </div>

      <!-- Derecha: Teléfono + Correo + Pedir información (WhatsApp) + Salir de la presentación -->
      <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <a
          :href="`tel:+${waConfig.numero}`"
          title="Llamar directamente"
          class="h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-slate-100/90 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-[#001F48] hover:text-[#1D63D6] transition-all inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <i class="fa-light fa-phone text-[#1D63D6] text-xs"></i>
          <span class="hidden md:inline">{{ waConfig.numeroFormateado }}</span>
        </a>

        <a
          href="mailto:ventas@siapp.edu.pe"
          title="Enviar correo a ventas@siapp.edu.pe"
          class="hidden lg:inline-flex h-9 px-3 rounded-full bg-slate-100/90 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-slate-700 hover:text-[#1D63D6] transition-all items-center gap-1.5 text-xs font-semibold"
        >
          <i class="fa-light fa-envelope text-[#1D63D6] text-xs"></i>
          <span>ventas@siapp.edu.pe</span>
        </a>

        <a
          :href="waConfig.urlWhatsAppVentas"
          target="_blank"
          rel="noopener noreferrer"
          class="h-8 sm:h-9 px-3 sm:px-4 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-[11px] sm:text-xs font-bold shadow-md shadow-orange-500/25 hover:-translate-y-0.5 transition-all inline-flex items-center gap-1.5"
        >
          <i class="fa-brands fa-whatsapp text-sm"></i>
          <span>Pedir información</span>
        </a>

        <span class="hidden sm:block w-px h-5 bg-slate-200 mx-0.5"></span>

        <button
          type="button"
          data-exit-btn
          @click="exitPresentation"
          title="Salir de la presentación"
          class="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full bg-white hover:bg-rose-50 border border-slate-200/90 hover:border-rose-200 shadow-xs text-slate-700 hover:text-rose-700 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <i class="fa-light fa-arrow-right-from-bracket text-xs"></i>
          <span class="hidden sm:inline text-xs font-bold">Salir de la presentación</span>
          <span class="sm:hidden text-[11px] font-bold">Salir</span>
        </button>
      </div>
    </header>

    <!-- ===================================================================
         ESCENARIO PRINCIPAL DEL LIBRO (TRANSICIÓN 3D HORIZONTAL)
         =================================================================== -->
    <main class="book-stage">
      <!-- Flecha Izquierda flotante (Escritorio / Tablet) -->
      <button
        type="button"
        @click="prevPage"
        :disabled="currentPage === 0"
        aria-label="Página anterior"
        class="hidden md:flex book-arrow-btn fixed left-4 top-1/2 -translate-y-1/2 z-40"
      >
        <i class="fa-light fa-chevron-left text-base"></i>
      </button>

      <!-- Flecha Derecha flotante (Escritorio / Tablet) -->
      <button
        type="button"
        @click="nextPage"
        :disabled="currentPage === totalPages - 1"
        aria-label="Página siguiente"
        class="hidden md:flex book-arrow-btn fixed right-4 top-1/2 -translate-y-1/2 z-40"
      >
        <i class="fa-light fa-chevron-right text-base"></i>
      </button>

      <transition :name="transitionName">
        <!-- ===============================================================
             PÁGINA 1 — PORTADA & MAPA ORBITAL INTERACTIVO (SmoothAi)
             =============================================================== -->
        <section
          v-if="currentPage === 0"
          key="page-0"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#1D63D6]/12 blur-2xl"></div>
          <div class="pointer-events-none absolute -top-16 -right-20 w-72 h-72 rounded-full bg-[#2563EB]/14 blur-3xl"></div>
          <div class="pointer-events-none absolute top-14 right-14 w-24 h-24 studio-dots opacity-55 hidden sm:block"></div>
          <div class="pointer-events-none absolute top-32 left-12 w-20 h-24 studio-dots opacity-50 hidden sm:block"></div>

          <!-- Etiqueta Colgante Flotante "Alístate para el 2027" (Escritorio: colgando desde esquina superior derecha) -->
          <a
            :href="waConfig.urlWhatsAppVentas"
            target="_blank"
            rel="noopener noreferrer"
            title="Alístate para el 2027 — Solicitar información por WhatsApp"
            class="promo-hang-tag hidden md:flex group absolute top-0 right-8 lg:right-16 z-30 flex-col items-center cursor-pointer no-underline"
          >
            <svg viewBox="0 0 44 38" class="w-10 h-9 -mb-2.5 relative z-20 overflow-visible" fill="none">
              <path d="M 22 -4 C 13 6, 15 24, 21 34" stroke="#001F48" stroke-width="2.2" stroke-linecap="round" />
              <path d="M 22 -4 C 31 6, 29 24, 23 34" stroke="#1D63D6" stroke-width="2" stroke-linecap="round" />
            </svg>

            <div class="w-[136px] lg:w-[146px] rounded-2xl overflow-hidden shadow-xl">
              <div class="promo-hang-tag__body p-2 pt-3.5 text-center text-white">
                <span class="block w-3 h-3 rounded-full bg-white ring-2 ring-[#001F48]/25 mx-auto mb-1.5 shadow-inner"></span>

                <div class="promo-hang-tag__inner px-2 py-2">
                  <div class="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-orange-50 leading-tight">
                    Alístate para el
                  </div>
                  <div class="text-[36px] lg:text-[40px] font-extrabold leading-none tracking-tight brochure-heading mt-0.5 drop-shadow-xs">
                    2027
                  </div>
                  <div class="h-px bg-white/55 my-1.5 mx-1"></div>
                  <div class="text-[8.5px] font-bold uppercase tracking-wider text-white/95 leading-tight">
                    Digitaliza tu institución
                  </div>
                </div>
              </div>

              <div class="promo-hang-tag__stub px-2 py-2 text-center text-white group-hover:bg-[#1D63D6] transition-colors">
                <span class="text-[9.5px] font-extrabold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1">
                  <span>Solicita Demo</span>
                  <i class="fa-light fa-arrow-right text-[8px]"></i>
                </span>
              </div>
            </div>
          </a>

          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col items-center">
            <!-- Cabecera móvil: Logo SIAPP a la izquierda + Etiqueta colgante 2027 a la derecha sin tapar texto -->
            <div class="w-full flex md:hidden items-center justify-between gap-3 mb-2 -mt-2">
              <div class="inline-flex items-center gap-2">
                <img src="/images/sistema/isotipoazul.png" alt="Isotipo SIAPP" class="h-9 w-auto object-contain" />
                <img src="/images/sistema/letraslogo.png" alt="SIAPP - Digitalización Educativa" class="h-8 w-auto object-contain" />
              </div>

              <a
                :href="waConfig.urlWhatsAppVentas"
                target="_blank"
                rel="noopener noreferrer"
                class="promo-hang-tag flex flex-col items-center shrink-0 no-underline"
              >
                <svg viewBox="0 0 44 26" class="w-7 h-4 -mb-1.5 relative z-20 overflow-visible" fill="none">
                  <path d="M 22 -2 C 14 5, 16 17, 21 24" stroke="#001F48" stroke-width="2.2" stroke-linecap="round" />
                  <path d="M 22 -2 C 30 5, 28 17, 23 24" stroke="#1D63D6" stroke-width="2" stroke-linecap="round" />
                </svg>
                <div class="w-[104px] rounded-xl overflow-hidden shadow-lg">
                  <div class="promo-hang-tag__body p-1.5 pt-2.5 text-center text-white">
                    <span class="block w-2 h-2 rounded-full bg-white ring-1 ring-[#001F48]/25 mx-auto mb-1"></span>
                    <div class="promo-hang-tag__inner px-1.5 py-1">
                      <div class="text-[7px] font-extrabold uppercase tracking-[0.1em] text-orange-50 leading-none">Alístate para el</div>
                      <div class="text-[24px] font-extrabold leading-none brochure-heading mt-0.5">2027</div>
                    </div>
                  </div>
                  <div class="promo-hang-tag__stub px-1.5 py-1 text-center text-white">
                    <span class="text-[7px] font-extrabold uppercase tracking-[0.08em]">Solicita Demo →</span>
                  </div>
                </div>
              </a>
            </div>

            <!-- Logo Oficial SIAPP centrado en escritorio -->
            <div class="hidden md:inline-flex items-center gap-2.5 mb-2.5">
              <img src="/images/sistema/isotipoazul.png" alt="Isotipo SIAPP" class="h-11 w-auto object-contain" />
              <img src="/images/sistema/letraslogo.png" alt="SIAPP - Digitalización Educativa" class="h-10 w-auto object-contain" />
            </div>

            <h1 class="text-center text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#001F48] leading-[1.06] max-w-3xl">
              Una sola plataforma,<br />
              <span class="text-[#1D63D6]">control total para tu institución</span>
            </h1>

            <p class="mt-2 text-center text-xs sm:text-sm lg:text-base text-slate-600 max-w-2xl leading-relaxed">
              Con <strong class="text-[#001F48]">SIAPP</strong> integras gestión académica,
              <strong class="text-[#1D63D6]">aula virtual propia</strong>, cobranzas en línea y
              facturación SUNAT.
              <span class="text-[#FF7300] font-semibold"> Toca cualquier módulo para ir directo a su página.</span>
            </p>

            <!-- MAPA ORBITAL INTERACTIVO + LAPTOP REAL -->
            <div class="relative w-full max-w-4xl mt-3 sm:mt-4">
              <svg
                class="hidden md:block pointer-events-none absolute inset-x-0 top-1 w-full h-[270px] z-0"
                viewBox="0 0 1000 300"
                fill="none"
                preserveAspectRatio="xMidYMin meet"
              >
                <path
                  d="M 105 245 A 400 225 0 0 1 895 245"
                  stroke="url(#siappBookArc)"
                  stroke-width="2"
                  stroke-dasharray="6 6"
                />
                <defs>
                  <linearGradient id="siappBookArc" x1="105" y1="245" x2="895" y2="245" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#1D63D6" stop-opacity="0.25" />
                    <stop offset="0.5" stop-color="#2563EB" stop-opacity="0.82" />
                    <stop offset="1" stop-color="#1D63D6" stop-opacity="0.25" />
                  </linearGradient>
                </defs>
              </svg>

              <!-- 5 Nodos Clicables -->
              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 md:gap-2 items-start relative z-20 mb-4 md:mb-0">
                <button
                  type="button"
                  @click="handleOrbitalClick(orbitalNodes[0])"
                  class="orbital-node flex flex-col items-center text-center md:mt-36 px-1"
                >
                  <div class="orbital-node__circle w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl">
                    <i :class="orbitalNodes[0].icon"></i>
                  </div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">
                    {{ orbitalNodes[0].label }}
                  </span>
                </button>

                <button
                  type="button"
                  @click="handleOrbitalClick(orbitalNodes[1])"
                  class="orbital-node flex flex-col items-center text-center md:mt-7 md:-ml-4 px-1"
                >
                  <div class="orbital-node__circle w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl">
                    <i :class="orbitalNodes[1].icon"></i>
                  </div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">
                    {{ orbitalNodes[1].label }}
                  </span>
                </button>

                <button
                  type="button"
                  @click="handleOrbitalClick(orbitalNodes[2])"
                  class="orbital-node orbital-node--featured col-span-2 sm:col-span-1 flex flex-col items-center text-center md:-mt-2 px-1"
                >
                  <div class="orbital-node__circle w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white text-2xl">
                    <i :class="orbitalNodes[2].icon"></i>
                  </div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-extrabold text-[#1D63D6] leading-tight">
                    {{ orbitalNodes[2].label }}
                  </span>
                </button>

                <button
                  type="button"
                  @click="handleOrbitalClick(orbitalNodes[3])"
                  class="orbital-node flex flex-col items-center text-center md:mt-7 md:-mr-4 px-1"
                >
                  <div class="orbital-node__circle w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl">
                    <i :class="orbitalNodes[3].icon"></i>
                  </div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">
                    {{ orbitalNodes[3].label }}
                  </span>
                </button>

                <button
                  type="button"
                  @click="handleOrbitalClick(orbitalNodes[4])"
                  class="orbital-node flex flex-col items-center text-center md:mt-36 px-1"
                >
                  <div class="orbital-node__circle w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl">
                    <i :class="orbitalNodes[4].icon"></i>
                  </div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">
                    {{ orbitalNodes[4].label }}
                  </span>
                </button>
              </div>

              <!-- Laptop central con captura real -->
              <div class="relative z-10 max-w-[440px] mx-auto md:-mt-24 px-3">
                <div
                  @click="openLightbox('/images/sistema/captura-academico.png', 'SIAPP — Gestión Académica y Grupos', 'Interfaz real 100% web para administrar grupos, unidades didácticas y plantillas de pago.')"
                  class="group cursor-zoom-in transition-transform duration-300 hover:scale-[1.015]"
                >
                  <div class="brochure-laptop__lid">
                    <div class="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1"></div>
                    <div class="relative rounded-md overflow-hidden bg-white">
                      <img
                        src="/images/sistema/captura-academico.png"
                        alt="SIAPP - Captura real del sistema"
                        class="w-full h-auto block"
                      />
                      <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-[#001F48]/85 text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar
                      </span>
                    </div>
                  </div>
                  <div class="brochure-laptop__base"></div>
                </div>
              </div>
            </div>

            <!-- Barra Blanca de 4 Pilares (SmoothAi) -->
            <div class="mt-5 sm:mt-6 w-full studio-card rounded-2xl p-3 sm:p-3.5 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
              <button
                v-for="(pillar, idx) in heroTrustPillars"
                :key="pillar.title"
                type="button"
                @click="goToPage(idx === 0 ? 2 : idx === 1 ? 1 : idx === 2 ? 6 : 7)"
                class="flex items-center gap-2.5 text-left p-1.5 rounded-xl hover:bg-blue-50/70 transition-colors cursor-pointer"
              >
                <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 text-[#1D63D6] flex items-center justify-center text-base shrink-0">
                  <i :class="pillar.icon"></i>
                </div>
                <div class="min-w-0">
                  <div class="text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">{{ pillar.title }}</div>
                  <div class="text-[10px] sm:text-[10.5px] text-slate-500 leading-tight mt-0.5">{{ pillar.desc }}</div>
                </div>
              </button>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 2 — EL DESAFÍO Y LA SOLUCIÓN (NextGen Graphics)
             =============================================================== -->
        <section
          v-else-if="currentPage === 1"
          key="page-1"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="pointer-events-none absolute top-8 right-10 w-24 h-24 studio-dots opacity-55 hidden sm:block"></div>

          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4 sm:gap-5">
            <!-- Cabecera Asimétrica + Widget Flotante -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7">
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1.5">
                  <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                  El desafío institucional
                </span>
                <h2 class="text-2xl sm:text-4xl font-extrabold text-[#001F48] leading-[1.08]">
                  Una plataforma para toda tu <span class="text-[#1D63D6]">gestión educativa</span>
                </h2>
                <p class="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                  Supera la información dispersa, los trámites manuales y el descontrol de cobranzas
                  centralizando cada área de tu institución en tiempo real.
                </p>
              </div>

              <div class="lg:col-span-5">
                <div class="studio-card rounded-2xl p-4 animate-studio-float">
                  <div class="flex items-center justify-between mb-2">
                    <div>
                      <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Impacto Operativo</span>
                      <div class="text-lg font-extrabold text-[#001F48] brochure-heading">Control 100% Centralizado</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">En vivo</span>
                  </div>
                  <svg viewBox="0 0 320 58" class="w-full h-12 overflow-visible">
                    <defs>
                      <linearGradient id="bookTrend" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.22" />
                        <stop offset="100%" stop-color="#2563EB" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 4 50 C 48 44, 74 34, 118 37 C 158 40, 186 20, 228 24 C 262 27, 286 12, 316 6 L 316 56 L 4 56 Z" fill="url(#bookTrend)" />
                    <path d="M 4 50 C 48 44, 74 34, 118 37 C 158 40, 186 20, 228 24 C 262 27, 286 12, 316 6" fill="none" stroke="#1D63D6" stroke-width="2.8" stroke-linecap="round" />
                    <circle cx="316" cy="6" r="4.5" fill="#FF7300" stroke="#FFFFFF" stroke-width="2" />
                  </svg>
                </div>
              </div>
            </div>

            <!-- 4 Tarjetas Colgantes Clicables (NextGen Graphics) -->
            <div class="hanging-rail pt-2">
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                <button
                  v-for="card in transformationCards"
                  :key="card.id"
                  type="button"
                  @click="goToSection(card.target, card.target)"
                  class="hanging-card-wrap text-left cursor-pointer focus:outline-none"
                >
                  <div class="hanging-ring hidden lg:block"></div>
                  <div class="hanging-card p-4 sm:p-5 h-full flex flex-col justify-between">
                    <div>
                      <div class="w-11 h-11 mx-auto rounded-xl bg-blue-50 border border-blue-100 text-[#1D63D6] flex items-center justify-center text-xl mb-3">
                        <i :class="card.icon"></i>
                      </div>
                      <h3 class="text-center text-[11px] font-extrabold tracking-wider text-[#001F48] mb-1.5">
                        {{ card.title }}
                      </h3>
                      <p class="text-center text-[11px] font-semibold text-[#FF7300] mb-1.5">
                        {{ card.challenge }}
                      </p>
                      <p class="text-center text-[11.5px] text-slate-600 leading-snug">
                        {{ card.solution }}
                      </p>
                    </div>
                    <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-center gap-1 text-[11px] font-bold text-[#1D63D6]">
                      <span>Abrir página</span>
                      <i class="fa-light fa-arrow-right text-[10px]"></i>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <!-- CTA Compacto + Barra Azul Sólida de Confianza -->
            <div class="space-y-3">
              <div class="studio-card rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-[#001F48] text-white flex items-center justify-center text-lg shrink-0">
                    <i class="fa-light fa-bullseye-arrow"></i>
                  </div>
                  <div>
                    <div class="text-sm font-extrabold text-[#001F48] brochure-heading">
                      Más tiempo para educar. <span class="text-[#1D63D6]">Más control para crecer.</span>
                    </div>
                    <div class="text-[11px] text-slate-500">SIAPP reemplaza el trabajo manual por gestión integral 100% web.</div>
                  </div>
                </div>
                <button
                  type="button"
                  @click="goToPage(2)"
                  class="shrink-0 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] text-white text-xs font-bold shadow-md shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Conocer SIAPP</span>
                  <i class="fa-light fa-arrow-right"></i>
                </button>
              </div>

              <div class="rounded-xl bg-gradient-to-r from-[#001F48] via-[#1248A8] to-[#1D63D6] text-white px-4 py-2.5 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-semibold">
                <div class="flex items-center justify-center gap-1.5"><i class="fa-light fa-shield-check text-blue-200"></i> Seguro y Confiable</div>
                <div class="flex items-center justify-center gap-1.5"><i class="fa-light fa-cloud text-blue-200"></i> 100% Web Nube</div>
                <div class="flex items-center justify-center gap-1.5"><i class="fa-light fa-bolt text-orange-300"></i> Tiempo Real</div>
                <div class="flex items-center justify-center gap-1.5"><i class="fa-light fa-users text-blue-200"></i> Multi-sede</div>
                <div class="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5"><i class="fa-light fa-headset text-blue-200"></i> Soporte Cercano</div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 3 — CONOCE SIAPP (CICLO INTERACTIVO + CAPTURA REAL)
             =============================================================== -->
        <section
          v-else-if="currentPage === 2"
          key="page-2"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                  <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                  Conoce SIAPP
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Un ecosistema completo, desde la <span class="text-[#1D63D6]">matrícula</span> hasta el egresado
                </h2>
              </div>
              <span class="text-xs font-semibold text-slate-500">Toca cada etapa para ver el flujo</span>
            </div>

            <!-- Selector Interactivo de 5 Etapas -->
            <div
              :class="['studio-card rounded-2xl p-3 sm:p-4 transition-all', activeSpotlight === 'conoce' ? 'is-spotlight' : '']"
            >
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  v-for="(stage, idx) in lifecycleStages"
                  :key="stage.step"
                  type="button"
                  @click="activeStageIdx = idx"
                  :class="[
                    'p-2.5 rounded-xl text-left border transition-all cursor-pointer',
                    activeStageIdx === idx
                      ? 'bg-gradient-to-br from-[#001F48] to-[#1D63D6] text-white border-transparent shadow-md'
                      : 'bg-slate-50 text-[#001F48] border-slate-200/80 hover:bg-blue-50/70'
                  ]"
                >
                  <div class="flex items-center justify-between mb-1">
                    <i :class="[stage.icon, activeStageIdx === idx ? 'text-[#FF9238]' : 'text-[#1D63D6]']" class="text-sm"></i>
                    <span :class="activeStageIdx === idx ? 'text-blue-200' : 'text-slate-400'" class="text-[10px] font-extrabold">
                      {{ stage.step }}
                    </span>
                  </div>
                  <div class="text-[11px] font-bold leading-tight">{{ stage.title }}</div>
                </button>
              </div>

              <transition name="panel-morph" mode="out-in">
                <div
                  :key="activeStage.step"
                  class="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center gap-3"
                >
                  <div class="w-9 h-9 rounded-lg bg-white border border-blue-200 text-[#1D63D6] flex items-center justify-center text-base shrink-0">
                    <i :class="activeStage.icon"></i>
                  </div>
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="text-xs sm:text-sm font-bold text-[#001F48]">{{ activeStage.title }}</span>
                      <span class="px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] text-[10px] font-bold">{{ activeStage.badge }}</span>
                    </div>
                    <p class="text-[11.5px] text-slate-600 mt-0.5 leading-snug">{{ activeStage.detail }}</p>
                  </div>
                </div>
              </transition>
            </div>

            <!-- Split: Captura Real + 4 Instituciones -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7">
                <div
                  @click="openLightbox('/images/sistema/pantalla-principal.png', 'SIAPP — Ficha Integral del Estudiante', 'Navegación Ribbon por áreas: Académico, Bienestar, Tesorería, Contabilidad y Gestión de Sistema.')"
                  class="group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-900/10 bg-white"
                >
                  <div class="bg-[#0F172A] px-3.5 py-2 flex items-center justify-between">
                    <div class="flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                      <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                    </div>
                    <span class="text-[10px] font-mono text-slate-400">plataforma.siapp.edu.pe</span>
                    <span class="text-[10px] font-semibold text-emerald-400">● 100% Web</span>
                  </div>
                  <div class="relative">
                    <img src="/images/sistema/pantalla-principal.png" alt="SIAPP - Ficha de Alumnos" class="w-full h-auto block" />
                    <span class="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-[#001F48]/90 text-white text-[10px] font-semibold flex items-center gap-1 shadow-md">
                      <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar
                    </span>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <div
                  v-for="inst in institutionsList"
                  :key="inst.title"
                  class="studio-card rounded-xl p-3 flex items-start gap-3"
                >
                  <div :class="['w-9 h-9 rounded-lg flex items-center justify-center text-sm shrink-0', inst.accent]">
                    <i :class="inst.icon"></i>
                  </div>
                  <div>
                    <h4 class="text-xs font-bold text-[#001F48]">{{ inst.title }}</h4>
                    <p class="text-[11px] text-slate-600 mt-0.5 leading-snug">{{ inst.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 4 — GESTIÓN ACADÉMICA Y AULA VIRTUAL PROPIA
             =============================================================== -->
        <section
          v-else-if="currentPage === 3"
          key="page-3"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div>
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                Gestión Académica &amp; Pedagógica
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                Precisión académica y <span class="text-[#1D63D6]">aula virtual propia</span> en cada ciclo
              </h2>
            </div>

            <!-- Split Superior: Captura Real + Bloque Aula Virtual Propia -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7">
                <div
                  @click="openLightbox('/images/sistema/captura-academico.png', 'SIAPP — Gestión de Grupos y Unidades Didácticas', 'Configuración de ciclos, turnos, docentes y plantillas de pago.')"
                  class="group cursor-zoom-in"
                >
                  <div class="brochure-laptop__lid">
                    <div class="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1"></div>
                    <div class="relative rounded-md overflow-hidden bg-white">
                      <img src="/images/sistema/captura-academico.png" alt="SIAPP Gestión Académica" class="w-full h-auto block" />
                      <span class="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#001F48]/90 text-white text-[10px] font-semibold flex items-center gap-1">
                        <i class="fa-light fa-magnifying-glass-plus"></i> Ver pantalla
                      </span>
                    </div>
                  </div>
                  <div class="brochure-laptop__base"></div>
                </div>
              </div>

              <div
                :class="[
                  'lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#001F48] via-[#062C6B] to-[#0D449B] text-white p-5 shadow-xl border border-blue-400/20 transition-all',
                  activeSpotlight === 'aula-virtual' ? 'is-spotlight' : ''
                ]"
              >
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF7300]/20 border border-[#FF9238]/40 text-orange-200 text-[10px] font-bold uppercase tracking-wider mb-2.5">
                  <i class="fa-solid fa-sparkles"></i> Aula Virtual Propia
                </span>
                <h3 class="text-lg sm:text-xl font-extrabold leading-tight">
                  Sin plataformas externas: integrada al registro de notas
                </h3>
                <ul class="mt-3 space-y-2 text-xs text-slate-100">
                  <li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i> Lecciones y recursos multimedia organizados.</li>
                  <li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i> Tareas en línea con control de plazos y revisión.</li>
                  <li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i> Exámenes en línea con calificación al instante.</li>
                  <li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-400 mt-0.5"></i> Foros académicos, sesiones y grabaciones.</li>
                </ul>
              </div>
            </div>

            <!-- 6 Capacidades Académicas -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div
                v-for="item in academicFeatures"
                :key="item.id"
                class="studio-card rounded-xl p-3.5 flex flex-col justify-between"
              >
                <div class="flex items-start gap-3">
                  <div :class="['w-9 h-9 rounded-lg border flex items-center justify-center text-base shrink-0', getAccentBadgeClass(item.accent)]">
                    <i :class="item.icon"></i>
                  </div>
                  <div>
                    <h4 class="text-xs sm:text-sm font-bold text-[#001F48] leading-snug">{{ item.title }}</h4>
                    <p class="text-[11px] text-slate-600 mt-0.5 leading-snug">{{ item.desc }}</p>
                  </div>
                </div>
                <div :class="['mt-2 pt-2 border-t border-slate-100 text-[10.5px] font-bold flex items-center gap-1', getAccentTagText(item.accent)]">
                  <i class="fa-solid fa-check text-[9px]"></i> {{ item.tag }}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 5 — GESTIÓN ADMINISTRATIVA, FINANCIERA Y SUNAT
             =============================================================== -->
        <section
          v-else-if="currentPage === 4"
          key="page-4"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600 mb-1">
                  <span class="w-5 h-0.5 bg-emerald-600 rounded-full"></span>
                  Tesorería, Cobranzas &amp; SUNAT
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Control financiero riguroso y <span class="text-[#1D63D6]">cobranzas</span> sin fricciones
                </h2>
              </div>

              <!-- 3 Tabs Interactivos -->
              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                <button
                  type="button"
                  @click="activeFinanceTab = 'pasarela'"
                  :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer', activeFinanceTab === 'pasarela' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500 hover:text-[#001F48]']"
                >
                  Pasarela &amp; Vouchers
                </button>
                <button
                  type="button"
                  @click="activeFinanceTab = 'sunat'"
                  :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer', activeFinanceTab === 'sunat' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500 hover:text-[#001F48]']"
                >
                  Facturación SUNAT
                </button>
                <button
                  type="button"
                  @click="activeFinanceTab = 'cajas'"
                  :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer', activeFinanceTab === 'cajas' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500 hover:text-[#001F48]']"
                >
                  Cajas Multi-sede
                </button>
              </div>
            </div>

            <!-- Visor Financiero Interactivo -->
            <div
              :class="['studio-card rounded-2xl overflow-hidden transition-all', activeSpotlight === 'sunat-panel' ? 'is-spotlight' : '']"
            >
              <div class="bg-[#013267] text-white px-4 py-2 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2 font-bold">
                  <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-4 w-auto" />
                  <span>SIAPP · Tesorería, Cobranzas &amp; SUNAT</span>
                </div>
                <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold">
                  ● Integrado en vivo
                </span>
              </div>

              <transition name="panel-morph" mode="out-in">
                <div v-if="activeFinanceTab === 'pasarela'" key="pasarela" class="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">Recaudación Digital</span>
                    <h3 class="text-lg font-extrabold text-[#001F48] leading-snug">Pagos en línea con Tarjeta, Yape y subida de vouchers</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Recibe cobranzas en línea desde el portal, valida comprobantes subidos por alumnos y envía recordatorios automáticos por correo.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-3.5 space-y-2 text-xs">
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <span class="font-semibold text-[#001F48]">Pensión Mensual · Ciclo III</span>
                      <span class="text-slate-500 hidden sm:inline">Pasarela Yape</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Pagado</span>
                    </div>
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <span class="font-semibold text-[#001F48]">Matrícula Semestral</span>
                      <span class="text-slate-500 hidden sm:inline">Tarjeta Débito/Crédito</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Confirmado</span>
                    </div>
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <span class="font-semibold text-[#001F48]">Comprobante de Transferencia</span>
                      <span class="text-slate-500 hidden sm:inline">Subido desde Portal</span>
                      <span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px]">Validado</span>
                    </div>
                  </div>
                </div>

                <div v-else-if="activeFinanceTab === 'sunat'" key="sunat" class="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D63D6] text-[10px] font-bold">Integración Directa SUNAT / OSE</span>
                    <h3 class="text-lg font-extrabold text-[#001F48] leading-snug">Boletas, facturas y notas de crédito electrónicas al instante</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Generación automática de XML firmado, CDR y PDF con código QR, envío por correo y retransmisión en contingencia.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-3.5 space-y-2 text-xs">
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <strong class="text-[#001F48]">B001-004821</strong>
                      <span class="text-slate-600 hidden sm:inline">Boleta Electrónica · XML + CDR + QR</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <strong class="text-[#001F48]">F001-000914</strong>
                      <span class="text-slate-600 hidden sm:inline">Factura Electrónica · Envío automático</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                    <div class="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                      <strong class="text-[#001F48]">BC01-000112</strong>
                      <span class="text-slate-600 hidden sm:inline">Nota de Crédito · Registro contable</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                  </div>
                </div>

                <div v-else key="cajas" class="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-[#C2410C] text-[10px] font-bold">Trazabilidad Multi-sede</span>
                    <h3 class="text-lg font-extrabold text-[#001F48] leading-snug">Apertura, movimientos y arqueos diarios por cajero</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Controla ingresos, egresos, rendición de gastos, centros de costo y proyección frente a recaudación real.
                    </p>
                  </div>
                  <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="bg-white rounded-xl border border-slate-200 p-3.5">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-extrabold text-[#001F48]">Sede Central · Caja 01</span>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Abierta</span>
                      </div>
                      <p class="text-[11px] text-slate-500">Series B001 · F001 · Arqueo por cajero</p>
                    </div>
                    <div class="bg-white rounded-xl border border-slate-200 p-3.5">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-extrabold text-[#001F48]">Reportes de Gerencia</span>
                        <span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">Excel / PDF</span>
                      </div>
                      <p class="text-[11px] text-slate-500">Morosidad, ingresos y ventas SUNAT</p>
                    </div>
                  </div>
                </div>
              </transition>
            </div>

            <!-- 6 Tarjetas Financieras -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div
                v-for="item in financialFeatures"
                :key="item.id"
                class="studio-card rounded-xl p-3.5 flex flex-col justify-between"
              >
                <div class="flex items-start gap-3">
                  <div :class="['w-9 h-9 rounded-lg border flex items-center justify-center text-base shrink-0', getAccentBadgeClass(item.accent)]">
                    <i :class="item.icon"></i>
                  </div>
                  <div>
                    <h4 class="text-xs sm:text-sm font-bold text-[#001F48] leading-snug">{{ item.title }}</h4>
                    <p class="text-[11px] text-slate-600 mt-0.5 leading-snug">{{ item.desc }}</p>
                  </div>
                </div>
                <div :class="['mt-2 pt-2 border-t border-slate-100 text-[10.5px] font-bold flex items-center gap-1', getAccentTagText(item.accent)]">
                  <i class="fa-solid fa-check text-[9px]"></i> {{ item.tag }}
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 6 — EXPERIENCIA CONECTADA (PORTALES POR ROL)
             =============================================================== -->
        <section
          v-else-if="currentPage === 5"
          key="page-5"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                  <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                  Experiencia Conectada
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Un entorno diseñado para <span class="text-[#1D63D6]">cada rol</span> de tu institución
                </h2>
              </div>

              <!-- Selector de Rol -->
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="role in rolePortals"
                  :key="role.id"
                  type="button"
                  @click="activeRoleId = role.id"
                  :class="[
                    'px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer border',
                    activeRoleId === role.id
                      ? 'bg-[#001F48] text-white border-[#001F48] shadow-md'
                      : 'bg-white text-[#001F48] border-slate-200 hover:border-blue-300'
                  ]"
                >
                  <i :class="[role.icon, activeRoleId === role.id ? 'text-[#FF9238]' : 'text-[#1D63D6]']"></i>
                  <span>{{ role.label }}</span>
                </button>
              </div>
            </div>

            <!-- Panel Dinámico del Rol -->
            <transition name="panel-morph" mode="out-in">
              <div
                :key="activeRole.id"
                :class="['studio-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center', activeSpotlight === 'conectada' ? 'is-spotlight' : '']"
              >
                <div class="lg:col-span-6 space-y-3">
                  <span :class="['inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r', activeRole.accentClass]">
                    <i :class="activeRole.icon"></i>
                    <span>{{ activeRole.badge }}</span>
                  </span>
                  <h3 class="text-xl sm:text-2xl font-extrabold text-[#001F48] leading-tight">
                    {{ activeRole.headline }}
                  </h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ activeRole.summary }}</p>
                  <ul class="space-y-2 pt-1">
                    <li v-for="b in activeRole.bullets" :key="b" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <span class="w-4 h-4 rounded-full bg-blue-50 border border-blue-200 text-[#1D63D6] flex items-center justify-center text-[9px] mt-0.5 shrink-0">
                        <i class="fa-solid fa-check"></i>
                      </span>
                      <span>{{ b }}</span>
                    </li>
                  </ul>
                </div>

                <div class="lg:col-span-6 flex flex-col items-center justify-center">
                  <div v-if="activeRole.id === 'docente'" class="flex flex-col items-center">
                    <div
                      @click="openLightbox('/images/sistema/pantalla-movil.png', 'SIAPP — Portal Docente Móvil', 'Captura real del panel móvil del docente con sesiones del día y asistencia.')"
                      class="w-44 sm:w-52 bg-slate-950 p-2 rounded-[2rem] border-[3px] border-slate-700 shadow-2xl cursor-zoom-in hover:scale-[1.02] transition-transform"
                    >
                      <div class="rounded-[1.55rem] overflow-hidden bg-[#002352]">
                        <div class="h-4 px-3 flex items-center justify-between text-[8px] font-bold text-white/90">
                          <span>9:41</span>
                          <span class="w-10 h-2 rounded-full bg-black"></span>
                          <i class="fa-solid fa-wifi text-[7px]"></i>
                        </div>
                        <img src="/images/sistema/pantalla-movil.png" alt="SIAPP Portal Docente Móvil" class="w-full h-auto block" />
                      </div>
                    </div>
                    <span class="mt-2 text-[11px] text-slate-500 font-medium">{{ activeRole.deviceNote }}</span>
                  </div>

                  <div v-else-if="activeRole.id === 'admin'" class="w-full">
                    <div
                      @click="openLightbox('/images/sistema/pantalla-principal.png', 'SIAPP — Panel Administrativo Multi-sede', 'Captura real del entorno administrativo con permisos granulares por perfil.')"
                      class="rounded-xl overflow-hidden border border-slate-200 shadow-lg cursor-zoom-in bg-white"
                    >
                      <img src="/images/sistema/pantalla-principal.png" alt="SIAPP Panel Administrativo" class="w-full h-auto block" />
                    </div>
                    <div class="mt-2 text-center text-[11px] text-slate-500 font-medium">{{ activeRole.deviceNote }}</div>
                  </div>

                  <div v-else class="w-full">
                    <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-[#F4F7FC]">
                      <div class="bg-[#013267] text-white px-4 py-2 flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2 font-bold">
                          <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-4 w-auto" />
                          <span>siapp · Portal Estudiante</span>
                        </div>
                        <span class="text-[10px] text-blue-200">Web &amp; Móvil 24/7</span>
                      </div>
                      <div class="p-3.5 space-y-2.5">
                        <div class="rounded-xl bg-gradient-to-r from-[#3B5BDB] via-[#7048E8] to-[#D6336C] text-white p-3.5">
                          <span class="text-[9px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">Portal Estudiante</span>
                          <div class="text-base font-extrabold mt-1.5 brochure-heading">¡Bienvenido a tu panel académico!</div>
                          <p class="text-[11px] text-white/90">Cursos, lecciones, tareas, exámenes en línea, horarios y estado financiero.</p>
                        </div>
                        <div class="grid grid-cols-4 gap-2">
                          <div class="bg-white rounded-lg p-2 border border-slate-200">
                            <div class="text-[9px] font-bold text-slate-400 uppercase">Cursos</div>
                            <div class="text-xs font-extrabold text-[#1D63D6]">Activos</div>
                          </div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200">
                            <div class="text-[9px] font-bold text-slate-400 uppercase">Exámenes</div>
                            <div class="text-xs font-extrabold text-[#FF7300]">Al instante</div>
                          </div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200">
                            <div class="text-[9px] font-bold text-slate-400 uppercase">Asistencia</div>
                            <div class="text-xs font-extrabold text-indigo-600">En vivo</div>
                          </div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200">
                            <div class="text-[9px] font-bold text-slate-400 uppercase">Pagos</div>
                            <div class="text-xs font-extrabold text-emerald-600">Al día</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="mt-2 text-center text-[11px] text-slate-500 font-medium">{{ activeRole.deviceNote }}</div>
                  </div>
                </div>
              </div>
            </transition>

            <!-- Tira de comunicación -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div class="studio-card rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <i class="fa-light fa-bullhorn text-[#1D63D6]"></i>
                <span class="text-xs font-bold text-[#001F48]">Avisos segmentados</span>
              </div>
              <div class="studio-card rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <i class="fa-light fa-messages text-[#1D63D6]"></i>
                <span class="text-xs font-bold text-[#001F48]">Foros y mensajería</span>
              </div>
              <div class="studio-card rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <i class="fa-light fa-id-badge text-[#FF7300]"></i>
                <span class="text-xs font-bold text-[#001F48]">Carnetización QR / barras</span>
              </div>
              <div class="studio-card rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <i class="fa-light fa-briefcase text-emerald-600"></i>
                <span class="text-xs font-bold text-[#001F48]">Bolsa de trabajo</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 7 — ¿POR QUÉ ELEGIR SIAPP? Y SOPORTE
             =============================================================== -->
        <section
          v-else-if="currentPage === 6"
          key="page-6"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div>
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                ¿Por qué elegir SIAPP?
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                Una decisión estratégica que aporta <span class="text-[#1D63D6]">orden, ahorro y confianza</span>
              </h2>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div
                v-for="ben in executiveBenefits"
                :key="ben.num"
                class="studio-card rounded-xl p-4"
              >
                <div class="flex items-center justify-between mb-2">
                  <div class="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 text-[#FF7300] flex items-center justify-center text-base">
                    <i :class="ben.icon"></i>
                  </div>
                  <span class="text-xl font-extrabold text-slate-200 brochure-heading">{{ ben.num }}</span>
                </div>
                <h4 class="text-xs sm:text-sm font-bold text-[#001F48] mb-1">{{ ben.title }}</h4>
                <p class="text-[11px] text-slate-600 leading-snug">{{ ben.desc }}</p>
              </div>
            </div>

            <!-- Panel Oscuro de Capacitación y Soporte -->
            <div class="rounded-2xl bg-gradient-to-br from-[#041533] via-[#001F48] to-[#0B3578] text-white p-5 shadow-xl relative overflow-hidden">
              <div class="relative z-10">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-white/10">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9238]">Acompañamiento Permanente</span>
                    <h3 class="text-lg sm:text-xl font-extrabold">Capacitación guiada y soporte técnico real</h3>
                  </div>
                  <a
                    :href="waConfig.urlWhatsAppSoporte"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#001F48] hover:bg-blue-50 text-xs font-bold self-start sm:self-auto"
                  >
                    <i class="fa-brands fa-whatsapp text-emerald-600"></i>
                    <span>Hablar con soporte</span>
                  </a>
                </div>

                <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-3.5">
                  <div
                    v-for="ch in supportChannels"
                    :key="ch.title"
                    class="rounded-xl bg-white/[0.06] border border-white/10 p-3"
                  >
                    <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm mb-2', ch.accent]">
                      <i :class="ch.icon"></i>
                    </div>
                    <h4 class="text-xs font-bold text-white">{{ ch.title }}</h4>
                    <p class="text-[10.5px] text-slate-300 mt-0.5 leading-snug">{{ ch.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             PÁGINA 8 — CONTRAPORTADA Y CONTACTO DIRECTO
             =============================================================== -->
        <section
          v-else
          key="page-7"
          class="book-sheet px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="relative z-10 max-w-5xl mx-auto w-full my-auto flex flex-col gap-4">
            <div class="rounded-3xl bg-gradient-to-br from-[#031430] via-[#001F48] to-[#0B3578] text-white p-6 sm:p-9 shadow-2xl relative overflow-hidden">
              <div class="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#FF7300]/22 blur-3xl"></div>
              <div class="pointer-events-none absolute top-6 right-8 w-24 h-20 studio-dots-light opacity-40 hidden sm:block"></div>

              <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                <div class="lg:col-span-7 space-y-4">
                  <div class="inline-flex items-center gap-3">
                    <img src="/images/sistema/isotipoblanco.png" alt="Isotipo SIAPP" class="h-9 w-auto" />
                    <img src="/images/sistema/letraslogodark.png" alt="SIAPP Digitalización Educativa" class="h-8 w-auto" />
                  </div>

                  <h2 class="text-2xl sm:text-4xl font-extrabold leading-[1.08]">
                    Lleva la gestión de tu institución al siguiente nivel
                  </h2>
                  <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                    Agenda una demostración personalizada con nuestro equipo y descubre cómo
                    <strong class="text-white">SIAPP</strong> optimiza tus procesos académicos, tu
                    aula virtual y tus cobranzas desde el primer ciclo.
                  </p>

                  <div class="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      :href="waConfig.urlWhatsAppVentas"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="px-6 py-3 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-xs sm:text-sm font-bold shadow-xl shadow-orange-500/30 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                    >
                      <i class="fa-brands fa-whatsapp text-base"></i>
                      <span>Solicitar Demo por WhatsApp</span>
                    </a>
                    <a
                      href="https://siapp.edu.pe"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2"
                    >
                      <i class="fa-light fa-globe"></i>
                      <span>siapp.edu.pe</span>
                    </a>
                  </div>
                </div>

                <!-- Contacto Directo + QR -->
                <div class="lg:col-span-5">
                  <div class="rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-md p-5 space-y-3.5">
                    <div class="flex items-center gap-3.5">
                      <div class="bg-white rounded-xl p-1.5 shrink-0 shadow-md">
                        <img src="/images/sistema/qr-siapp.svg" alt="Código QR https://siapp.edu.pe" class="w-18 h-18 block" />
                      </div>
                      <div>
                        <div class="text-[11px] font-bold uppercase tracking-wider text-[#FF9238]">Contacto Directo</div>
                        <div class="text-xs sm:text-sm font-bold text-white mt-0.5">Atención a todo el Perú</div>
                        <div class="text-[11px] text-slate-300">Arequipa / Lima, Perú</div>
                      </div>
                    </div>

                    <div class="space-y-2 pt-3 border-t border-white/10 text-xs">
                      <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 text-white hover:text-[#FF9238] font-semibold">
                        <i class="fa-brands fa-whatsapp text-emerald-400 w-4 text-center"></i>
                        <span>{{ waConfig.numeroFormateado }}</span>
                      </a>
                      <a href="mailto:ventas@siapp.edu.pe" class="flex items-center gap-2.5 text-slate-200 hover:text-white">
                        <i class="fa-light fa-envelope text-blue-300 w-4 text-center"></i>
                        <span>ventas@siapp.edu.pe</span>
                      </a>
                      <a href="mailto:soporte@siapp.edu.pe" class="flex items-center gap-2.5 text-slate-200 hover:text-white">
                        <i class="fa-light fa-headset text-blue-300 w-4 text-center"></i>
                        <span>soporte@siapp.edu.pe</span>
                      </a>
                      <a href="https://siapp.edu.pe" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 text-slate-200 hover:text-white">
                        <i class="fa-light fa-globe text-[#FF9238] w-4 text-center"></i>
                        <span>https://siapp.edu.pe</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="relative z-10 mt-6 pt-4 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <div class="font-bold text-white flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-[#FF7300]"></span>
                  <span>{{ POWERED_BY_LABEL }}</span>
                </div>
                <div class="text-slate-300 text-center sm:text-right">
                  Tecnología que transforma la educación, personas que transforman el futuro.
                </div>
              </div>
            </div>

            <!-- Franja azul inferior estilo SmoothAi -->
            <div class="rounded-2xl bg-gradient-to-r from-[#001F48] via-[#1248A8] to-[#1D63D6] text-white py-3 px-5 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs font-semibold">
              <a href="https://siapp.edu.pe" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 hover:text-orange-200">
                <i class="fa-light fa-globe"></i> siapp.edu.pe
              </a>
              <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 hover:text-orange-200">
                <i class="fa-brands fa-whatsapp text-emerald-300"></i> {{ waConfig.numeroFormateado }}
              </a>
              <a href="mailto:ventas@siapp.edu.pe" class="flex items-center gap-1.5 hover:text-orange-200">
                <i class="fa-light fa-envelope"></i> ventas@siapp.edu.pe
              </a>
              <span class="text-blue-100 font-medium">{{ POWERED_BY_LABEL }}</span>
            </div>
          </div>
        </section>
      </transition>
    </main>

    <!-- ===================================================================
         BARRA INFERIOR LIMPIA DE CONTROL DEL LIBRO
         =================================================================== -->
    <footer class="relative z-40 shrink-0 h-12 sm:h-13 px-3 sm:px-6 border-t border-slate-200/70 bg-white/90 backdrop-blur-md flex items-center justify-between gap-3">
      <!-- Progreso del libro en el borde superior -->
      <div class="absolute top-0 left-0 right-0 h-[2px] bg-slate-200/60">
        <div
          class="h-full bg-gradient-to-r from-[#001F48] via-[#1D63D6] to-[#FF7300] transition-all duration-500"
          :style="{ width: `${progressPercent}%` }"
        ></div>
      </div>

      <!-- Izquierda: Botón Anterior + Contador -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          @click="prevPage"
          :disabled="currentPage === 0"
          class="h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl border border-slate-200 bg-white text-[#001F48] hover:border-blue-300 hover:text-[#1D63D6] disabled:opacity-35 disabled:cursor-default text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <i class="fa-light fa-chevron-left"></i>
          <span class="hidden sm:inline">Anterior</span>
        </button>

        <span class="text-xs font-extrabold text-[#001F48] brochure-heading px-1.5">
          {{ currentPageNumber }} <span class="text-slate-400 font-normal">/ {{ totalPagesFormatted }}</span>
        </span>
      </div>

      <!-- Centro: Capítulos clicables (Desktop) o Puntos (Móvil) -->
      <div class="hidden lg:flex items-center gap-1">
        <button
          v-for="(sec, idx) in navSections"
          :key="sec.id"
          type="button"
          @click="goToPage(idx)"
          :class="[
            'px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer',
            currentPage === idx
              ? 'bg-[#001F48] text-white shadow-xs'
              : 'text-slate-500 hover:text-[#001F48] hover:bg-slate-100'
          ]"
        >
          {{ sec.label }}
        </button>
      </div>

      <div class="flex lg:hidden items-center gap-1.5">
        <button
          v-for="(sec, idx) in navSections"
          :key="sec.id"
          type="button"
          @click="goToPage(idx)"
          :aria-label="sec.label"
          :class="[
            'h-2 rounded-full transition-all cursor-pointer',
            currentPage === idx ? 'w-5 bg-[#FF7300]' : 'w-2 bg-slate-300'
          ]"
        ></button>
      </div>

      <!-- Derecha: Botón Siguiente -->
      <button
        type="button"
        @click="nextPage"
        :disabled="currentPage === totalPages - 1"
        :class="[
          'h-8 sm:h-9 px-3 sm:px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-35 disabled:cursor-default',
          currentPage < totalPages - 1
            ? 'bg-[#001F48] text-white hover:bg-[#1D63D6] shadow-sm'
            : 'border border-slate-200 bg-white text-slate-400'
        ]"
      >
        <span class="hidden sm:inline">Siguiente</span>
        <i class="fa-light fa-chevron-right"></i>
      </button>
    </footer>

    <!-- ===================================================================
         VISOR LIGHTBOX PARA INSPECCIONAR CAPTURAS REALES
         =================================================================== -->
    <transition name="lightbox-fade">
      <div
        v-if="lightboxImage"
        @click.self="closeLightbox"
        class="fixed inset-0 z-50 bg-[#020B1C]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      >
        <div class="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20">
          <div class="bg-[#001F48] text-white px-5 py-3.5 flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-bold">{{ lightboxImage.title }}</div>
              <div class="text-xs text-blue-200">{{ lightboxImage.subtitle }}</div>
            </div>
            <button
              type="button"
              @click="closeLightbox"
              aria-label="Cerrar vista ampliada"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <i class="fa-light fa-xmark text-lg"></i>
            </button>
          </div>
          <div class="bg-slate-100 p-3 sm:p-5 max-h-[78vh] overflow-auto flex justify-center">
            <img :src="lightboxImage.src" :alt="lightboxImage.title" class="max-h-[70vh] w-auto rounded-xl shadow-lg" />
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
