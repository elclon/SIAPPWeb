<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  transformationCards,
  lifecycleStages,
  institutionsList
} from '../brochure/brochureData';

const activeCardId = ref<string>(transformationCards[0].id);
const activeStageIdx = ref<number>(0);
const showScreenZoom = ref(false);

const activeCard = computed(
  () => transformationCards.find((c) => c.id === activeCardId.value) ?? transformationCards[0]
);

const activeStage = computed(() => lifecycleStages[activeStageIdx.value]);

const cardMetrics: Record<
  string,
  { kpi1Label: string; kpi1Val: string; kpi2Label: string; kpi2Val: string; kpi3Label: string; kpi3Val: string; moduleTarget: string }
> = {
  'tr-datos': {
    kpi1Label: 'Expedientes Unificados',
    kpi1Val: '100% Web',
    kpi2Label: 'Duplicidad de Datos',
    kpi2Val: '0%',
    kpi3Label: 'Acceso Multi-sede',
    kpi3Val: 'Tiempo real',
    moduleTarget: 'academico'
  },
  'tr-procesos': {
    kpi1Label: 'Ahorro en Matrícula',
    kpi1Val: 'Hasta 70%',
    kpi2Label: 'Calificación Online',
    kpi2Val: 'Al instante',
    kpi3Label: 'Actas y Certificados',
    kpi3Val: '1 clic',
    moduleTarget: 'aula-virtual'
  },
  'tr-cobranzas': {
    kpi1Label: 'Medios Digitales',
    kpi1Val: 'Tarjeta + Yape',
    kpi2Label: 'Emisión SUNAT',
    kpi2Val: '< 2 seg',
    kpi3Label: 'Recordatorios',
    kpi3Val: 'Por correo',
    moduleTarget: 'financiero'
  },
  'tr-seguimiento': {
    kpi1Label: 'Alertas Tempranas',
    kpi1Val: 'Faltas y Deuda',
    kpi2Label: 'Portales Activos',
    kpi2Val: '3 Roles',
    kpi3Label: 'Reportes Gerencia',
    kpi3Val: 'Excel / PDF',
    moduleTarget: 'reportes'
  }
};

const activeMetrics = computed(() => cardMetrics[activeCard.value.id] ?? cardMetrics['tr-datos']);

function jumpToHubModule(moduleId: string) {
  window.dispatchEvent(new CustomEvent('siapp:select-module', { detail: { id: moduleId } }));
  const el = document.querySelector('#hub-modulos');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
</script>

<template>
  <section
    id="ecosistema"
    data-no-reveal
    class="py-18 sm:py-24 bg-white dark:bg-[#050E20] relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
  >
    <!-- Puntos decorativos estudio -->
    <div class="pointer-events-none absolute top-10 right-10 w-28 h-28 siapp-dots opacity-55 hidden lg:block"></div>
    <div class="pointer-events-none absolute bottom-16 left-8 w-24 h-24 siapp-dots opacity-45 hidden lg:block"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <!-- ===============================================================
           BLOQUE 1: TARJETAS COLGANTES + WIDGET DE TENDENCIA (NextGen Graphics)
           =============================================================== -->
      <div class="space-y-8">
        <!-- Cabecera Asimétrica + Widget Flotante -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-3">
            <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FF7300]">
              <span class="w-6 h-0.5 bg-[#FF7300] rounded-full"></span>
              El desafío institucional
            </span>
            <h2 class="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#001F48] dark:text-white leading-[1.08] font-heading">
              Transforma tu operación en una <span class="text-[#1D63D6] dark:text-blue-400">gestión moderna y conectada</span>
            </h2>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Supera las hojas de cálculo, los trámites manuales y el descontrol de cobranzas.
              <strong class="text-[#001F48] dark:text-white">Haz clic en cada tarjeta colgante</strong> para ver el impacto real en tu institución.
            </p>
          </div>

          <div class="lg:col-span-5">
            <div class="siapp-studio-card rounded-2xl p-5 animate-float-slow">
              <div class="flex items-center justify-between mb-2">
                <div>
                  <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Impacto Operativo SIAPP</span>
                  <div class="text-lg sm:text-xl font-extrabold text-[#001F48] dark:text-white font-heading">
                    Control 100% Centralizado
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  En vivo
                </span>
              </div>
              <svg viewBox="0 0 320 66" class="w-full h-14 overflow-visible">
                <defs>
                  <linearGradient id="homeEcoTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#2563EB" stop-opacity="0.26" />
                    <stop offset="100%" stop-color="#2563EB" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path d="M 4 56 C 48 48, 74 36, 118 40 C 158 44, 186 22, 228 26 C 262 29, 286 14, 316 8 L 316 62 L 4 62 Z" fill="url(#homeEcoTrend)" />
                <path d="M 4 56 C 48 48, 74 36, 118 40 C 158 44, 186 22, 228 26 C 262 29, 286 14, 316 8" fill="none" stroke="#1D63D6" stroke-width="3" stroke-linecap="round" />
                <circle cx="316" cy="8" r="5" fill="#FF7300" stroke="#FFFFFF" stroke-width="2" />
              </svg>
              <div class="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>Eficiencia administrativa y académica</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">+100% trazabilidad</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 4 TARJETAS COLGANTES INTERACTIVAS EN RIEL AZUL (NextGen Graphics) -->
        <div class="siapp-hanging-rail pt-2">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              v-for="card in transformationCards"
              :key="card.id"
              type="button"
              @click="activeCardId = card.id"
              :class="[
                'siapp-hanging-wrap text-left cursor-pointer focus:outline-none',
                activeCardId === card.id ? 'is-active' : ''
              ]"
            >
              <div class="siapp-hanging-ring hidden lg:block"></div>
              <div class="siapp-hanging-card p-5 sm:p-6 h-full flex flex-col justify-between">
                <div>
                  <div
                    :class="[
                      'w-12 h-12 mx-auto rounded-2xl border flex items-center justify-center text-xl mb-4 transition-colors',
                      activeCardId === card.id
                        ? 'bg-gradient-to-br from-[#001F48] to-[#1D63D6] text-white border-transparent shadow-md'
                        : 'bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-800/70 text-[#1D63D6] dark:text-blue-400'
                    ]"
                  >
                    <i :class="card.icon"></i>
                  </div>
                  <h3 class="text-center text-xs font-extrabold tracking-wider text-[#001F48] dark:text-white mb-2 font-heading">
                    {{ card.title }}
                  </h3>
                  <p class="text-center text-xs font-bold text-[#FF7300] mb-2">
                    {{ card.challenge }}
                  </p>
                  <p class="text-center text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {{ card.solution }}
                  </p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#1D63D6] dark:text-blue-400">
                  <span>{{ activeCardId === card.id ? 'Seleccionado' : 'Ver impacto' }}</span>
                  <i :class="activeCardId === card.id ? 'fa-solid fa-circle-check text-[#FF7300]' : 'fa-light fa-arrow-right text-[10px]'"></i>
                </div>
              </div>
            </button>
          </div>
        </div>

        <!-- PANEL DINÁMICO DE RESULTADOS (Inspirado en Performance Overview de NextGen) -->
        <transition name="siapp-panel-morph" mode="out-in">
          <div
            :key="activeCard.id"
            class="siapp-studio-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
          >
            <div class="lg:col-span-5 flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-xl bg-[#001F48] text-white flex items-center justify-center text-xl shrink-0">
                <i :class="activeCard.icon"></i>
              </div>
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-[#FF7300]">Solución SIAPP</span>
                <h4 class="text-base sm:text-lg font-extrabold text-[#001F48] dark:text-white font-heading">
                  {{ activeCard.title }}
                </h4>
                <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {{ activeCard.solution }}
                </p>
              </div>
            </div>

            <div class="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div class="rounded-xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 p-3 text-center">
                <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{{ activeMetrics.kpi1Label }}</div>
                <div class="text-sm sm:text-base font-extrabold text-[#001F48] dark:text-white font-heading mt-0.5">{{ activeMetrics.kpi1Val }}</div>
              </div>
              <div class="rounded-xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 p-3 text-center">
                <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{{ activeMetrics.kpi2Label }}</div>
                <div class="text-sm sm:text-base font-extrabold text-[#1D63D6] dark:text-blue-400 font-heading mt-0.5">{{ activeMetrics.kpi2Val }}</div>
              </div>
              <div class="rounded-xl bg-[#F5F8FD] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 p-3 text-center">
                <div class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{{ activeMetrics.kpi3Label }}</div>
                <div class="text-sm sm:text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-heading mt-0.5">{{ activeMetrics.kpi3Val }}</div>
              </div>
            </div>

            <div class="lg:col-span-2 flex justify-start lg:justify-end">
              <button
                type="button"
                @click="jumpToHubModule(activeMetrics.moduleTarget)"
                class="w-full lg:w-auto px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-xs font-bold shadow-md shadow-orange-500/25 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Explorar</span>
                <i class="fa-light fa-arrow-down text-[10px]"></i>
              </button>
            </div>
          </div>
        </transition>

        <!-- Barra Azul Sólida de Confianza (Estilo NextGen Graphics) -->
        <div class="rounded-2xl bg-gradient-to-r from-[#001F48] via-[#1248A8] to-[#1D63D6] text-white px-5 py-3.5 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-bold shadow-lg shadow-blue-950/15">
          <div class="flex items-center justify-center gap-2"><i class="fa-light fa-shield-check text-blue-200"></i> Seguro y Confiable</div>
          <div class="flex items-center justify-center gap-2"><i class="fa-light fa-cloud text-blue-200"></i> 100% Web Nube</div>
          <div class="flex items-center justify-center gap-2"><i class="fa-light fa-bolt text-[#FF9238]"></i> Tiempo Real</div>
          <div class="flex items-center justify-center gap-2"><i class="fa-light fa-users text-blue-200"></i> Multi-sede</div>
          <div class="col-span-2 sm:col-span-1 flex items-center justify-center gap-2"><i class="fa-light fa-headset text-blue-200"></i> Soporte Cercano</div>
        </div>
      </div>

      <!-- ===============================================================
           BLOQUE 2: CICLO DE VIDA INTERACTIVO DE 5 ETAPAS + PERFILES (/brochure pág. 3)
           =============================================================== -->
      <div class="pt-4 space-y-6">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1D63D6] dark:text-blue-400 mb-1.5">
              <span class="w-6 h-0.5 bg-[#1D63D6] rounded-full"></span>
              Ciclo Educativo Completo
            </span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
              Desde la <span class="text-[#1D63D6] dark:text-blue-400">matrícula</span> hasta la titulación y el egresado
            </h2>
          </div>
          <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7300]">
            <i class="fa-light fa-hand-pointer"></i> Toca cada etapa para ver el flujo
          </span>
        </div>

        <!-- Selector Interactivo de 5 Etapas -->
        <div class="siapp-studio-card rounded-3xl p-4 sm:p-5">
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <button
              v-for="(stage, idx) in lifecycleStages"
              :key="stage.step"
              type="button"
              @click="activeStageIdx = idx"
              :class="[
                'p-3 sm:p-3.5 rounded-2xl text-left border transition-all cursor-pointer',
                activeStageIdx === idx
                  ? 'bg-gradient-to-br from-[#001F48] to-[#1D63D6] text-white border-transparent shadow-lg scale-[1.01]'
                  : 'bg-[#F5F8FD] dark:bg-slate-800/80 text-[#001F48] dark:text-slate-200 border-slate-200/80 dark:border-slate-700 hover:border-[#1D63D6]/50 hover:bg-blue-50/70 dark:hover:bg-slate-800'
              ]"
            >
              <div class="flex items-center justify-between mb-1.5">
                <i :class="[stage.icon, activeStageIdx === idx ? 'text-[#FF9238]' : 'text-[#1D63D6] dark:text-blue-400']" class="text-base"></i>
                <span :class="activeStageIdx === idx ? 'text-blue-200' : 'text-slate-400'" class="text-[11px] font-extrabold font-heading">
                  {{ stage.step }}
                </span>
              </div>
              <div class="text-xs font-bold leading-tight">{{ stage.title }}</div>
              <div :class="activeStageIdx === idx ? 'text-blue-100/90' : 'text-slate-500 dark:text-slate-400'" class="text-[10px] mt-0.5 leading-snug hidden sm:block">
                {{ stage.shortDesc }}
              </div>
            </button>
          </div>

          <transition name="siapp-panel-morph" mode="out-in">
            <div
              :key="activeStage.step"
              class="mt-4 p-4 rounded-2xl bg-[#F5F8FD] dark:bg-slate-800/70 border border-blue-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div class="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 text-[#1D63D6] dark:text-blue-400 flex items-center justify-center text-xl shrink-0 shadow-xs">
                <i :class="activeStage.icon"></i>
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-sm sm:text-base font-extrabold text-[#001F48] dark:text-white font-heading">
                    Etapa {{ activeStage.step }} · {{ activeStage.title }}
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/70 text-[#C2410C] dark:text-orange-300 text-[10px] font-bold">
                    {{ activeStage.badge }}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {{ activeStage.detail }}
                </p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  @click="activeStageIdx = (activeStageIdx - 1 + lifecycleStages.length) % lifecycleStages.length"
                  class="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#001F48] dark:text-slate-200 hover:border-[#1D63D6] flex items-center justify-center cursor-pointer"
                  aria-label="Etapa anterior"
                >
                  <i class="fa-light fa-chevron-left text-xs"></i>
                </button>
                <button
                  type="button"
                  @click="activeStageIdx = (activeStageIdx + 1) % lifecycleStages.length"
                  class="w-8 h-8 rounded-full bg-[#001F48] text-white hover:bg-[#1D63D6] flex items-center justify-center cursor-pointer"
                  aria-label="Siguiente etapa"
                >
                  <i class="fa-light fa-chevron-right text-xs"></i>
                </button>
              </div>
            </div>
          </transition>
        </div>

        <!-- Captura Real Interactiva + 4 Perfiles de Instituciones -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div class="lg:col-span-7">
            <div
              @click="showScreenZoom = true"
              class="group cursor-zoom-in rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl shadow-slate-900/10 bg-white dark:bg-slate-900 transition-transform duration-300 hover:scale-[1.01]"
            >
              <div class="bg-[#0F172A] px-4 py-2.5 flex items-center justify-between">
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                </div>
                <span class="text-[11px] font-mono text-slate-300">plataforma.siapp.edu.pe</span>
                <span class="text-[10px] font-bold text-emerald-400">● 100% Web</span>
              </div>
              <div class="relative">
                <img
                  src="/images/sistema/pantalla-principal.png"
                  alt="SIAPP - Ficha Integral del Estudiante"
                  class="w-full h-auto block"
                  loading="lazy"
                />
                <span class="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#001F48]/90 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-lg">
                  <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar pantalla
                </span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div
              v-for="inst in institutionsList"
              :key="inst.title"
              class="siapp-studio-card rounded-2xl p-4 flex items-start gap-3.5"
            >
              <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 shadow-sm', inst.accent]">
                <i :class="inst.icon"></i>
              </div>
              <div>
                <h4 class="text-xs sm:text-sm font-extrabold text-[#001F48] dark:text-white font-heading">
                  {{ inst.title }}
                </h4>
                <p class="text-[11.5px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                  {{ inst.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox pantalla principal -->
    <transition name="siapp-lightbox">
      <div
        v-if="showScreenZoom"
        @click.self="showScreenZoom = false"
        class="fixed inset-0 z-[100] bg-[#020B1C]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      >
        <div class="relative max-w-5xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/20">
          <div class="bg-[#001F48] text-white px-5 py-3.5 flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-bold font-heading">SIAPP — Ficha Integral del Estudiante</div>
              <div class="text-xs text-blue-200">Navegación Ribbon por áreas: Académico, Bienestar, Tesorería, Contabilidad y Gestión de Sistema.</div>
            </div>
            <button
              type="button"
              @click="showScreenZoom = false"
              class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <i class="fa-light fa-xmark text-lg"></i>
            </button>
          </div>
          <div class="p-3 sm:p-5 bg-slate-100 dark:bg-slate-950 flex items-center justify-center max-h-[80vh] overflow-auto">
            <img src="/images/sistema/pantalla-principal.png" alt="SIAPP Ficha del Estudiante" class="max-w-full max-h-[72vh] rounded-xl shadow-lg object-contain" />
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>
