<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { modulos, type ModuloInfo } from './modulosData';

const activeFilter = ref<string>('todos');
const searchQuery = ref<string>('');
const highlightedId = ref<string | null>(null);

const filterPills = [
  { id: 'todos', label: 'Todos los Módulos', icon: 'fa-light fa-grid-2' },
  ...modulos.map((m) => ({
    id: m.id,
    label: m.tag,
    icon: m.icon
  }))
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const filteredModulos = computed<ModuloInfo[]>(() => {
  const q = normalizeText(searchQuery.value);
  return modulos.filter((m) => {
    if (activeFilter.value !== 'todos' && m.id !== activeFilter.value) {
      return false;
    }
    if (!q) return true;
    const haystack = normalizeText(
      `${m.title} ${m.tag} ${m.description} ${m.features.join(' ')}`
    );
    return haystack.includes(q);
  });
});

function selectFilter(id: string) {
  activeFilter.value = id;
  if (id !== 'todos') {
    highlightedId.value = id;
    setTimeout(() => {
      if (highlightedId.value === id) highlightedId.value = null;
    }, 1400);
  }
}

onMounted(() => {
  const hash = window.location.hash?.replace('#', '');
  if (hash && modulos.some((m) => m.id === hash)) {
    highlightedId.value = hash;
    setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
  }
});
</script>

<template>
  <section data-no-reveal class="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
    <!-- Barra Interactiva de Filtros + Búsqueda -->
    <div class="siapp-studio-card rounded-3xl p-4 sm:p-5 space-y-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#001F48] dark:text-blue-300">
          <i class="fa-light fa-filter text-[#FF7300]"></i>
          <span>Explora de forma interactiva ({{ filteredModulos.length }} de {{ modulos.length }})</span>
        </div>

        <div class="relative w-full md:w-80">
          <i class="fa-light fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar: aula virtual, Yape, pesos, SUNAT..."
            class="w-full pl-9 pr-8 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F5F8FD] dark:bg-slate-800 text-xs sm:text-sm text-[#001F48] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D63D6] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition-all"
          />
          <button
            v-if="searchQuery"
            type="button"
            @click="searchQuery = ''"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            aria-label="Limpiar búsqueda"
          >
            <i class="fa-light fa-xmark"></i>
          </button>
        </div>
      </div>

      <!-- Píldoras de Categorías -->
      <div class="flex flex-wrap gap-2">
        <button
          v-for="pill in filterPills"
          :key="pill.id"
          type="button"
          @click="selectFilter(pill.id)"
          :class="[
            'px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer border',
            activeFilter === pill.id
              ? 'bg-[#001F48] dark:bg-[#1D63D6] text-white border-transparent shadow-md'
              : 'bg-white dark:bg-slate-900 text-[#001F48] dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#1D63D6] hover:text-[#1D63D6]'
          ]"
        >
          <i :class="[pill.icon, activeFilter === pill.id ? 'text-[#FF9238]' : 'text-[#1D63D6] dark:text-blue-400']"></i>
          <span>{{ pill.label }}</span>
        </button>
      </div>
    </div>

    <!-- Estado vacío si el filtro no encuentra coincidencias -->
    <div
      v-if="filteredModulos.length === 0"
      class="siapp-studio-card rounded-3xl p-10 text-center space-y-3"
    >
      <div class="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950 text-[#1D63D6] dark:text-blue-400 mx-auto flex items-center justify-center text-2xl">
        <i class="fa-light fa-magnifying-glass"></i>
      </div>
      <h3 class="text-lg font-extrabold text-[#001F48] dark:text-white font-heading">
        No encontramos módulos para "{{ searchQuery }}"
      </h3>
      <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        Prueba con términos como "aula virtual", "exámenes", "Yape", "pesos", "SUNAT" o "carnets".
      </p>
      <button
        type="button"
        @click="searchQuery = ''; activeFilter = 'todos'"
        class="px-5 py-2.5 rounded-full bg-[#001F48] text-white text-xs font-bold cursor-pointer hover:bg-[#1D63D6] transition-colors"
      >
        Mostrar todos los módulos
      </button>
    </div>

    <!-- Lista Interactiva de Módulos -->
    <div v-else class="space-y-10">
      <div
        v-for="(m, index) in filteredModulos"
        :key="m.id"
        :id="m.id"
        :class="[
          'scroll-mt-28 siapp-studio-card rounded-3xl p-7 sm:p-10 transition-all',
          highlightedId === m.id ? 'ring-2 ring-[#FF7300] shadow-orange-500/15' : ''
        ]"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <!-- Columna Texto -->
          <div :class="['lg:col-span-7 space-y-5', index % 2 !== 0 ? 'lg:order-2' : '']">
            <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 text-[#1D63D6] dark:text-blue-300">
              <i :class="m.icon"></i>
              <span>{{ m.tag }}</span>
            </div>

            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
              {{ m.title }}
            </h2>

            <p class="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {{ m.description }}
            </p>

            <div class="pt-1">
              <h4 class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7300] mb-3">
                Funcionalidades Principales
              </h4>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <li
                  v-for="f in m.features"
                  :key="f"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 bg-[#F5F8FD] dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 rounded-xl p-3"
                >
                  <i class="fa-solid fa-circle-check text-emerald-500 mt-0.5 text-xs shrink-0"></i>
                  <span class="leading-snug">{{ f }}</span>
                </li>
              </ul>
            </div>

            <div class="pt-2 flex flex-wrap gap-3">
              <a
                href="/contacto"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF7300] to-[#F95716] hover:from-[#E66200] hover:to-[#E0490D] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
              >
                <span>Solicitar demo de este módulo</span>
                <i class="fa-light fa-arrow-right text-xs"></i>
              </a>
              <a
                href="/brochure"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#001F48] hover:bg-[#1D63D6] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <i class="fa-light fa-book-open-reader"></i>
                <span>Ver en Brochure</span>
              </a>
            </div>
          </div>

          <!-- Columna Visual SIAPP Studio -->
          <div :class="['lg:col-span-5', index % 2 !== 0 ? 'lg:order-1' : '']">
            <div :class="['rounded-3xl p-8 bg-gradient-to-br text-white shadow-2xl flex flex-col justify-between min-h-[320px] relative overflow-hidden border border-white/15', m.color]">
              <div class="pointer-events-none absolute inset-0 siapp-dots-light opacity-25"></div>
              <div class="absolute -right-6 -bottom-6 opacity-15 text-9xl pointer-events-none">
                <i :class="m.icon"></i>
              </div>
              <div class="space-y-4 relative z-10">
                <div class="w-15 h-15 rounded-2xl bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center text-3xl shadow-lg">
                  <i :class="m.icon"></i>
                </div>
                <div class="text-2xl font-extrabold font-heading leading-tight">{{ m.title }}</div>
                <div class="text-white/90 text-sm leading-relaxed">{{ m.description }}</div>
              </div>
              <div class="pt-6 mt-6 relative z-10 flex items-center justify-between text-xs text-white/90 border-t border-white/20 font-semibold">
                <span class="flex items-center gap-1.5">
                  <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-4 w-auto" />
                  <span>SIAPP 100% Web</span>
                </span>
                <span class="flex items-center gap-1"><i class="fa-solid fa-shield-check text-emerald-300"></i> Integrado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
