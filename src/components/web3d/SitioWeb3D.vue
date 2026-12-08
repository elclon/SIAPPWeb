<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import apiClient from '../../api/axiosConfig';
import {
  DEFAULT_WHATSAPP_CONFIG,
  obtenerConfiguracionWhatsApp
} from '../../services/configuracionService';
import {
  POWERED_BY_LABEL,
  orbitalNodes,
  heroTrustPillars,
  transformationCards,
  lifecycleStages,
  institutionsList,
  academicFeatures,
  rolePortals,
  executiveBenefits,
  supportChannels
} from '../brochure/brochureData';

const waConfig = ref({ ...DEFAULT_WHATSAPP_CONFIG });

// 13 Escenas 3D Interactivas (incluye Nosotros y marca de agua contextual)
const web3DSections = [
  { id: 'inicio', label: 'Inicio', icon: 'fa-light fa-house', group: 'inicio', watermark: 'GESTIONA • ENSEÑA • RECAUDA' },
  { id: 'desafio', label: 'El Desafío', icon: 'fa-light fa-bolt', group: 'plataforma', watermark: 'ORDEN • CONTROL • CRECIMIENTO' },
  { id: 'ciclo', label: 'Ciclo Educativo', icon: 'fa-light fa-arrows-spin', group: 'plataforma', watermark: 'ADMISIÓN • AULA • EGRESO' },
  { id: 'circuito', label: 'Circuito Modular', icon: 'fa-light fa-microchip', group: 'plataforma', watermark: 'SIAPP • CORE • 100% WEB' },
  { id: 'academico', label: 'Académico & Notas', icon: 'fa-light fa-graduation-cap', group: 'modulos', watermark: 'PLANES • HORARIOS • NOTAS' },
  { id: 'aula-virtual', label: 'Aula Virtual Propia', icon: 'fa-light fa-chalkboard-user', group: 'modulos', watermark: 'LECCIONES • TAREAS • EXÁMENES' },
  { id: 'pagos-online', label: 'Pagos Online & Vouchers', icon: 'fa-light fa-credit-card', group: 'modulos', watermark: 'TARJETA • YAPE • VOUCHERS' },
  { id: 'sunat', label: 'SUNAT & Cajas', icon: 'fa-light fa-file-invoice-dollar', group: 'modulos', watermark: 'SUNAT • XML • ARQUEOS' },
  { id: 'carnets-bi', label: 'Carnets, Certificados & BI', icon: 'fa-light fa-id-card', group: 'modulos', watermark: 'CARNETS • QR • REPORTES' },
  { id: 'portales', label: 'Portales 360°', icon: 'fa-light fa-users-class', group: 'plataforma', watermark: 'ADMIN • DOCENTE • ALUMNO' },
  { id: 'nosotros', label: 'Nosotros', icon: 'fa-light fa-building-columns', group: 'nosotros', watermark: 'XERTIC • INGENIERÍA • FUTURO' },
  { id: 'beneficios', label: 'Beneficios & Soporte', icon: 'fa-light fa-award', group: 'beneficios', watermark: 'CONFIANZA • SOPORTE • CALIDAD' },
  { id: 'contacto', label: 'Contacto', icon: 'fa-light fa-paper-plane', group: 'contacto', watermark: 'SIAPP • DEMO • PERÚ' }
];

const plataformaSubmenu = [
  { index: 1, label: 'El Desafío', desc: '4 pilares de transformación', icon: 'fa-light fa-bolt' },
  { index: 2, label: 'Ciclo Educativo', desc: 'De matrícula a egresado', icon: 'fa-light fa-arrows-spin' },
  { index: 3, label: 'Circuito Modular', desc: '6 áreas conectadas al núcleo', icon: 'fa-light fa-microchip' },
  { index: 9, label: 'Portales 360°', desc: 'Admin, Docentes y Alumnos', icon: 'fa-light fa-users-class' }
];

const modulosSubmenu = [
  { index: 4, label: 'Académico & Notas', desc: 'Pesos o equitativo por programa', icon: 'fa-light fa-graduation-cap' },
  { index: 5, label: 'Aula Virtual Propia', desc: 'Lecciones, tareas y exámenes al instante', icon: 'fa-light fa-chalkboard-user' },
  { index: 6, label: 'Pagos Online & Vouchers', desc: 'Tarjeta, Yape y recordatorios', icon: 'fa-light fa-credit-card' },
  { index: 7, label: 'SUNAT & Cajas', desc: 'Boletas, facturas XML/QR y arqueos', icon: 'fa-light fa-file-invoice-dollar' },
  { index: 8, label: 'Carnets, Certificados & BI', desc: 'QR/Barras, firma digital y reportes', icon: 'fa-light fa-id-card' }
];

const currentPage = ref(0);
const totalPages = web3DSections.length;
const transitionName = ref<'scene-next' | 'scene-prev'>('scene-next');
const activeSpotlight = ref<string | null>(null);
const openDropdown = ref<'plataforma' | 'modulos' | null>(null);
const mobileMenuOpen = ref(false);

const currentGroup = computed(() => web3DSections[currentPage.value]?.group ?? 'inicio');
const currentWatermark = computed(
  () => web3DSections[currentPage.value]?.watermark ?? 'GESTIONA • ENSEÑA • RECAUDA'
);

function toggleDropdown(menu: 'plataforma' | 'modulos') {
  openDropdown.value = openDropdown.value === menu ? null : menu;
  mobileMenuOpen.value = false;
}

function closeAllMenus() {
  openDropdown.value = null;
  mobileMenuOpen.value = false;
}

function handleDocumentClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (!target?.closest('[data-header-nav]')) {
    closeAllMenus();
  }
}

// Inclinación 3D interactiva al mover el mouse
const tiltX = ref(0);
const tiltY = ref(0);
const laptopTiltStyle = computed(() => ({
  transform: `perspective(1200px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg)`
}));

function handleStageMouseMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement | null;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  tiltY.value = Number((nx * 8).toFixed(2));
  tiltX.value = Number((-ny * 6).toFixed(2));
}

function resetTilt() {
  tiltX.value = 0;
  tiltY.value = 0;
}

// Estados interactivos de cada escena
const activeStageIdx = ref(0);
const activeCircuitId = ref('academico');
const gradingMode = ref<'pesos' | 'equitativo'>('pesos');
const activeAulaTab = ref<'lecciones' | 'tareas' | 'examen'>('examen');
const selectedQuizOption = ref<number>(1);
const activePayTab = ref<'pasarela' | 'vouchers' | 'recordatorios'>('pasarela');
const activeSunatTab = ref<'sunat' | 'cajas'>('sunat');
const activeCarnetTab = ref<'carnet' | 'certificados'>('carnet');
const activeRoleId = ref<'admin' | 'docente' | 'alumno'>('alumno');
const activeBenefitNum = ref<string>('01');

// Datos Escena 4: Circuito Core (Innoture Solutions)
const circuitModules = [
  {
    id: 'academico',
    title: 'Académico & Notas',
    tag: 'Pesos o Equitativo',
    icon: 'fa-light fa-graduation-cap',
    targetPage: 4,
    desc: 'Matrículas con prerrequisitos, horarios y notas configurables por programa.'
  },
  {
    id: 'aula-virtual',
    title: 'Aula Virtual Propia',
    tag: 'Exámenes al Instante',
    icon: 'fa-light fa-chalkboard-user',
    targetPage: 5,
    desc: 'Lecciones multimedia, entrega de tareas y exámenes con calificación inmediata.'
  },
  {
    id: 'pagos-online',
    title: 'Pagos & Vouchers',
    tag: 'Tarjeta · Yape · Correo',
    icon: 'fa-light fa-credit-card',
    targetPage: 6,
    desc: 'Pasarela en línea, subida de comprobantes y recordatorios por correo.'
  },
  {
    id: 'sunat',
    title: 'Facturación SUNAT',
    tag: 'XML · CDR · QR',
    icon: 'fa-light fa-file-invoice-dollar',
    targetPage: 7,
    desc: 'Boletas, facturas y notas de crédito directas a SUNAT y arqueo de cajas.'
  },
  {
    id: 'carnets-bi',
    title: 'Carnets & Certificados',
    tag: 'QR · Barras · BI',
    icon: 'fa-light fa-id-card',
    targetPage: 8,
    desc: 'Carnetización, asistencia biométrica, certificados firmados y reportes.'
  },
  {
    id: 'portales',
    title: 'Portales 360°',
    tag: 'Admin · Docente · Alumno',
    icon: 'fa-light fa-users-class',
    targetPage: 9,
    desc: 'Comunidad conectada 24/7 desde computadora, tablet o smartphone.'
  }
];

const activeCircuit = computed(
  () => circuitModules.find((c) => c.id === activeCircuitId.value) ?? circuitModules[0]
);

// Simulador Examen Aula Virtual (Escena 6)
const quizOptions = [
  { id: 0, text: 'El docente debe corregir manualmente cada examen', correct: false },
  { id: 1, text: 'Calificación automática al instante conectada al registro de notas', correct: true },
  { id: 2, text: 'Necesita contratar una plataforma externa aparte', correct: false }
];

// Formulario real de contacto (Escena 12)
const contactForm = ref({
  nombreCompleto: '',
  telefono: '',
  nombreInstitucion: '',
  correo: '',
  tipoInstitucion: 'Instituto Superior Tecnológico / Pedagógico',
  mensaje: ''
});
const isSubmitting = ref(false);
const isContactSuccess = ref(false);
const contactError = ref('');

// Lightbox
const lightboxImage = ref<{ src: string; title: string; subtitle: string } | null>(null);

const activeStage = computed(() => lifecycleStages[activeStageIdx.value]);
const activeRole = computed(
  () => rolePortals.find((r) => r.id === activeRoleId.value) ?? rolePortals[2]
);
const activeBenefit = computed(
  () => executiveBenefits.find((b) => b.num === activeBenefitNum.value) ?? executiveBenefits[0]
);
const currentPageNumber = computed(() => String(currentPage.value + 1).padStart(2, '0'));
const totalPagesFormatted = computed(() => String(totalPages).padStart(2, '0'));
const progressPercent = computed(() => ((currentPage.value + 1) / totalPages) * 100);

const computedAverage = computed(() => {
  if (gradingMode.value === 'pesos') {
    return (16 * 0.2 + 18 * 0.3 + 14 * 0.5).toFixed(1);
  }
  return ((16 + 18 + 14) / 3).toFixed(1);
});

const pageMap: Record<string, number> = {
  inicio: 0,
  desafio: 1,
  conoce: 2,
  ciclo: 2,
  circuito: 3,
  academico: 4,
  'aula-virtual': 5,
  financiero: 6,
  'pagos-online': 6,
  sunat: 7,
  'carnets-bi': 8,
  conectada: 9,
  portales: 9,
  nosotros: 10,
  beneficios: 11,
  contacto: 12
};

let spotlightTimer: ReturnType<typeof setTimeout> | null = null;
let wheelCooldown = 0;
let touchStartX = 0;
let touchStartY = 0;
let touchTracking = false;

function goToPage(index: number, highlightKey?: string) {
  const clamped = Math.max(0, Math.min(totalPages - 1, index));
  closeAllMenus();
  resetTilt();
  if (clamped === currentPage.value) {
    if (highlightKey) triggerSpotlight(highlightKey);
    return;
  }

  transitionName.value = clamped > currentPage.value ? 'scene-next' : 'scene-prev';
  currentPage.value = clamped;

  const secId = web3DSections[clamped]?.id;
  if (secId && typeof window !== 'undefined') {
    const nextHash = clamped === 0 ? window.location.pathname : `#${secId}`;
    window.history.replaceState(null, '', nextHash);
  }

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
  const target = e.target as HTMLElement | null;
  if (target?.closest('input, textarea, select')) return;

  const now = Date.now();
  if (now - wheelCooldown < 660) return;

  const sheet = document.querySelector('.scene-3d') as HTMLElement | null;
  const hasVerticalScroll = sheet ? sheet.scrollHeight > sheet.clientHeight + 14 : false;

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
  const activeTag = (document.activeElement?.tagName || '').toLowerCase();
  if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
    return;
  }
  if (lightboxImage.value) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }
  if (e.key === 'Escape') {
    closeAllMenus();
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

const whatsappFallbackUrl = computed(() => {
  const texto = [
    'Hola, quiero solicitar una demo de SIAPP:',
    contactForm.value.nombreCompleto ? `Nombre: ${contactForm.value.nombreCompleto.trim()}` : '',
    contactForm.value.nombreInstitucion ? `Institución: ${contactForm.value.nombreInstitucion.trim()}` : '',
    contactForm.value.telefono ? `Teléfono: ${contactForm.value.telefono.trim()}` : '',
    contactForm.value.correo ? `Correo: ${contactForm.value.correo.trim()}` : '',
    contactForm.value.mensaje ? `Consulta: ${contactForm.value.mensaje.trim()}` : ''
  ]
    .filter(Boolean)
    .join('\n');
  return `https://wa.me/${waConfig.value.numero}?text=${encodeURIComponent(texto)}`;
});

async function handleContactSubmit() {
  if (isSubmitting.value) return;
  contactError.value = '';
  isSubmitting.value = true;
  try {
    const payload = {
      nombreCompleto: contactForm.value.nombreCompleto.trim(),
      telefono: contactForm.value.telefono.trim(),
      nombreInstitucion: contactForm.value.nombreInstitucion.trim(),
      correo: contactForm.value.correo.trim(),
      tipoInstitucion: contactForm.value.tipoInstitucion,
      mensaje: contactForm.value.mensaje ? contactForm.value.mensaje.trim() : ''
    };
    const res = await apiClient.post('/portal-cliente/contacto/enviar-mensaje', payload);
    if (res.data) {
      isContactSuccess.value = true;
    }
  } catch (err: any) {
    if (err.response?.data?.errors) {
      contactError.value = Object.values(err.response.data.errors).flat().join(' ');
    } else if (err.response?.data?.title) {
      contactError.value = err.response.data.title;
    } else {
      contactError.value = 'No pudimos enviar el formulario en este momento. Puedes enviarnos tus datos en un clic por WhatsApp.';
    }
  } finally {
    isSubmitting.value = false;
  }
}

function resetContactForm() {
  contactForm.value = {
    nombreCompleto: '',
    telefono: '',
    nombreInstitucion: '',
    correo: '',
    tipoInstitucion: 'Instituto Superior Tecnológico / Pedagógico',
    mensaje: ''
  };
  isContactSuccess.value = false;
  contactError.value = '';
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
  document.addEventListener('click', handleDocumentClick);

  const initialHash = window.location.hash?.replace('#', '');
  if (initialHash && typeof pageMap[initialHash] === 'number') {
    currentPage.value = pageMap[initialHash];
  }

  try {
    const cfg = await obtenerConfiguracionWhatsApp();
    if (cfg) waConfig.value = cfg;
  } catch {
    // Mantener defaults
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.removeEventListener('click', handleDocumentClick);
  if (spotlightTimer) clearTimeout(spotlightTimer);
});
</script>

<template>
  <div
    class="siapp-3d-app selection:bg-[#1D63D6] selection:text-white"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
    @wheel.passive="handleWheel"
  >
    <div class="stage-spine-left"></div>
    <div class="stage-spine-right"></div>

    <!-- ===================================================================
         BARRA SUPERIOR EN UNA SOLA FILA (LOGO · MENÚ CON SUBMENÚS · TELÉFONO Y ACCIONES)
         =================================================================== -->
    <header data-header-nav class="relative z-50 shrink-0 h-14 px-3 sm:px-5 backdrop-blur-md flex items-center justify-between gap-2">
      <!-- IZQUIERDA: Logo SIAPP -->
      <div class="flex items-center gap-2 shrink-0">
        <button
          type="button"
          @click="goToPage(0)"
          class="flex items-center gap-2 cursor-pointer group shrink-0 focus:outline-none"
          title="Volver al inicio de SIAPP"
        >
          <img src="/images/sistema/isotipoazul.png" alt="SIAPP" class="h-7 w-auto shrink-0 group-hover:scale-105 transition-transform" />
          <img src="/images/sistema/letraslogo.png" alt="SIAPP Digitalización Educativa" class="h-6 w-auto object-contain hidden sm:block" />
        </button>
      </div>

      <!-- CENTRO: Menú de Navegación a la altura del Logo (entre Logo y Teléfono) -->
      <nav aria-label="Menú principal SIAPP" class="hidden xl:flex items-center gap-1 shrink-0">
        <button
          type="button"
          @click="goToPage(0)"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap',
            currentPage === 0
              ? 'bg-[#001F48] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
          ]"
        >
          Inicio
        </button>

        <button
          type="button"
          @click="goToPage(10)"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap',
            currentPage === 10
              ? 'bg-[#001F48] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
          ]"
        >
          Nosotros
        </button>

        <!-- Submenú: Plataforma -->
        <div class="relative">
          <button
            type="button"
            @click.stop="toggleDropdown('plataforma')"
            :class="[
              'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5',
              currentGroup === 'plataforma' || openDropdown === 'plataforma'
                ? 'bg-[#001F48] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
            ]"
          >
            <span>Plataforma</span>
            <i :class="['fa-light fa-chevron-down text-[9px] transition-transform', openDropdown === 'plataforma' ? 'rotate-180' : '']"></i>
          </button>

          <transition name="panel-morph-3d">
            <div
              v-if="openDropdown === 'plataforma'"
              class="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-blue-950/15 p-2 space-y-1 z-50"
            >
              <button
                v-for="item in plataformaSubmenu"
                :key="item.index"
                type="button"
                @click="goToPage(item.index)"
                :class="[
                  'w-full text-left p-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer',
                  currentPage === item.index
                    ? 'bg-[#001F48] text-white'
                    : 'hover:bg-blue-50/80 text-[#001F48]'
                ]"
              >
                <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0', currentPage === item.index ? 'bg-[#FF7300] text-white' : 'bg-blue-50 text-[#1D63D6]']">
                  <i :class="item.icon"></i>
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-extrabold leading-tight">{{ item.label }}</div>
                  <div :class="currentPage === item.index ? 'text-blue-200' : 'text-slate-500'" class="text-[10px] leading-snug mt-0.5">{{ item.desc }}</div>
                </div>
              </button>
            </div>
          </transition>
        </div>

        <!-- Submenú: Módulos -->
        <div class="relative">
          <button
            type="button"
            @click.stop="toggleDropdown('modulos')"
            :class="[
              'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5',
              currentGroup === 'modulos' || openDropdown === 'modulos'
                ? 'bg-[#001F48] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
            ]"
          >
            <span>Módulos</span>
            <i :class="['fa-light fa-chevron-down text-[9px] transition-transform', openDropdown === 'modulos' ? 'rotate-180' : '']"></i>
          </button>

          <transition name="panel-morph-3d">
            <div
              v-if="openDropdown === 'modulos'"
              class="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-blue-950/15 p-2 space-y-1 z-50"
            >
              <button
                v-for="item in modulosSubmenu"
                :key="item.index"
                type="button"
                @click="goToPage(item.index)"
                :class="[
                  'w-full text-left p-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer',
                  currentPage === item.index
                    ? 'bg-[#001F48] text-white'
                    : 'hover:bg-blue-50/80 text-[#001F48]'
                ]"
              >
                <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0', currentPage === item.index ? 'bg-[#FF7300] text-white' : 'bg-blue-50 text-[#1D63D6]']">
                  <i :class="item.icon"></i>
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-extrabold leading-tight">{{ item.label }}</div>
                  <div :class="currentPage === item.index ? 'text-blue-200' : 'text-slate-500'" class="text-[10px] leading-snug mt-0.5">{{ item.desc }}</div>
                </div>
              </button>
            </div>
          </transition>
        </div>

        <button
          type="button"
          @click="goToPage(11)"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap',
            currentPage === 11
              ? 'bg-[#001F48] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
          ]"
        >
          Beneficios
        </button>

        <button
          type="button"
          @click="goToPage(12)"
          :class="[
            'px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap',
            currentPage === 12
              ? 'bg-[#001F48] text-white shadow-xs'
              : 'text-slate-600 hover:text-[#001F48] hover:bg-blue-50/70'
          ]"
        >
          Contacto
        </button>
      </nav>

      <!-- DERECHA: Teléfono + Portal Clientes + Demo + Menú Móvil/Tablet -->
      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <a
          :href="`tel:+${waConfig.numero}`"
          title="Llamar directamente"
          class="h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-slate-100/90 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-[#001F48] hover:text-[#1D63D6] transition-all inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
        >
          <i class="fa-light fa-phone text-[#1D63D6] text-xs"></i>
          <span class="hidden md:inline">{{ waConfig.numeroFormateado }}</span>
        </a>

        <a
          href="/clientes"
          title="Portal de Clientes y Pagos"
          class="h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-amber-50/90 hover:bg-amber-100 border border-amber-300/70 text-amber-800 transition-all inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold whitespace-nowrap"
        >
          <i class="fa-light fa-wallet text-[#FF7300] text-xs"></i>
          <span class="hidden sm:inline">Portal Clientes</span>
        </a>

        <a
          href="/brochure"
          title="Abrir Brochure Presentación"
          class="hidden 2xl:inline-flex h-9 px-3 rounded-full bg-blue-50/90 hover:bg-[#1D63D6] border border-blue-200/80 text-[#1D63D6] hover:text-white transition-all items-center gap-1.5 text-xs font-bold whitespace-nowrap"
        >
          <i class="fa-light fa-book-open-reader text-xs"></i>
          <span>Brochure</span>
        </a>

        <button
          type="button"
          @click="goToPage(12)"
          class="h-8 sm:h-9 px-3 sm:px-3.5 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-[11px] sm:text-xs font-bold shadow-md shadow-orange-500/25 hover:-translate-y-0.5 transition-all inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <i class="fa-light fa-calendar-check text-xs"></i>
          <span class="hidden sm:inline">Solicitar Demo</span>
          <span class="sm:hidden">Demo</span>
        </button>

        <!-- Botón Menú Desplegable (Pantallas < XL) -->
        <button
          type="button"
          @click.stop="mobileMenuOpen = !mobileMenuOpen; openDropdown = null"
          aria-label="Abrir menú de navegación"
          class="xl:hidden h-8 sm:h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 border border-slate-200 text-[#001F48] inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
        >
          <i :class="mobileMenuOpen ? 'fa-light fa-xmark text-sm' : 'fa-light fa-bars text-sm'"></i>
          <span class="hidden sm:inline">Menú</span>
        </button>
      </div>

      <!-- Barra de progreso integrada en el borde inferior del header único -->
      <div class="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-200/60 pointer-events-none">
        <div class="h-full bg-gradient-to-r from-[#001F48] via-[#1D63D6] to-[#FF7300] transition-all duration-500" :style="{ width: `${progressPercent}%` }"></div>
      </div>

      <!-- Panel Desplegable Compacto para Tablet / Móvil (< XL) -->
      <transition name="panel-morph-3d">
        <div
          v-if="mobileMenuOpen"
          class="xl:hidden absolute right-3 top-full mt-2 w-[calc(100vw-24px)] max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-blue-950/20 p-3.5 space-y-3 z-50 max-h-[80vh] overflow-y-auto"
        >
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#1D63D6]">Explorar SIAPP ({{ currentPageNumber }}/{{ totalPagesFormatted }})</span>
            <div class="flex items-center gap-1">
              <button type="button" @click="prevPage" :disabled="currentPage === 0" class="px-2 py-1 rounded-lg border border-slate-200 text-[11px] font-bold text-[#001F48] disabled:opacity-35 cursor-pointer">← Ant</button>
              <button type="button" @click="nextPage" :disabled="currentPage === totalPages - 1" class="px-2 py-1 rounded-lg bg-[#001F48] text-[11px] font-bold text-white disabled:opacity-35 cursor-pointer">Sig →</button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-1.5">
            <button
              v-for="(sec, idx) in web3DSections"
              :key="sec.id"
              type="button"
              @click="goToPage(idx)"
              :class="[
                'text-left px-2.5 py-2 rounded-xl text-[11px] font-bold flex items-center gap-2 transition-all cursor-pointer border',
                currentPage === idx
                  ? 'bg-[#001F48] text-white border-[#001F48]'
                  : 'bg-[#F8FAFE] text-[#001F48] border-slate-200/70 hover:border-blue-300'
              ]"
            >
              <i :class="[sec.icon, currentPage === idx ? 'text-[#FF9238]' : 'text-[#1D63D6]', 'text-xs shrink-0']"></i>
              <span class="truncate">{{ sec.label }}</span>
            </button>
          </div>

          <div class="pt-2 border-t border-slate-100 flex items-center gap-2">
            <a href="/brochure" class="flex-1 py-2 rounded-xl bg-blue-50 border border-blue-200 text-[#1D63D6] text-xs font-bold text-center">
              <i class="fa-light fa-book-open-reader mr-1"></i> Brochure
            </a>
            <a href="/clientes" class="flex-1 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold text-center">
              <i class="fa-light fa-wallet mr-1"></i> Portal Clientes
            </a>
          </div>
        </div>
      </transition>
    </header>

    <!-- ===================================================================
         ESCENARIO PRINCIPAL 3D (13 ESCENAS A PANTALLA COMPLETA SIN SCROLL)
         =================================================================== -->
    <main class="stage-3d">
      <!-- Marca de Agua Tipográfica Gigante Contextual (Estilo Editorial NextGuide) -->
      <div :key="`wm-${currentPage}`" aria-hidden="true" class="scene-watermark">
        {{ currentWatermark }}
      </div>

      <button
        type="button"
        @click="prevPage"
        :disabled="currentPage === 0"
        aria-label="Escena anterior"
        class="hidden md:flex stage-arrow-btn fixed left-4 top-1/2 -translate-y-1/2 z-40"
      >
        <i class="fa-light fa-chevron-left text-base"></i>
      </button>

      <button
        type="button"
        @click="nextPage"
        :disabled="currentPage === totalPages - 1"
        aria-label="Escena siguiente"
        class="hidden md:flex stage-arrow-btn fixed right-4 top-1/2 -translate-y-1/2 z-40"
      >
        <i class="fa-light fa-chevron-right text-base"></i>
      </button>

      <transition :name="transitionName">
        <!-- ===============================================================
             ESCENA 01 — PORTADA 3D & MAPA ORBITAL (SmoothAi + AlgoPage)
             =============================================================== -->
        <section
          v-if="currentPage === 0"
          key="page-0"
          class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4"
          @mousemove="handleStageMouseMove"
          @mouseleave="resetTilt"
        >
          <div class="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#1D63D6]/12 blur-2xl"></div>
          <div class="pointer-events-none absolute -top-16 -right-20 w-72 h-72 rounded-full bg-[#2563EB]/14 blur-3xl"></div>
          <div class="pointer-events-none absolute top-16 right-16 w-24 h-24 studio-dots opacity-55 hidden sm:block"></div>
          <div class="pointer-events-none absolute top-32 left-12 w-20 h-24 studio-dots opacity-50 hidden sm:block"></div>
          <div class="pointer-events-none hidden lg:block absolute top-36 left-16 w-9 h-9 rounded-full orb-3d-blue animate-float-3d opacity-85"></div>
          <div class="pointer-events-none hidden lg:block absolute bottom-28 right-20 w-7 h-7 rounded-full orb-3d-orange animate-float-3d opacity-85"></div>

          <!-- Etiqueta Colgante 2027 -->
          <a
            :href="waConfig.urlWhatsAppVentas"
            target="_blank"
            rel="noopener noreferrer"
            class="promo-hang-3d group absolute top-0 right-3 sm:right-8 lg:right-16 z-30 flex flex-col items-center cursor-pointer no-underline"
          >
            <svg viewBox="0 0 44 38" class="w-8 sm:w-10 h-6 sm:h-9 -mb-2.5 relative z-20 overflow-visible" fill="none">
              <path d="M 22 -4 C 13 6, 15 24, 21 34" stroke="#001F48" stroke-width="2.2" stroke-linecap="round" />
              <path d="M 22 -4 C 31 6, 29 24, 23 34" stroke="#1D63D6" stroke-width="2" stroke-linecap="round" />
            </svg>
            <div class="w-[96px] sm:w-[130px] lg:w-[140px] rounded-2xl overflow-hidden shadow-xl">
              <div class="promo-hang-3d__body p-1.5 sm:p-2 pt-3 sm:pt-3.5 text-center text-white">
                <span class="block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white ring-2 ring-[#001F48]/25 mx-auto mb-1 sm:mb-1.5 shadow-inner"></span>
                <div class="promo-hang-3d__inner px-1.5 py-1.5 sm:px-2 sm:py-2">
                  <div class="text-[7.5px] sm:text-[9px] font-extrabold uppercase tracking-[0.12em] text-orange-50 leading-tight">Alístate para el</div>
                  <div class="text-2xl sm:text-[34px] lg:text-[36px] font-extrabold leading-none tracking-tight siapp-heading mt-0.5">2027</div>
                  <div class="h-px bg-white/55 my-1 sm:my-1.5 mx-1"></div>
                  <div class="text-[7px] sm:text-[8px] font-bold uppercase tracking-wider text-white/95 leading-tight">Digitaliza tu institución</div>
                </div>
              </div>
              <div class="promo-hang-3d__stub px-2 py-1.5 sm:py-2 text-center text-white group-hover:bg-[#1D63D6] transition-colors">
                <span class="text-[7.5px] sm:text-[9px] font-extrabold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1">
                  <span>Solicita Demo</span>
                  <i class="fa-light fa-arrow-right text-[8px]"></i>
                </span>
              </div>
            </div>
          </a>

          <div class="relative z-10 scene-stage-inner flex flex-col items-center">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-blue-200/80 shadow-xs text-[10.5px] sm:text-xs font-bold text-[#001F48] mb-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7300] animate-pulse"></span>
              <span>Gestiona · Enseña · Recauda — 100% Web</span>
            </div>

            <h1 class="text-center text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#001F48] leading-[1.06] max-w-3xl">
              Una sola plataforma,<br />
              <span class="text-[#1D63D6]">control total para tu institución</span>
            </h1>

            <p class="mt-2 text-center text-xs sm:text-sm lg:text-[15px] text-slate-600 max-w-2xl leading-relaxed">
              Con <strong class="text-[#001F48]">SIAPP</strong> integras gestión académica,
              <strong class="text-[#1D63D6]">aula virtual propia</strong>, cobranzas en línea y facturación SUNAT.
              <span class="text-[#FF7300] font-semibold"> Toca cualquier módulo para ver sus características.</span>
            </p>

            <!-- Mapa Orbital 3D + Laptop + Smartphone -->
            <div class="relative w-full max-w-4xl mt-3 sm:mt-4">
              <svg class="hidden md:block pointer-events-none absolute inset-x-0 top-1 w-full h-[270px] z-0" viewBox="0 0 1000 300" fill="none" preserveAspectRatio="xMidYMin meet">
                <path d="M 105 245 A 400 225 0 0 1 895 245" stroke="url(#siappWeb3DArc)" stroke-width="2.2" class="arc-animated" />
                <defs>
                  <linearGradient id="siappWeb3DArc" x1="105" y1="245" x2="895" y2="245" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#1D63D6" stop-opacity="0.25" />
                    <stop offset="0.5" stop-color="#2563EB" stop-opacity="0.88" />
                    <stop offset="1" stop-color="#1D63D6" stop-opacity="0.25" />
                  </linearGradient>
                </defs>
              </svg>

              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 md:gap-2 items-start relative z-20 mb-4 md:mb-0">
                <button type="button" @click="handleOrbitalClick(orbitalNodes[0])" class="orbital-node-3d flex flex-col items-center text-center md:mt-36 px-1">
                  <div class="orbital-circle-3d w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl"><i :class="orbitalNodes[0].icon"></i></div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">{{ orbitalNodes[0].label }}</span>
                </button>
                <button type="button" @click="handleOrbitalClick(orbitalNodes[1])" class="orbital-node-3d flex flex-col items-center text-center md:mt-7 md:-ml-4 px-1">
                  <div class="orbital-circle-3d w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl"><i :class="orbitalNodes[1].icon"></i></div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">{{ orbitalNodes[1].label }}</span>
                </button>
                <button type="button" @click="handleOrbitalClick(orbitalNodes[2])" class="orbital-node-3d orbital-node-3d--featured col-span-2 sm:col-span-1 flex flex-col items-center text-center md:-mt-2 px-1">
                  <div class="orbital-circle-3d w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white text-2xl"><i :class="orbitalNodes[2].icon"></i></div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-extrabold text-[#1D63D6] leading-tight">{{ orbitalNodes[2].label }}</span>
                </button>
                <button type="button" @click="handleOrbitalClick(orbitalNodes[3])" class="orbital-node-3d flex flex-col items-center text-center md:mt-7 md:-mr-4 px-1">
                  <div class="orbital-circle-3d w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl"><i :class="orbitalNodes[3].icon"></i></div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">{{ orbitalNodes[3].label }}</span>
                </button>
                <button type="button" @click="handleOrbitalClick(orbitalNodes[4])" class="orbital-node-3d flex flex-col items-center text-center md:mt-36 px-1">
                  <div class="orbital-circle-3d w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[#1D63D6] text-xl"><i :class="orbitalNodes[4].icon"></i></div>
                  <span class="mt-1.5 text-[11px] sm:text-xs font-bold text-[#001F48] leading-tight">{{ orbitalNodes[4].label }}</span>
                </button>
              </div>

              <div class="relative z-10 max-w-[445px] mx-auto md:-mt-24 px-3">
                <div class="tilt-3d-stage relative" :style="laptopTiltStyle">
                  <div @click="openLightbox('/images/sistema/captura-academico.png', 'SIAPP — Gestión Académica y Grupos', 'Interfaz real 100% web para administrar grupos, unidades didácticas y plantillas de pago.')" class="group cursor-zoom-in">
                    <div class="laptop-3d-lid">
                      <div class="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1"></div>
                      <div class="relative rounded-md overflow-hidden bg-white">
                        <img src="/images/sistema/captura-academico.png" alt="SIAPP - Captura real del sistema" class="w-full h-auto block" />
                        <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-[#001F48]/85 text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar
                        </span>
                      </div>
                    </div>
                    <div class="laptop-3d-base"></div>
                  </div>

                  <div
                    @click.stop="openLightbox('/images/sistema/pantalla-movil.png', 'SIAPP Móvil — Portal Docente y Estudiante', 'Acceso 24/7 desde cualquier smartphone para sesiones, notas, aula virtual y pagos.')"
                    class="hidden sm:block absolute -bottom-3 -right-10 w-24 md:w-28 z-20 cursor-zoom-in hover:scale-105 transition-transform assemble-right assemble-delay-5"
                    style="transform: translateZ(26px);"
                  >
                    <div class="bg-slate-950 p-1.5 rounded-[1.45rem] border-2 border-slate-700 shadow-2xl">
                      <div class="rounded-[1.1rem] overflow-hidden bg-[#002352]">
                        <img src="/images/sistema/pantalla-movil.png" alt="SIAPP Móvil" class="w-full h-auto block" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Barra Blanca de 4 Pilares -->
            <div class="mt-5 sm:mt-6 w-full card-3d rounded-2xl p-3 sm:p-3.5 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 assemble-up assemble-delay-5 assemble-items-stagger">
              <button
                v-for="(pillar, idx) in heroTrustPillars"
                :key="pillar.title"
                type="button"
                @click="goToPage(idx === 0 ? 3 : idx === 1 ? 1 : idx === 2 ? 11 : 12)"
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
             ESCENA 02 — EL DESAFÍO Y TARJETAS COLGANTES 3D (NextGen Graphics)
             =============================================================== -->
        <section v-else-if="currentPage === 1" key="page-1" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="pointer-events-none absolute top-8 right-10 w-24 h-24 studio-dots opacity-55 hidden sm:block"></div>

          <div class="relative z-10 scene-stage-inner flex flex-col gap-4 sm:gap-5">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7 assemble-left assemble-delay-3">
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1.5">
                  <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                  El desafío institucional
                </span>
                <h2 class="text-2xl sm:text-4xl font-extrabold text-[#001F48] leading-[1.08]">
                  Una plataforma para toda tu <span class="text-[#1D63D6]">gestión educativa</span>
                </h2>
                <p class="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                  Supera la información dispersa, los trámites manuales y el descontrol de cobranzas centralizando cada área de tu institución en tiempo real.
                </p>
              </div>

              <div class="lg:col-span-5">
                <div class="card-3d rounded-2xl p-4 animate-float-3d">
                  <div class="flex items-center justify-between mb-2">
                    <div>
                      <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Impacto Operativo</span>
                      <div class="text-lg font-extrabold text-[#001F48] siapp-heading">Control 100% Centralizado</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">En vivo</span>
                  </div>
                  <svg viewBox="0 0 320 58" class="w-full h-12 overflow-visible">
                    <defs>
                      <linearGradient id="web3DTrend" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.22" />
                        <stop offset="100%" stop-color="#2563EB" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 4 50 C 48 44, 74 34, 118 37 C 158 40, 186 20, 228 24 C 262 27, 286 12, 316 6 L 316 56 L 4 56 Z" fill="url(#web3DTrend)" />
                    <path d="M 4 50 C 48 44, 74 34, 118 37 C 158 40, 186 20, 228 24 C 262 27, 286 12, 316 6" fill="none" stroke="#1D63D6" stroke-width="2.8" stroke-linecap="round" />
                    <circle cx="316" cy="6" r="4.5" fill="#FF7300" stroke="#FFFFFF" stroke-width="2" />
                  </svg>
                </div>
              </div>
            </div>

            <div class="hanging-rail-3d pt-2">
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                <button
                  v-for="card in transformationCards"
                  :key="card.id"
                  type="button"
                  @click="goToSection(card.target)"
                  class="hanging-wrap-3d text-left cursor-pointer focus:outline-none"
                >
                  <div class="hanging-ring-3d hidden lg:block"></div>
                  <div class="hanging-card-3d p-4 sm:p-5 h-full flex flex-col justify-between">
                    <div>
                      <div class="w-11 h-11 mx-auto rounded-xl bg-blue-50 border border-blue-100 text-[#1D63D6] flex items-center justify-center text-xl mb-3">
                        <i :class="card.icon"></i>
                      </div>
                      <h3 class="text-center text-[11px] font-extrabold tracking-wider text-[#001F48] mb-1.5">{{ card.title }}</h3>
                      <p class="text-center text-[11px] font-semibold text-[#FF7300] mb-1.5">{{ card.challenge }}</p>
                      <p class="text-center text-[11.5px] text-slate-600 leading-snug">{{ card.solution }}</p>
                    </div>
                    <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-center gap-1 text-[11px] font-bold text-[#1D63D6]">
                      <span>Ir a escena</span>
                      <i class="fa-light fa-arrow-right text-[10px]"></i>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div class="space-y-3">
              <div class="card-3d rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-[#001F48] text-white flex items-center justify-center text-lg shrink-0">
                    <i class="fa-light fa-bullseye-arrow"></i>
                  </div>
                  <div>
                    <div class="text-sm font-extrabold text-[#001F48] siapp-heading">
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
                  <span>Explorar el Ciclo SIAPP</span>
                  <i class="fa-light fa-arrow-right"></i>
                </button>
              </div>

              <div class="rounded-xl bg-gradient-to-r from-[#001F48] via-[#1248A8] to-[#1D63D6] text-white px-4 py-2.5 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-semibold shadow-md assemble-up assemble-delay-5">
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
             ESCENA 03 — CONOCE SIAPP (CICLO DE 5 ETAPAS + INSTITUCIONES)
             =============================================================== -->
        <section v-else-if="currentPage === 2" key="page-2" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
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

            <div class="card-3d rounded-2xl p-3 sm:p-4">
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 assemble-stages">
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
                    <span :class="activeStageIdx === idx ? 'text-blue-200' : 'text-slate-400'" class="text-[10px] font-extrabold">{{ stage.step }}</span>
                  </div>
                  <div class="text-[11px] font-bold leading-tight">{{ stage.title }}</div>
                </button>
              </div>

              <transition name="panel-morph-3d" mode="out-in">
                <div :key="activeStage.step" class="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center gap-3">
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

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7 assemble-left assemble-delay-3">
                <div
                  @click="openLightbox('/images/sistema/pantalla-principal.png', 'SIAPP — Ficha Integral del Estudiante', 'Navegación Ribbon por áreas: Académico, Bienestar, Tesorería, Contabilidad y Gestión de Sistema.')"
                  class="group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-900/12 bg-white hover:scale-[1.01] transition-transform"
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
                <div v-for="inst in institutionsList" :key="inst.title" class="card-3d rounded-xl p-3 flex items-start gap-3">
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
             ESCENA 04 — CIRCUITO MODULAR 3D (Inspirado en Imagen 1 - Innoture)
             =============================================================== -->
        <section
          v-else-if="currentPage === 3"
          key="page-3"
          class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4"
        >
          <div class="pointer-events-none absolute top-10 left-12 w-24 h-24 studio-dots opacity-50 hidden sm:block"></div>
          <div class="pointer-events-none absolute bottom-12 right-12 w-24 h-24 studio-dots opacity-50 hidden sm:block"></div>

          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="text-center max-w-2xl mx-auto">
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                Arquitectura Conectada en Vivo
                <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
              </span>
              <h2 class="text-2xl sm:text-4xl font-extrabold text-[#001F48] leading-tight">
                6 módulos conectados a <span class="text-[#1D63D6]">un solo núcleo SIAPP</span>
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 mt-1">
                Selecciona cualquier módulo del circuito para inspeccionarlo en el núcleo y luego pulsa <strong>Abrir escena</strong>.
              </p>
            </div>

            <!-- Hub Circuito con Líneas SVG Animadas (Contenedor relativo alineado al 100% con las 6 cajas) -->
            <div class="relative py-2">
              <svg
                class="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
                viewBox="0 0 1000 300"
                fill="none"
                preserveAspectRatio="none"
              >
                <!-- Conectores Izquierda (salen del borde derecho exacto de cada caja: x=322 -> entran al bisel de la laptop: x=388) -->
                <path
                  d="M 322 50 L 358 50 L 388 105"
                  :stroke="activeCircuitId === 'academico' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'academico' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />
                <path
                  d="M 322 150 L 388 150"
                  :stroke="activeCircuitId === 'aula-virtual' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'aula-virtual' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />
                <path
                  d="M 322 250 L 358 250 L 388 195"
                  :stroke="activeCircuitId === 'pagos-online' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'pagos-online' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />

                <!-- Conectores Derecha (salen del borde izquierdo exacto de cada caja: x=678 -> entran al bisel de la laptop: x=612) -->
                <path
                  d="M 678 50 L 642 50 L 612 105"
                  :stroke="activeCircuitId === 'sunat' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'sunat' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />
                <path
                  d="M 678 150 L 612 150"
                  :stroke="activeCircuitId === 'carnets-bi' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'carnets-bi' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />
                <path
                  d="M 678 250 L 642 250 L 612 195"
                  :stroke="activeCircuitId === 'portales' ? '#FF7300' : '#2563EB'"
                  :stroke-width="activeCircuitId === 'portales' ? 2.6 : 1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  vector-effect="non-scaling-stroke"
                  class="arc-animated"
                />
              </svg>

              <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <!-- Izquierda: Selecciona el módulo sin cambiar de escena -->
                <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 gap-3 assemble-stagger-left">
                  <button
                    v-for="mod in circuitModules.slice(0, 3)"
                    :key="mod.id"
                    type="button"
                    @click="activeCircuitId = mod.id"
                    :class="[
                      'w-full h-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer',
                      activeCircuitId === mod.id
                        ? 'bg-[#001F48] text-white border-[#FF7300] shadow-lg scale-[1.02]'
                        : 'bg-white text-[#001F48] border-slate-200 hover:border-[#1D63D6] hover:bg-blue-50/40'
                    ]"
                  >
                    <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0', activeCircuitId === mod.id ? 'bg-[#FF7300] text-white' : 'bg-blue-50 text-[#1D63D6]']">
                      <i :class="mod.icon"></i>
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-extrabold siapp-heading leading-tight">{{ mod.title }}</div>
                      <div :class="activeCircuitId === mod.id ? 'text-blue-200' : 'text-slate-500'" class="text-[10.5px] font-semibold mt-0.5">{{ mod.tag }}</div>
                    </div>
                    <i :class="['text-xs', activeCircuitId === mod.id ? 'fa-solid fa-circle-dot text-[#FF9238]' : 'fa-light fa-circle text-slate-300']"></i>
                  </button>
                </div>

                <!-- Centro: Laptop Núcleo 3D con botón estable y clicable -->
                <div class="lg:col-span-4 flex flex-col items-center justify-center py-2 assemble-core">
                  <div class="w-full max-w-[270px] relative z-20">
                    <div class="laptop-3d-lid">
                      <div class="rounded-lg bg-gradient-to-br from-[#020E26] via-[#001F48] to-[#0A357A] p-4 text-center text-white relative overflow-hidden">
                        <div class="pointer-events-none absolute inset-0 studio-dots-light opacity-25"></div>
                        <div class="relative z-10 flex flex-col items-center space-y-2.5">
                          <transition name="panel-morph-3d" mode="out-in">
                            <div :key="activeCircuit.id" class="flex flex-col items-center space-y-2">
                              <div class="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/40 shadow-[0_0_24px_rgba(37,99,235,0.55)] flex items-center justify-center text-2xl text-cyan-300">
                                <i :class="activeCircuit.icon"></i>
                              </div>
                              <div>
                                <span class="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#FF9238]">SIAPP CORE</span>
                                <div class="text-sm font-extrabold siapp-heading mt-0.5">{{ activeCircuit.title }}</div>
                              </div>
                              <p class="text-[10.5px] text-blue-100/90 leading-snug min-h-[30px]">{{ activeCircuit.desc }}</p>
                            </div>
                          </transition>

                          <button
                            type="button"
                            @click.stop="goToPage(activeCircuit.targetPage)"
                            class="relative z-30 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-[11px] font-bold shadow-md shadow-orange-500/30 cursor-pointer transition-all inline-flex items-center gap-1.5"
                          >
                            <span>Abrir escena</span>
                            <i class="fa-light fa-arrow-right text-[10px]"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div class="laptop-3d-base"></div>
                  </div>
                </div>

                <!-- Derecha: Selecciona el módulo sin cambiar de escena -->
                <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 gap-3 assemble-stagger-right">
                  <button
                    v-for="mod in circuitModules.slice(3, 6)"
                    :key="mod.id"
                    type="button"
                    @click="activeCircuitId = mod.id"
                    :class="[
                      'w-full h-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer',
                      activeCircuitId === mod.id
                        ? 'bg-[#001F48] text-white border-[#FF7300] shadow-lg scale-[1.02]'
                        : 'bg-white text-[#001F48] border-slate-200 hover:border-[#1D63D6] hover:bg-blue-50/40'
                    ]"
                  >
                    <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0', activeCircuitId === mod.id ? 'bg-[#FF7300] text-white' : 'bg-blue-50 text-[#1D63D6]']">
                      <i :class="mod.icon"></i>
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-extrabold siapp-heading leading-tight">{{ mod.title }}</div>
                      <div :class="activeCircuitId === mod.id ? 'text-blue-200' : 'text-slate-500'" class="text-[10.5px] font-semibold mt-0.5">{{ mod.tag }}</div>
                    </div>
                    <i :class="['text-xs', activeCircuitId === mod.id ? 'fa-solid fa-circle-dot text-[#FF9238]' : 'fa-light fa-circle text-slate-300']"></i>
                  </button>
                </div>
              </div>
            </div>

            <div class="rounded-xl bg-[#001F48] text-white px-5 py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-[11px] font-semibold">
              <span class="flex items-center gap-1.5"><i class="fa-solid fa-circle-check text-emerald-400"></i> Sincronización en tiempo real</span>
              <span class="flex items-center gap-1.5"><i class="fa-solid fa-circle-check text-emerald-400"></i> Cero hojas de cálculo</span>
              <span class="flex items-center gap-1.5"><i class="fa-solid fa-circle-check text-emerald-400"></i> Multi-sede y multi-programa</span>
              <span class="text-[#FF9238] font-bold">Todo 100% Web</span>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 05 — ACADÉMICO & SIMULADOR DE NOTAS POR PROGRAMA
             =============================================================== -->
        <section v-else-if="currentPage === 4" key="page-4" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div>
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                Gestión Académica &amp; Evaluación Flexible
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                Notas <span class="text-[#1D63D6]">por pesos o equitativas</span> diferenciadas por programa
              </h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div class="lg:col-span-7 assemble-left assemble-delay-3">
                <div
                  @click="openLightbox('/images/sistema/captura-academico.png', 'SIAPP — Gestión Académica y Planes', 'Planes curriculares, grupos, carga lectiva y actas oficiales.')"
                  class="group cursor-zoom-in hover:scale-[1.01] transition-transform"
                >
                  <div class="laptop-3d-lid">
                    <div class="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1"></div>
                    <div class="relative rounded-md overflow-hidden bg-white">
                      <img src="/images/sistema/captura-academico.png" alt="SIAPP Gestión Académica" class="w-full h-auto block" />
                      <span class="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#001F48]/90 text-white text-[10px] font-semibold flex items-center gap-1">
                        <i class="fa-light fa-magnifying-glass-plus"></i> Ver pantalla
                      </span>
                    </div>
                  </div>
                  <div class="laptop-3d-base"></div>
                </div>
              </div>

              <!-- Simulador interactivo de Notas por Programa -->
              <div class="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#001F48] via-[#062C6B] to-[#0D449B] text-white p-5 shadow-xl border border-blue-400/20 space-y-3 assemble-right assemble-delay-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-[#FF7300]/20 border border-[#FF9238]/40 text-orange-200 text-[10px] font-bold uppercase tracking-wider">
                    Simulador en Vivo
                  </span>
                  <div class="inline-flex rounded-lg bg-white/10 p-0.5 text-[10.5px] font-bold">
                    <button
                      type="button"
                      @click="gradingMode = 'pesos'"
                      :class="['px-2.5 py-1 rounded-md cursor-pointer transition-colors', gradingMode === 'pesos' ? 'bg-[#FF7300] text-white' : 'text-blue-200']"
                    >
                      Por Pesos
                    </button>
                    <button
                      type="button"
                      @click="gradingMode = 'equitativo'"
                      :class="['px-2.5 py-1 rounded-md cursor-pointer transition-colors', gradingMode === 'equitativo' ? 'bg-[#1D63D6] text-white' : 'text-blue-200']"
                    >
                      Equitativo
                    </button>
                  </div>
                </div>

                <h3 class="text-base sm:text-lg font-extrabold leading-tight">
                  {{ gradingMode === 'pesos' ? 'Programa Técnico: Evaluación Ponderada' : 'Curso de Extensión: Promedio Equitativo' }}
                </h3>
                <p class="text-[11px] text-blue-100 leading-snug">
                  Cada programa de estudios define su propio esquema de cálculo de notas sin alterar a los demás.
                </p>

                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="rounded-xl bg-white/10 border border-white/15 p-2">
                    <div class="text-[9px] text-blue-200">Práctica</div>
                    <div class="text-base font-extrabold">16</div>
                    <div class="text-[10px] text-[#FF9238] font-bold">{{ gradingMode === 'pesos' ? '20%' : '33.3%' }}</div>
                  </div>
                  <div class="rounded-xl bg-white/10 border border-white/15 p-2">
                    <div class="text-[9px] text-blue-200">Parcial</div>
                    <div class="text-base font-extrabold">18</div>
                    <div class="text-[10px] text-[#FF9238] font-bold">{{ gradingMode === 'pesos' ? '30%' : '33.3%' }}</div>
                  </div>
                  <div class="rounded-xl bg-white/10 border border-white/15 p-2">
                    <div class="text-[9px] text-blue-200">Final</div>
                    <div class="text-base font-extrabold">14</div>
                    <div class="text-[10px] text-[#FF9238] font-bold">{{ gradingMode === 'pesos' ? '50%' : '33.3%' }}</div>
                  </div>
                </div>

                <div class="flex items-center justify-between pt-2.5 border-t border-white/15">
                  <span class="text-xs text-blue-100">Promedio Final Calculado:</span>
                  <span class="text-2xl font-extrabold text-[#FF9238] siapp-heading">{{ computedAverage }}</span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div v-for="item in academicFeatures" :key="item.id" class="card-3d rounded-xl p-3.5 flex flex-col justify-between">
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
             ESCENA 06 — AULA VIRTUAL PROPIA (LECCIONES, TAREAS Y EXÁMENES)
             =============================================================== -->
        <section v-else-if="currentPage === 5" key="page-5" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="pointer-events-none absolute top-10 right-12 w-24 h-24 studio-dots opacity-50 hidden sm:block"></div>

          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                  <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                  Aula Virtual Propia e Integrada
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Lecciones, tareas y <span class="text-[#1D63D6]">exámenes en línea</span> con calificación al instante
                </h2>
              </div>

              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                <button type="button" @click="activeAulaTab = 'lecciones'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeAulaTab === 'lecciones' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Lecciones</button>
                <button type="button" @click="activeAulaTab = 'tareas'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeAulaTab === 'tareas' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Tareas</button>
                <button type="button" @click="activeAulaTab = 'examen'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeAulaTab === 'examen' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Examen en Vivo</button>
              </div>
            </div>

            <!-- Panel Principal Interactivo del Aula Virtual -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div class="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#001F48] via-[#062C6B] to-[#1D63D6] text-white p-6 shadow-xl flex flex-col justify-between assemble-left assemble-delay-2">
                <div class="space-y-3">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF7300]/20 border border-[#FF9238]/40 text-orange-200 text-[10px] font-bold uppercase tracking-wider">
                    <i class="fa-solid fa-sparkles"></i> 100% Propia · Sin Moodle
                  </span>
                  <h3 class="text-xl sm:text-2xl font-extrabold leading-tight">
                    Todo ocurre dentro de SIAPP, sin doble contraseña
                  </h3>
                  <p class="text-xs text-blue-100 leading-relaxed">
                    Al matricular a un alumno, queda inscrito automáticamente en sus cursos del Aula Virtual. Sus entregas y exámenes se sincronizan directo a su registro de notas.
                  </p>
                </div>

                <ul class="mt-4 space-y-2 text-xs text-white/95">
                  <li class="flex items-center gap-2"><i class="fa-solid fa-circle-check text-emerald-400"></i> Lecciones con videos, PDFs y enlaces.</li>
                  <li class="flex items-center gap-2"><i class="fa-solid fa-circle-check text-emerald-400"></i> Tareas con fecha límite y rúbrica docente.</li>
                  <li class="flex items-center gap-2"><i class="fa-solid fa-circle-check text-emerald-400"></i> Exámenes cronometrados con nota al instante.</li>
                </ul>
              </div>

              <!-- Derecha: Demostración interactiva -->
              <div class="lg:col-span-7 card-3d rounded-3xl p-5 sm:p-6 flex flex-col justify-between assemble-right assemble-delay-3">
                <transition name="panel-morph-3d" mode="out-in">
                  <div v-if="activeAulaTab === 'examen'" key="ex" class="space-y-3.5">
                    <div class="flex items-center justify-between">
                      <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF7300]">Prueba Interactiva</span>
                        <h4 class="text-base font-extrabold text-[#001F48]">Examen en Línea · Calificación al Instante</h4>
                      </div>
                      <span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
                        {{ selectedQuizOption === 1 ? 'Nota: 20 / 20' : 'Intenta elegir' }}
                      </span>
                    </div>

                    <p class="text-xs sm:text-sm font-semibold text-slate-700 bg-[#F5F8FD] p-3 rounded-xl border border-blue-100">
                      ¿Cómo se califican los exámenes en línea dentro del Aula Virtual propia de SIAPP?
                    </p>

                    <div class="space-y-2">
                      <button
                        v-for="opt in quizOptions"
                        :key="opt.id"
                        type="button"
                        @click="selectedQuizOption = opt.id"
                        :class="[
                          'w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-between gap-2 cursor-pointer',
                          selectedQuizOption === opt.id
                            ? opt.correct
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900 shadow-xs'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D63D6]'
                        ]"
                      >
                        <span>{{ opt.text }}</span>
                        <i
                          v-if="selectedQuizOption === opt.id"
                          :class="opt.correct ? 'fa-solid fa-circle-check text-emerald-600' : 'fa-solid fa-circle-xmark text-rose-500'"
                        ></i>
                      </button>
                    </div>

                    <div class="rounded-xl bg-[#001F48] text-white px-4 py-2.5 flex items-center justify-between text-xs">
                      <span>{{ selectedQuizOption === 1 ? '¡Calificado al instante y sincronizado al promedio!' : 'Selecciona la alternativa correcta.' }}</span>
                      <span class="font-extrabold text-[#FF9238]">Automático</span>
                    </div>
                  </div>

                  <div v-else-if="activeAulaTab === 'lecciones'" key="lec" class="space-y-3">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#1D63D6]">Contenido Estructurado</span>
                    <h4 class="text-base font-extrabold text-[#001F48]">Lecciones y Recursos por Unidad Didáctica</h4>
                    <div class="space-y-2 text-xs">
                      <div class="p-3 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center justify-between">
                        <span class="font-bold text-[#001F48]"><i class="fa-light fa-circle-play text-[#1D63D6] mr-2"></i>Sesión 01: Fundamentos y Video Clase</span>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Completado</span>
                      </div>
                      <div class="p-3 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center justify-between">
                        <span class="font-bold text-[#001F48]"><i class="fa-light fa-file-pdf text-[#FF7300] mr-2"></i>Guía Práctica y Diapositivas PDF</span>
                        <span class="px-2 py-0.5 rounded-full bg-blue-100 text-[#1D63D6] font-bold text-[10px]">Descargable</span>
                      </div>
                      <div class="p-3 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center justify-between">
                        <span class="font-bold text-[#001F48]"><i class="fa-light fa-comments text-indigo-600 mr-2"></i>Foro de Debate Académico</span>
                        <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[10px]">Activo</span>
                      </div>
                    </div>
                  </div>

                  <div v-else key="tar" class="space-y-3">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF7300]">Entregables Digitales</span>
                    <h4 class="text-base font-extrabold text-[#001F48]">Gestión de Tareas con Plazos y Revisión</h4>
                    <div class="space-y-2 text-xs">
                      <div class="p-3 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center justify-between">
                        <span class="font-bold text-[#001F48]">Trabajo Aplicativo 01 · Entrega PDF</span>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Calificado: 19</span>
                      </div>
                      <div class="p-3 rounded-xl bg-[#F5F8FD] border border-blue-100 flex items-center justify-between">
                        <span class="font-bold text-[#001F48]">Caso Práctico · Control de fecha límite</span>
                        <span class="px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] font-bold text-[10px]">Por entregar</span>
                      </div>
                      <p class="text-[11px] text-slate-500 pt-1">
                        El docente revisa, comenta y califica desde su portal; la nota viaja automáticamente al registro del curso.
                      </p>
                    </div>
                  </div>
                </transition>
              </div>
            </div>

            <!-- 3 Tarjetas resumen -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-[#1D63D6] flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-book-open-cover"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">Lecciones Organizadas</div><div class="text-[11px] text-slate-500">Videos, lecturas y grabaciones.</div></div>
              </div>
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7300] flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-file-arrow-up"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">Tareas en Línea</div><div class="text-[11px] text-slate-500">Plazos, archivos y retroalimentación.</div></div>
              </div>
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-bolt"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">Calificación al Instante</div><div class="text-[11px] text-slate-500">Exámenes conectados a actas.</div></div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 07 — COBRANZAS EN LÍNEA, TARJETA/YAPE, VOUCHERS Y CORREOS
             =============================================================== -->
        <section v-else-if="currentPage === 6" key="page-6" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600 mb-1">
                  <span class="w-5 h-0.5 bg-emerald-600 rounded-full"></span>
                  Recaudación Digital Sin Fricciones
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Pagos en línea con <span class="text-[#1D63D6]">Tarjeta o Yape</span>, vouchers y recordatorios
                </h2>
              </div>

              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                <button type="button" @click="activePayTab = 'pasarela'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activePayTab === 'pasarela' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Tarjeta / Yape</button>
                <button type="button" @click="activePayTab = 'vouchers'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activePayTab === 'vouchers' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Subida Vouchers</button>
                <button type="button" @click="activePayTab = 'recordatorios'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activePayTab === 'recordatorios' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Recordatorios</button>
              </div>
            </div>

            <div class="card-3d rounded-3xl overflow-hidden">
              <div class="bg-[#013267] text-white px-5 py-2.5 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2 font-bold">
                  <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-4 w-auto" />
                  <span>SIAPP · Pasarela de Pagos &amp; Gestión de Cobranzas</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold">● 24/7 Activo</span>
              </div>

              <transition name="panel-morph-3d" mode="out-in">
                <div v-if="activePayTab === 'pasarela'" key="p-pas" class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2.5">
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">Pasarela Integrada</span>
                    <h3 class="text-xl font-extrabold text-[#001F48] leading-snug">Cobra pensiones con Tarjeta o Yape al instante</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Tus estudiantes pagan desde su celular o computadora sin hacer colas. El pago se concilia de inmediato y habilita la emisión automática de su boleta SUNAT.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs">
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <span class="font-bold text-[#001F48]">Pensión Mensual · Ciclo III</span>
                      <span class="text-slate-500 hidden sm:inline">Pasarela Yape</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Pagado</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <span class="font-bold text-[#001F48]">Matrícula Semestral</span>
                      <span class="text-slate-500 hidden sm:inline">Visa / Mastercard</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Confirmado</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <span class="font-bold text-[#001F48]">Constancia de Estudios</span>
                      <span class="text-slate-500 hidden sm:inline">Tarjeta Débito</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Emitido</span>
                    </div>
                  </div>
                </div>

                <div v-else-if="activePayTab === 'vouchers'" key="p-vou" class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2.5">
                    <span class="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D63D6] text-[10px] font-bold">Validación Rápida</span>
                    <h3 class="text-xl font-extrabold text-[#001F48] leading-snug">Subida de comprobantes de pago desde el portal</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Los alumnos que realizan depósitos bancarios o transferencias suben la foto de su voucher; tesorería revisa y valida en un clic.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs">
                    <div class="flex items-center justify-between p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                      <div class="flex items-center gap-2.5">
                        <i class="fa-light fa-file-arrow-up text-[#1D63D6] text-lg"></i>
                        <div>
                          <div class="font-bold text-[#001F48]">voucher_bcp_cuota04.jpg</div>
                          <div class="text-[10.5px] text-slate-500">Operación #849201 · Subido por estudiante</div>
                        </div>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aprobado</span>
                    </div>
                    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <span class="text-slate-600">Estado de cuenta actualizado y boleta enviada automáticamente</span>
                      <i class="fa-solid fa-circle-check text-emerald-500"></i>
                    </div>
                  </div>
                </div>

                <div v-else key="p-rec" class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2.5">
                    <span class="px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-[#C2410C] text-[10px] font-bold">Reduce Morosidad</span>
                    <h3 class="text-xl font-extrabold text-[#001F48] leading-snug">Recordatorios de pago por correo electrónico</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Envía recordatorios oportunos de cuotas próximas a vencer o vencidas directamente al correo de cada alumno con sus montos y medios de pago.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs">
                    <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span class="font-extrabold text-[#001F48]"><i class="fa-light fa-envelope-open-text text-[#FF7300] mr-1.5"></i>Recordatorio de Cuota · Ciclo 2027-I</span>
                      <span class="px-2 py-0.5 rounded-full bg-orange-100 text-[#C2410C] font-bold text-[10px]">Enviado</span>
                    </div>
                    <p class="text-slate-600 leading-relaxed">
                      Estimado estudiante, te recordamos que tu cuota mensual vence próximamente. Ingresa a tu portal SIAPP para pagar con Tarjeta, Yape o subir tu comprobante.
                    </p>
                  </div>
                </div>
              </transition>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div class="card-3d rounded-xl p-3.5 text-center">
                <i class="fa-light fa-credit-card text-xl text-[#1D63D6] mb-1.5"></i>
                <div class="text-xs font-extrabold text-[#001F48]">Pasarela Tarjeta &amp; Yape</div>
                <div class="text-[10.5px] text-slate-500 mt-0.5">Cobro online 24/7</div>
              </div>
              <div class="card-3d rounded-xl p-3.5 text-center">
                <i class="fa-light fa-cloud-arrow-up text-xl text-emerald-600 mb-1.5"></i>
                <div class="text-xs font-extrabold text-[#001F48]">Subida de Vouchers</div>
                <div class="text-[10.5px] text-slate-500 mt-0.5">Validación en un clic</div>
              </div>
              <div class="card-3d rounded-xl p-3.5 text-center">
                <i class="fa-light fa-envelope-open-text text-xl text-[#FF7300] mb-1.5"></i>
                <div class="text-xs font-extrabold text-[#001F48]">Recordatorios Correo</div>
                <div class="text-[10.5px] text-slate-500 mt-0.5">Reduce la morosidad</div>
              </div>
              <div class="card-3d rounded-xl p-3.5 text-center">
                <i class="fa-light fa-table-list text-xl text-indigo-600 mb-1.5"></i>
                <div class="text-xs font-extrabold text-[#001F48]">Plantillas de Pago</div>
                <div class="text-[10.5px] text-slate-500 mt-0.5">Cuotas, becas y moras</div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 08 — FACTURACIÓN SUNAT & CAJAS MULTI-SEDE
             =============================================================== -->
        <section v-else-if="currentPage === 7" key="page-7" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                  <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                  Tributación y Control Financiero
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Facturación Electrónica <span class="text-[#1D63D6]">SUNAT</span> y Cajas Multi-sede
                </h2>
              </div>

              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                <button type="button" @click="activeSunatTab = 'sunat'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeSunatTab === 'sunat' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Facturación SUNAT</button>
                <button type="button" @click="activeSunatTab = 'cajas'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeSunatTab === 'cajas' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Cajas Multi-sede</button>
              </div>
            </div>

            <div class="card-3d rounded-3xl overflow-hidden">
              <div class="bg-gradient-to-r from-[#001F48] to-[#0D449B] text-white px-5 py-2.5 flex items-center justify-between text-xs">
                <span class="font-bold"><i class="fa-sharp fa-solid fa-shield-check text-emerald-400 mr-1.5"></i>Conexión Directa Web Services SUNAT / OSE</span>
                <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-[10px] font-bold">100% Homologado</span>
              </div>

              <transition name="panel-morph-3d" mode="out-in">
                <div v-if="activeSunatTab === 'sunat'" key="s-sun" class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2.5">
                    <h3 class="text-xl font-extrabold text-[#001F48] leading-snug">Boletas, Facturas y Notas de Crédito en menos de 2 segundos</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Genera XML firmado, CDR y representación PDF con código QR, envío automático al correo del estudiante y retransmisión inteligente ante contingencias.
                    </p>
                  </div>
                  <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 text-xs">
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <strong class="text-[#001F48]">B001-004821</strong>
                      <span class="text-slate-600 hidden sm:inline">Boleta Electrónica · XML + CDR + QR</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <strong class="text-[#001F48]">F001-000914</strong>
                      <span class="text-slate-600 hidden sm:inline">Factura Electrónica · Envío correo</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                      <strong class="text-[#001F48]">BC01-000112</strong>
                      <span class="text-slate-600 hidden sm:inline">Nota de Crédito · Registro contable</span>
                      <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">Aceptado</span>
                    </div>
                  </div>
                </div>

                <div v-else key="s-caj" class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#F8FAFE]">
                  <div class="lg:col-span-5 space-y-2.5">
                    <h3 class="text-xl font-extrabold text-[#001F48] leading-snug">Apertura, cierres y arqueos diarios por cajero y sede</h3>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Controla múltiples ventanillas, ingresos y egresos, rendición de gastos, centros de costo y cuadre exacto contra bancos.
                    </p>
                  </div>
                  <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="bg-white rounded-2xl border border-slate-200 p-4">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-extrabold text-[#001F48]">Sede Central · Caja 01</span>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Abierta</span>
                      </div>
                      <p class="text-[11px] text-slate-500">Series B001 · F001 · Control por usuario y terminal</p>
                    </div>
                    <div class="bg-white rounded-2xl border border-slate-200 p-4">
                      <div class="flex items-center justify-between mb-1">
                        <span class="text-xs font-extrabold text-[#001F48]">Libro de Ventas SUNAT</span>
                        <span class="px-2 py-0.5 rounded-full bg-blue-100 text-[#1D63D6] text-[10px] font-bold">Excel / PDF</span>
                      </div>
                      <p class="text-[11px] text-slate-500">Reportes tributarios listos para contabilidad</p>
                    </div>
                  </div>
                </div>
              </transition>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-qrcode"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">XML, CDR y PDF con QR</div><div class="text-[11px] text-slate-500">Formatos Ticket y A4 al instante.</div></div>
              </div>
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 text-[#1D63D6] flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-arrows-rotate"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">Retransmisión Automática</div><div class="text-[11px] text-slate-500">Protección ante contingencias.</div></div>
              </div>
              <div class="card-3d rounded-xl p-3.5 flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-orange-50 text-[#FF7300] flex items-center justify-center text-lg shrink-0"><i class="fa-light fa-cash-register"></i></div>
                <div><div class="text-xs font-extrabold text-[#001F48]">Arqueo Exacto Diario</div><div class="text-[11px] text-slate-500">Efectivo, POS, Yape y bancos.</div></div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 09 — CARNETIZACIÓN, ASISTENCIA, CERTIFICADOS Y REPORTES BI
             =============================================================== -->
        <section v-else-if="currentPage === 8" key="page-8" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                  <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                  Identificación, Certificación &amp; Inteligencia
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Carnetización <span class="text-[#1D63D6]">QR/Barras</span>, certificados firmados y reportes BI
                </h2>
              </div>

              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                <button type="button" @click="activeCarnetTab = 'carnet'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeCarnetTab === 'carnet' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Carnets &amp; Asistencia</button>
                <button type="button" @click="activeCarnetTab = 'certificados'" :class="['px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-all', activeCarnetTab === 'certificados' ? 'bg-white text-[#001F48] shadow-xs' : 'text-slate-500']">Certificados &amp; BI</button>
              </div>
            </div>

            <transition name="panel-morph-3d" mode="out-in">
              <div v-if="activeCarnetTab === 'carnet'" key="c-car" class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div class="lg:col-span-7 card-3d rounded-3xl p-6 space-y-3">
                  <span class="px-2.5 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-[10px] font-bold">Control en Puerta &amp; Aula</span>
                  <h3 class="text-xl font-extrabold text-[#001F48]">Carnets institucionales con código de barras y QR</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Imprime masivamente carnets personalizados con tu logo y fotografía del alumno. Compatibles con lectores ópticos para registrar ingreso en puerta, validar matrícula y complementar relojes biométricos.
                  </p>
                  <div class="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                    <div class="p-2.5 rounded-xl bg-[#F5F8FD] border border-blue-100 font-semibold text-[#001F48]"><i class="fa-light fa-barcode-read text-[#1D63D6] mr-1.5"></i>Code 128 / QR óptico</div>
                    <div class="p-2.5 rounded-xl bg-[#F5F8FD] border border-blue-100 font-semibold text-[#001F48]"><i class="fa-light fa-fingerprint text-[#FF7300] mr-1.5"></i>Relojes Biométricos</div>
                  </div>
                </div>

                <!-- Carnet 3D Visual -->
                <div class="lg:col-span-5 flex justify-center assemble-right assemble-delay-3">
                  <div class="w-full max-w-[300px] rounded-3xl bg-gradient-to-br from-[#001F48] via-[#0B3578] to-[#1D63D6] text-white p-5 shadow-2xl border border-blue-400/30 animate-float-3d">
                    <div class="flex items-center justify-between pb-3 border-b border-white/15">
                      <div class="flex items-center gap-2">
                        <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-5 w-auto" />
                        <span class="text-xs font-extrabold tracking-wider">CARNET ESTUDIANTIL</span>
                      </div>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 text-[9px] font-bold">VIGENTE</span>
                    </div>
                    <div class="py-4 flex items-center gap-3.5">
                      <div class="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl shrink-0">
                        <i class="fa-solid fa-user-graduate"></i>
                      </div>
                      <div>
                        <div class="text-sm font-extrabold siapp-heading">Estudiante Regular</div>
                        <div class="text-[11px] text-blue-200">Desarrollo de Sistemas</div>
                        <div class="text-[10px] text-[#FF9238] font-bold mt-0.5">Ciclo 2027-I · Turno Mañana</div>
                      </div>
                    </div>
                    <div class="bg-white text-[#001F48] rounded-xl p-2.5 flex items-center justify-around">
                      <i class="fa-solid fa-barcode text-3xl"></i>
                      <i class="fa-solid fa-qrcode text-2xl text-[#1D63D6]"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div v-else key="c-cert" class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div class="lg:col-span-6 card-3d rounded-3xl p-6 space-y-3">
                  <span class="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D63D6] text-[10px] font-bold">Autenticidad Digital</span>
                  <h3 class="text-xl font-extrabold text-[#001F48]">Certificados con Firma Electrónica y Código QR</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Emite certificados de estudios y constancias de notas con sellos de agua digitales y validación pública inmediata, junto a bolsa de trabajo y seguimiento de egresados.
                  </p>
                </div>
                <div class="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#001F48] to-[#0D449B] text-white p-6 shadow-xl space-y-3">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF9238]">Reportes Gerenciales &amp; MINEDU</span>
                  <div class="grid grid-cols-2 gap-3 text-xs">
                    <div class="rounded-xl bg-white/10 p-3"><div class="font-extrabold">Rankings &amp; Mérito</div><div class="text-[10.5px] text-blue-200 mt-0.5">Por ciclo y carrera</div></div>
                    <div class="rounded-xl bg-white/10 p-3"><div class="font-extrabold">Proyección vs. Real</div><div class="text-[10.5px] text-blue-200 mt-0.5">Ingresos y morosidad</div></div>
                    <div class="rounded-xl bg-white/10 p-3"><div class="font-extrabold">Exportación 1 Clic</div><div class="text-[10.5px] text-blue-200 mt-0.5">Excel y PDF oficial</div></div>
                    <div class="rounded-xl bg-white/10 p-3"><div class="font-extrabold">Bolsa &amp; Egresados</div><div class="text-[10.5px] text-blue-200 mt-0.5">Licenciamiento listo</div></div>
                  </div>
                </div>
              </div>
            </transition>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div class="card-3d rounded-xl p-3 flex items-center gap-2.5"><i class="fa-light fa-id-card text-[#1D63D6]"></i><span class="text-xs font-bold text-[#001F48]">Impresión masiva carnets</span></div>
              <div class="card-3d rounded-xl p-3 flex items-center gap-2.5"><i class="fa-light fa-fingerprint text-[#FF7300]"></i><span class="text-xs font-bold text-[#001F48]">Alertas de inasistencia</span></div>
              <div class="card-3d rounded-xl p-3 flex items-center gap-2.5"><i class="fa-light fa-certificate text-emerald-600"></i><span class="text-xs font-bold text-[#001F48]">Certificados con QR</span></div>
              <div class="card-3d rounded-xl p-3 flex items-center gap-2.5"><i class="fa-light fa-briefcase text-indigo-600"></i><span class="text-xs font-bold text-[#001F48]">Seguimiento egresados</span></div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 10 — PORTALES CONECTADOS 360° POR ROL
             =============================================================== -->
        <section v-else-if="currentPage === 9" key="page-9" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                  <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                  Experiencia Conectada 360°
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                  Un entorno diseñado para <span class="text-[#1D63D6]">cada rol</span> de tu institución
                </h2>
              </div>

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

            <transition name="panel-morph-3d" mode="out-in">
              <div :key="activeRole.id" class="card-3d rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-6 space-y-3">
                  <span :class="['inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r', activeRole.accentClass]">
                    <i :class="activeRole.icon"></i>
                    <span>{{ activeRole.badge }}</span>
                  </span>
                  <h3 class="text-xl sm:text-2xl font-extrabold text-[#001F48] leading-tight">{{ activeRole.headline }}</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ activeRole.summary }}</p>
                  <ul class="space-y-2 pt-1">
                    <li v-for="b in activeRole.bullets" :key="b" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <span class="w-4 h-4 rounded-full bg-blue-50 border border-blue-200 text-[#1D63D6] flex items-center justify-center text-[9px] mt-0.5 shrink-0"><i class="fa-solid fa-check"></i></span>
                      <span>{{ b }}</span>
                    </li>
                  </ul>
                </div>

                <div class="lg:col-span-6 flex flex-col items-center justify-center">
                  <div v-if="activeRole.id === 'docente'" class="flex flex-col items-center">
                    <div
                      @click="openLightbox('/images/sistema/pantalla-movil.png', 'SIAPP — Portal Docente Móvil', 'Captura real del panel móvil del docente con sesiones del día y asistencia.')"
                      class="w-44 sm:w-52 bg-slate-950 p-2 rounded-[2rem] border-[3px] border-slate-700 shadow-2xl cursor-zoom-in hover:scale-[1.03] transition-transform"
                    >
                      <div class="rounded-[1.55rem] overflow-hidden bg-[#002352]">
                        <div class="h-4 px-3 flex items-center justify-between text-[8px] font-bold text-white/90">
                          <span>9:41</span><span class="w-10 h-2 rounded-full bg-black"></span><i class="fa-solid fa-wifi text-[7px]"></i>
                        </div>
                        <img src="/images/sistema/pantalla-movil.png" alt="SIAPP Portal Docente Móvil" class="w-full h-auto block" />
                      </div>
                    </div>
                    <span class="mt-2 text-[11px] text-slate-500 font-medium">{{ activeRole.deviceNote }}</span>
                  </div>

                  <div v-else-if="activeRole.id === 'admin'" class="w-full">
                    <div @click="openLightbox('/images/sistema/pantalla-principal.png', 'SIAPP — Panel Administrativo Multi-sede', 'Captura real del entorno administrativo con permisos granulares por perfil.')" class="rounded-xl overflow-hidden border border-slate-200 shadow-lg cursor-zoom-in bg-white hover:scale-[1.01] transition-transform">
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
                          <div class="text-base font-extrabold mt-1.5 siapp-heading">¡Bienvenido a tu panel académico!</div>
                          <p class="text-[11px] text-white/90">Cursos, lecciones, tareas, exámenes en línea, horarios y pagos con tarjeta/Yape.</p>
                        </div>
                        <div class="grid grid-cols-4 gap-2">
                          <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-[9px] font-bold text-slate-400 uppercase">Cursos</div><div class="text-xs font-extrabold text-[#1D63D6]">Activos</div></div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-[9px] font-bold text-slate-400 uppercase">Exámenes</div><div class="text-xs font-extrabold text-[#FF7300]">Al instante</div></div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-[9px] font-bold text-slate-400 uppercase">Asistencia</div><div class="text-xs font-extrabold text-indigo-600">En vivo</div></div>
                          <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-[9px] font-bold text-slate-400 uppercase">Pagos</div><div class="text-xs font-extrabold text-emerald-600">Al día</div></div>
                        </div>
                      </div>
                    </div>
                    <div class="mt-2 text-center text-[11px] text-slate-500 font-medium">{{ activeRole.deviceNote }}</div>
                  </div>
                </div>
              </div>
            </transition>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div class="card-3d rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"><i class="fa-light fa-bullhorn text-[#1D63D6]"></i><span class="text-xs font-bold text-[#001F48]">Avisos segmentados</span></div>
              <div class="card-3d rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"><i class="fa-light fa-messages text-[#1D63D6]"></i><span class="text-xs font-bold text-[#001F48]">Foros y mensajería</span></div>
              <div class="card-3d rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"><i class="fa-light fa-id-badge text-[#FF7300]"></i><span class="text-xs font-bold text-[#001F48]">Carnetización QR / barras</span></div>
              <div class="card-3d rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"><i class="fa-light fa-briefcase text-emerald-600"></i><span class="text-xs font-bold text-[#001F48]">Bolsa de trabajo</span></div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 11 — NOSOTROS (HISTORIA, MISIÓN, VISIÓN E INGENIERÍA XERTIC)
             =============================================================== -->
        <section v-else-if="currentPage === 10" key="page-10" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="pointer-events-none absolute top-10 right-12 w-24 h-24 studio-dots opacity-50 hidden sm:block"></div>
          <div class="pointer-events-none absolute bottom-12 left-12 w-20 h-20 studio-dots opacity-45 hidden sm:block"></div>

          <div class="relative z-10 scene-stage-inner flex flex-col gap-4">
            <div class="text-center max-w-3xl mx-auto">
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1">
                <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
                Sobre Nosotros · {{ POWERED_BY_LABEL }}
                <span class="w-5 h-0.5 bg-[#FF7300] rounded-full"></span>
              </span>
              <h2 class="text-2xl sm:text-4xl font-extrabold text-[#001F48] leading-tight">
                Impulsando la <span class="text-[#1D63D6]">transformación digital</span> de la educación
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 mt-1">
                Diseñamos tecnología robusta, 100% web y cercana para que directores y docentes dediquen su tiempo a formar profesionales del futuro.
              </p>
            </div>

            <!-- Misión y Visión en Tarjetas 3D -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="card-3d rounded-2xl p-5 flex items-start gap-4">
                <div class="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#1D63D6] flex items-center justify-center text-2xl shrink-0">
                  <i class="fa-light fa-bullseye-arrow"></i>
                </div>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#FF7300]">Nuestro Propósito</span>
                  <h3 class="text-lg font-extrabold text-[#001F48] siapp-heading">Nuestra Misión</h3>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                    Proveer a las instituciones educativas de una plataforma tecnológica sólida, ágil e intuitiva que optimice sus operaciones académicas, integre un aula virtual propia, garantice el control financiero y fortalezca la comunicación con estudiantes y docentes.
                  </p>
                </div>
              </div>

              <div class="card-3d rounded-2xl p-5 flex items-start gap-4">
                <div class="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-[#FF7300] flex items-center justify-center text-2xl shrink-0">
                  <i class="fa-light fa-eye"></i>
                </div>
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#1D63D6]">Nuestro Horizonte</span>
                  <h3 class="text-lg font-extrabold text-[#001F48] siapp-heading">Nuestra Visión</h3>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                    Ser el referente nacional en software de gestión académica e institucional en el Perú y Latinoamérica, reconocidos por nuestra estabilidad, constante innovación y un servicio de soporte cercano y resolutivo.
                  </p>
                </div>
              </div>
            </div>

            <!-- Panel Navy de Alta Ingeniería XERTIC -->
            <div class="rounded-3xl bg-gradient-to-br from-[#031430] via-[#001F48] to-[#0B3578] text-white p-5 sm:p-6 shadow-2xl relative overflow-hidden assemble-up assemble-delay-4">
              <div class="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#FF7300]/20 blur-3xl"></div>
              <div class="relative z-10 space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF9238]">Ingeniería y Respaldo</span>
                    <h3 class="text-lg sm:text-xl font-extrabold siapp-heading">Construido sobre pilares de alta ingeniería y cercanía humana</h3>
                  </div>
                  <button
                    type="button"
                    @click="goToPage(12)"
                    class="shrink-0 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] text-white text-xs font-bold shadow-md hover:-translate-y-0.5 transition-all cursor-pointer self-start sm:self-auto"
                  >
                    Conocer al equipo →
                  </button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 assemble-items-stagger">
                  <div class="rounded-2xl bg-white/[0.06] border border-white/12 p-4 space-y-1.5">
                    <div class="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center text-xl">
                      <i class="fa-light fa-server"></i>
                    </div>
                    <h4 class="text-sm font-extrabold siapp-heading">Arquitectura .NET 10</h4>
                    <p class="text-[11px] text-slate-300 leading-relaxed">
                      Velocidad de procesamiento extrema para miles de transacciones de notas, aula virtual, pagos y asistencias sin caídas.
                    </p>
                  </div>

                  <div class="rounded-2xl bg-white/[0.06] border border-white/12 p-4 space-y-1.5">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xl">
                      <i class="fa-light fa-shield-halved"></i>
                    </div>
                    <h4 class="text-sm font-extrabold siapp-heading">Seguridad y Backups</h4>
                    <p class="text-[11px] text-slate-300 leading-relaxed">
                      Copias de seguridad diarias automatizadas, permisos granulares por perfil y cifrado bajo estándares de seguridad bancaria.
                    </p>
                  </div>

                  <div class="rounded-2xl bg-white/[0.06] border border-white/12 p-4 space-y-1.5">
                    <div class="w-10 h-10 rounded-xl bg-orange-500/20 text-[#FF9238] flex items-center justify-center text-xl">
                      <i class="fa-light fa-headset"></i>
                    </div>
                    <h4 class="text-sm font-extrabold siapp-heading">Soporte Técnico Real</h4>
                    <p class="text-[11px] text-slate-300 leading-relaxed">
                      Atención humana y directa por especialistas que entienden los calendarios y urgencias de cada periodo de matrícula.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 12 — ¿POR QUÉ ELEGIR SIAPP? (Radial Webvie) & SOPORTE
             =============================================================== -->
        <section v-else-if="currentPage === 11" key="page-11" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-3.5">
            <div class="text-center">
              <span class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D63D6] mb-1">
                <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
                ¿Por qué elegir SIAPP?
                <span class="w-5 h-0.5 bg-[#1D63D6] rounded-full"></span>
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] leading-tight">
                Una decisión estratégica que aporta <span class="text-[#1D63D6]">orden, ahorro y confianza</span>
              </h2>
            </div>

            <!-- Bloque Radial Compacto (Webvie Solutions con efecto limpio de selección como Circuito) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
              <div class="lg:col-span-4 space-y-2.5 assemble-stagger-left">
                <button
                  v-for="ben in executiveBenefits.slice(0, 3)"
                  :key="ben.num"
                  type="button"
                  @click="activeBenefitNum = ben.num"
                  :class="[
                    'w-full text-left p-2.5 rounded-2xl border transition-all flex items-start gap-2.5 cursor-pointer',
                    activeBenefitNum === ben.num
                      ? 'bg-[#001F48] text-white border-[#FF7300] shadow-lg scale-[1.02]'
                      : 'bg-white text-[#001F48] border-slate-200 hover:border-[#1D63D6] hover:bg-blue-50/40'
                  ]"
                >
                  <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0', activeBenefitNum === ben.num ? 'bg-[#FF7300] text-white' : 'bg-orange-50 text-[#FF7300]']"><i :class="ben.icon"></i></div>
                  <div class="min-w-0 flex-1">
                    <div class="text-[11.5px] font-bold leading-tight">{{ ben.title }}</div>
                    <p :class="activeBenefitNum === ben.num ? 'text-blue-100' : 'text-slate-500'" class="text-[10px] mt-0.5 leading-snug">{{ ben.desc }}</p>
                  </div>
                </button>
              </div>

              <!-- Núcleo 3D Central -->
              <div class="lg:col-span-4 flex items-center justify-center py-1 assemble-core">
                <div class="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                  <div class="absolute inset-0 rounded-full border-2 border-dashed border-blue-300/80 animate-[spin_28s_linear_infinite]"></div>
                  <div class="relative z-10 w-38 h-38 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#001F48] via-[#0B3578] to-[#1D63D6] text-white shadow-2xl border-4 border-white p-3.5 flex flex-col items-center justify-center text-center">
                    <transition name="panel-morph-3d" mode="out-in">
                      <div :key="activeBenefit.num" class="flex flex-col items-center space-y-1">
                        <div class="w-9 h-9 rounded-xl bg-[#FF7300] text-white flex items-center justify-center text-lg shadow-md"><i :class="activeBenefit.icon"></i></div>
                        <span class="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#FF9238]">Pilar {{ activeBenefit.num }}</span>
                        <div class="text-xs font-extrabold siapp-heading leading-tight">{{ activeBenefit.title }}</div>
                      </div>
                    </transition>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-4 space-y-2.5 assemble-stagger-right">
                <button
                  v-for="ben in executiveBenefits.slice(3, 6)"
                  :key="ben.num"
                  type="button"
                  @click="activeBenefitNum = ben.num"
                  :class="[
                    'w-full text-left p-2.5 rounded-2xl border transition-all flex items-start gap-2.5 cursor-pointer',
                    activeBenefitNum === ben.num
                      ? 'bg-[#001F48] text-white border-[#FF7300] shadow-lg scale-[1.02]'
                      : 'bg-white text-[#001F48] border-slate-200 hover:border-[#1D63D6] hover:bg-blue-50/40'
                  ]"
                >
                  <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0', activeBenefitNum === ben.num ? 'bg-[#FF7300] text-white' : 'bg-orange-50 text-[#FF7300]']"><i :class="ben.icon"></i></div>
                  <div class="min-w-0 flex-1">
                    <div class="text-[11.5px] font-bold leading-tight">{{ ben.title }}</div>
                    <p :class="activeBenefitNum === ben.num ? 'text-blue-100' : 'text-slate-500'" class="text-[10px] mt-0.5 leading-snug">{{ ben.desc }}</p>
                  </div>
                </button>
              </div>
            </div>

            <!-- Panel Oscuro de Capacitación y Soporte -->
            <div class="rounded-2xl bg-gradient-to-br from-[#041533] via-[#001F48] to-[#0B3578] text-white p-4 sm:p-5 shadow-xl assemble-up assemble-delay-5">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9238]">Acompañamiento Permanente</span>
                  <h3 class="text-base sm:text-lg font-extrabold">Capacitación guiada y soporte técnico real</h3>
                </div>
                <a
                  :href="waConfig.urlWhatsAppSoporte"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="shrink-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#001F48] hover:bg-blue-50 text-xs font-bold self-start sm:self-auto"
                >
                  <i class="fa-brands fa-whatsapp text-emerald-600"></i>
                  <span>Hablar con soporte</span>
                </a>
              </div>

              <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3 assemble-items-stagger">
                <div v-for="ch in supportChannels" :key="ch.title" class="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 flex items-start gap-2.5">
                  <div :class="['w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0', ch.accent]"><i :class="ch.icon"></i></div>
                  <div>
                    <h4 class="text-[11.5px] font-bold text-white leading-tight">{{ ch.title }}</h4>
                    <p class="text-[10px] text-slate-300 mt-0.5 leading-snug">{{ ch.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ===============================================================
             ESCENA 13 — CONTACTO DIRECTO, FORMULARIO REAL Y PORTAL CLIENTES
             =============================================================== -->
        <section v-else key="page-12" class="scene-3d px-4 sm:px-8 md:px-16 py-3 sm:py-4">
          <div class="relative z-10 scene-stage-inner flex flex-col gap-3.5">
            <div class="rounded-3xl bg-gradient-to-br from-[#031430] via-[#001F48] to-[#0B3578] text-white p-5 sm:p-7 shadow-2xl relative overflow-hidden">
              <div class="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#FF7300]/22 blur-3xl"></div>
              <div class="pointer-events-none absolute top-6 right-8 w-24 h-20 studio-dots-light opacity-35 hidden sm:block"></div>

              <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-7 space-y-3 assemble-left assemble-delay-2">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF9238]">Agenda tu Demostración</span>
                    <h2 class="text-xl sm:text-3xl font-extrabold leading-tight mt-0.5">
                      Lleva tu institución al siguiente nivel
                    </h2>
                  </div>

                  <div v-if="isContactSuccess" class="rounded-2xl bg-white/10 border border-emerald-400/40 p-5 text-center space-y-3">
                    <div class="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-300 mx-auto flex items-center justify-center text-2xl"><i class="fa-solid fa-check"></i></div>
                    <div class="text-base font-extrabold siapp-heading">¡Solicitud enviada con éxito!</div>
                    <p class="text-xs text-blue-100">
                      Gracias <strong>{{ contactForm.nombreCompleto }}</strong>. Te contactaremos a la brevedad para agendar tu demo.
                    </p>
                    <div class="flex flex-wrap justify-center gap-2 pt-1">
                      <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold inline-flex items-center gap-1.5">
                        <i class="fa-brands fa-whatsapp"></i> Chatear ahora
                      </a>
                      <button type="button" @click="resetContactForm" class="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer">
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>

                  <form v-else @submit.prevent="handleContactSubmit" class="space-y-2.5">
                    <div v-if="contactError" class="p-2.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-100 text-[11px] flex flex-wrap items-center justify-between gap-2">
                      <span>{{ contactError }}</span>
                      <a
                        :href="whatsappFallbackUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="px-2.5 py-1 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold inline-flex items-center gap-1 shrink-0"
                      >
                        <i class="fa-brands fa-whatsapp"></i> Enviar por WhatsApp
                      </a>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input v-model="contactForm.nombreCompleto" type="text" required placeholder="Nombre completo *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 text-xs focus:outline-none focus:border-[#FF9238] focus:bg-white/15" />
                      <input v-model="contactForm.telefono" type="tel" required placeholder="Teléfono / WhatsApp *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 text-xs focus:outline-none focus:border-[#FF9238] focus:bg-white/15" />
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input v-model="contactForm.nombreInstitucion" type="text" required placeholder="Nombre de la institución *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 text-xs focus:outline-none focus:border-[#FF9238] focus:bg-white/15" />
                      <input v-model="contactForm.correo" type="email" required placeholder="Correo electrónico *" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 text-xs focus:outline-none focus:border-[#FF9238] focus:bg-white/15" />
                    </div>

                    <input v-model="contactForm.mensaje" type="text" placeholder="¿Qué módulos te interesan más? (Opcional)" class="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/70 text-xs focus:outline-none focus:border-[#FF9238] focus:bg-white/15" />

                    <div class="flex flex-wrap items-center gap-2.5 pt-1">
                      <button type="submit" :disabled="isSubmitting" class="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] disabled:opacity-60 text-white text-xs font-bold shadow-xl shadow-orange-500/30 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 cursor-pointer">
                        <i :class="isSubmitting ? 'fa-solid fa-spinner fa-spin' : 'fa-light fa-paper-plane'"></i>
                        <span>{{ isSubmitting ? 'Enviando...' : 'Solicitar Demo Gratis' }}</span>
                      </button>
                      <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-full bg-[#25D366]/90 hover:bg-[#25D366] text-white text-xs font-bold transition-all inline-flex items-center gap-1.5">
                        <i class="fa-brands fa-whatsapp text-sm"></i>
                        <span>WhatsApp Directo</span>
                      </a>
                    </div>
                  </form>
                </div>

                <div class="lg:col-span-5 assemble-right assemble-delay-3">
                  <div class="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-md p-4 sm:p-5 space-y-3">
                    <div class="flex items-center gap-3.5">
                      <div class="bg-white rounded-xl p-1.5 shrink-0 shadow-md">
                        <img src="/images/sistema/qr-siapp.svg" alt="Código QR https://siapp.edu.pe" class="w-16 h-16 block" />
                      </div>
                      <div>
                        <div class="text-[10.5px] font-bold uppercase tracking-wider text-[#FF9238]">Contacto Directo</div>
                        <div class="text-sm font-bold text-white mt-0.5">Atención a todo el Perú</div>
                        <div class="text-[11px] text-slate-300">Arequipa / Lima, Perú</div>
                      </div>
                    </div>

                    <div class="space-y-1.5 pt-2.5 border-t border-white/10 text-xs">
                      <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 text-white hover:text-[#FF9238] font-bold">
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
                    </div>

                    <div class="pt-2.5 border-t border-white/10 flex flex-wrap gap-2">
                      <a href="/clientes" class="flex-1 px-3 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-300/40 text-amber-200 text-[11px] font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5">
                        <i class="fa-light fa-wallet"></i><span>Portal Clientes</span>
                      </a>
                      <a href="/brochure" class="flex-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5">
                        <i class="fa-light fa-book-open-reader text-[#FF9238]"></i><span>Ver Brochure</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Franja azul inferior estilo SmoothAi -->
            <div class="rounded-2xl bg-gradient-to-r from-[#001F48] via-[#1248A8] to-[#1D63D6] text-white py-2.5 px-5 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs font-semibold assemble-up assemble-delay-5">
              <a href="https://siapp.edu.pe" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 hover:text-orange-200"><i class="fa-light fa-globe"></i> siapp.edu.pe</a>
              <a :href="waConfig.urlWhatsAppVentas" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 hover:text-orange-200"><i class="fa-brands fa-whatsapp text-emerald-300"></i> {{ waConfig.numeroFormateado }}</a>
              <a href="mailto:ventas@siapp.edu.pe" class="flex items-center gap-1.5 hover:text-orange-200"><i class="fa-light fa-envelope"></i> ventas@siapp.edu.pe</a>
              <span class="text-blue-100 font-medium">{{ POWERED_BY_LABEL }}</span>
            </div>
          </div>
        </section>
      </transition>
    </main>

    <!-- Visor Lightbox -->
    <transition name="lightbox-3d">
      <div v-if="lightboxImage" @click.self="closeLightbox" class="fixed inset-0 z-50 bg-[#020B1C]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8">
        <div class="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20">
          <div class="bg-[#001F48] text-white px-5 py-3.5 flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-bold siapp-heading">{{ lightboxImage.title }}</div>
              <div class="text-xs text-blue-200">{{ lightboxImage.subtitle }}</div>
            </div>
            <button type="button" @click="closeLightbox" class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer" aria-label="Cerrar visor">
              <i class="fa-light fa-xmark text-lg"></i>
            </button>
          </div>
          <div class="p-3 sm:p-5 bg-slate-100 flex items-center justify-center max-h-[80vh] overflow-auto">
            <img :src="lightboxImage.src" :alt="lightboxImage.title" class="max-w-full max-h-[72vh] rounded-xl shadow-lg object-contain" />
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
