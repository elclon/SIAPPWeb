<script setup lang="ts">
import { ref, computed } from 'vue';
import { rolePortals, executiveBenefits } from '../brochure/brochureData';

const activeRoleId = ref<'admin' | 'docente' | 'alumno'>('alumno');
const activeBenefitNum = ref<string>('01');
const lightbox = ref<{ src: string; title: string; subtitle: string } | null>(null);

const activeRole = computed(
  () => rolePortals.find((r) => r.id === activeRoleId.value) ?? rolePortals[2]
);

const activeBenefit = computed(
  () => executiveBenefits.find((b) => b.num === activeBenefitNum.value) ?? executiveBenefits[0]
);

const ribbonServices = [
  { icon: 'fa-light fa-chalkboard-user', label: 'AULA VIRTUAL PROPIA' },
  { icon: 'fa-light fa-sliders', label: 'NOTAS POR PROGRAMA' },
  { icon: 'fa-light fa-credit-card', label: 'PASARELA TARJETA / YAPE' },
  { icon: 'fa-light fa-file-invoice-dollar', label: 'FACTURACIÓN SUNAT' },
  { icon: 'fa-light fa-certificate', label: 'CERTIFICADOS CON QR' }
];

function openLightbox(src: string, title: string, subtitle: string) {
  lightbox.value = { src, title, subtitle };
}

function closeLightbox() {
  lightbox.value = null;
}
</script>

<template>
  <section
    id="portales-rol"
    data-no-reveal
    class="py-18 sm:py-24 bg-white dark:bg-[#050E20] relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
  >
    <div class="pointer-events-none absolute top-16 left-10 w-24 h-24 siapp-dots opacity-50 hidden lg:block"></div>
    <div class="pointer-events-none absolute bottom-24 right-10 w-28 h-28 siapp-dots opacity-50 hidden lg:block"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      <!-- ===============================================================
           BLOQUE 1: EXPERIENCIA CONECTADA POR ROL (/brochure Pág. 6)
           =============================================================== -->
      <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FF7300] mb-1.5">
              <span class="w-6 h-0.5 bg-[#FF7300] rounded-full"></span>
              Experiencia Conectada
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
              Un entorno diseñado para <span class="text-[#1D63D6] dark:text-blue-400">cada rol</span> de tu institución
            </h2>
          </div>

          <!-- Selector Interactivo de Rol -->
          <div class="flex flex-wrap gap-2">
            <button
              v-for="role in rolePortals"
              :key="role.id"
              type="button"
              @click="activeRoleId = role.id"
              :class="[
                'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer border',
                activeRoleId === role.id
                  ? 'bg-[#001F48] dark:bg-[#1D63D6] text-white border-transparent shadow-lg'
                  : 'bg-[#F5F8FD] dark:bg-slate-900 text-[#001F48] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#1D63D6]'
              ]"
            >
              <i :class="[role.icon, activeRoleId === role.id ? 'text-[#FF9238]' : 'text-[#1D63D6] dark:text-blue-400']"></i>
              <span>{{ role.label }}</span>
            </button>
          </div>
        </div>

        <!-- Panel Dinámico del Rol -->
        <transition name="siapp-panel-morph" mode="out-in">
          <div
            :key="activeRole.id"
            class="siapp-studio-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div class="lg:col-span-6 space-y-4">
              <span :class="['inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r shadow-sm', activeRole.accentClass]">
                <i :class="activeRole.icon"></i>
                <span>{{ activeRole.badge }}</span>
              </span>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
                {{ activeRole.headline }}
              </h3>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ activeRole.summary }}
              </p>
              <ul class="space-y-2.5 pt-1">
                <li
                  v-for="b in activeRole.bullets"
                  :key="b"
                  class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <span class="w-5 h-5 rounded-full bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-[#1D63D6] dark:text-blue-400 flex items-center justify-center text-[10px] mt-0.5 shrink-0">
                    <i class="fa-solid fa-check"></i>
                  </span>
                  <span>{{ b }}</span>
                </li>
              </ul>
            </div>

            <div class="lg:col-span-6 flex flex-col items-center justify-center">
              <!-- Rol Docente: Smartphone Real -->
              <div v-if="activeRole.id === 'docente'" class="flex flex-col items-center">
                <div
                  @click="openLightbox('/images/sistema/pantalla-movil.png', 'SIAPP — Portal Docente Móvil', 'Captura real del panel móvil del docente con sesiones del día, asistencia y aula virtual.')"
                  class="w-48 sm:w-56 bg-slate-950 p-2.5 rounded-[2.2rem] border-[3px] border-slate-700 shadow-2xl cursor-zoom-in hover:scale-[1.03] transition-transform"
                >
                  <div class="rounded-[1.65rem] overflow-hidden bg-[#002352]">
                    <div class="h-4 px-3 flex items-center justify-between text-[8px] font-bold text-white/90">
                      <span>9:41</span>
                      <span class="w-10 h-2 rounded-full bg-black"></span>
                      <i class="fa-solid fa-wifi text-[7px]"></i>
                    </div>
                    <img src="/images/sistema/pantalla-movil.png" alt="SIAPP Portal Docente Móvil" class="w-full h-auto block" />
                  </div>
                </div>
                <span class="mt-3 text-xs text-slate-500 dark:text-slate-400 font-medium">{{ activeRole.deviceNote }} · clic para ampliar</span>
              </div>

              <!-- Rol Admin: Pantalla Real -->
              <div v-else-if="activeRole.id === 'admin'" class="w-full">
                <div
                  @click="openLightbox('/images/sistema/pantalla-principal.png', 'SIAPP — Panel Administrativo Multi-sede', 'Captura real del entorno administrativo con permisos granulares por perfil.')"
                  class="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl cursor-zoom-in bg-white"
                >
                  <img src="/images/sistema/pantalla-principal.png" alt="SIAPP Panel Administrativo" class="w-full h-auto block" />
                  <span class="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#001F48]/90 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-lg">
                    <i class="fa-light fa-magnifying-glass-plus"></i> Ampliar
                  </span>
                </div>
                <div class="mt-2.5 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">{{ activeRole.deviceNote }}</div>
              </div>

              <!-- Rol Estudiante: Maqueta interactiva Portal Estudiante -->
              <div v-else class="w-full">
                <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl bg-[#F4F7FC] dark:bg-slate-900">
                  <div class="bg-[#013267] text-white px-4 py-2.5 flex items-center justify-between text-xs">
                    <div class="flex items-center gap-2 font-bold">
                      <img src="/images/sistema/isotipoblanco.png" alt="SIAPP" class="h-4 w-auto" />
                      <span>siapp · Portal Estudiante</span>
                    </div>
                    <span class="text-[10px] text-blue-200">Web &amp; Móvil 24/7</span>
                  </div>
                  <div class="p-4 sm:p-5 space-y-3">
                    <div class="rounded-2xl bg-gradient-to-r from-[#001F48] via-[#1D63D6] to-[#2563EB] text-white p-4">
                      <span class="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">Portal Estudiante</span>
                      <div class="text-lg font-extrabold mt-2 font-heading">¡Bienvenido a tu panel académico!</div>
                      <p class="text-xs text-blue-100 mt-0.5">Aula virtual (lecciones, tareas, exámenes), horarios, notas, pagos con tarjeta/Yape y vouchers.</p>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-slate-200 dark:border-slate-700">
                        <div class="text-[9px] font-bold text-slate-400 uppercase">Aula Virtual</div>
                        <div class="text-xs font-extrabold text-[#1D63D6] dark:text-blue-400 mt-0.5">Lecciones</div>
                      </div>
                      <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-slate-200 dark:border-slate-700">
                        <div class="text-[9px] font-bold text-slate-400 uppercase">Exámenes</div>
                        <div class="text-xs font-extrabold text-[#FF7300] mt-0.5">Al instante</div>
                      </div>
                      <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-slate-200 dark:border-slate-700">
                        <div class="text-[9px] font-bold text-slate-400 uppercase">Pagos Online</div>
                        <div class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">Tarjeta / Yape</div>
                      </div>
                      <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-slate-200 dark:border-slate-700">
                        <div class="text-[9px] font-bold text-slate-400 uppercase">Asistencia</div>
                        <div class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">En vivo</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="mt-2.5 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">{{ activeRole.deviceNote }}</div>
              </div>
            </div>
          </div>
        </transition>

        <!-- Tira de comunicación y comunidad -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div class="siapp-studio-card rounded-2xl px-4 py-3 flex items-center gap-3">
            <i class="fa-light fa-bullhorn text-[#1D63D6] dark:text-blue-400 text-lg"></i>
            <span class="text-xs sm:text-sm font-bold text-[#001F48] dark:text-white">Avisos segmentados</span>
          </div>
          <div class="siapp-studio-card rounded-2xl px-4 py-3 flex items-center gap-3">
            <i class="fa-light fa-messages text-[#1D63D6] dark:text-blue-400 text-lg"></i>
            <span class="text-xs sm:text-sm font-bold text-[#001F48] dark:text-white">Foros y mensajería</span>
          </div>
          <div class="siapp-studio-card rounded-2xl px-4 py-3 flex items-center gap-3">
            <i class="fa-light fa-id-badge text-[#FF7300] text-lg"></i>
            <span class="text-xs sm:text-sm font-bold text-[#001F48] dark:text-white">Carnetización QR / barras</span>
          </div>
          <div class="siapp-studio-card rounded-2xl px-4 py-3 flex items-center gap-3">
            <i class="fa-light fa-briefcase text-emerald-600 dark:text-emerald-400 text-lg"></i>
            <span class="text-xs sm:text-sm font-bold text-[#001F48] dark:text-white">Bolsa de trabajo</span>
          </div>
        </div>
      </div>

      <!-- ===============================================================
           BLOQUE 2: ¿POR QUÉ ELEGIR SIAPP? (Radial estilo Webvie Solutions)
           =============================================================== -->
      <div class="pt-4 space-y-10">
        <div class="text-center max-w-3xl mx-auto space-y-2.5">
          <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1D63D6] dark:text-blue-400">
            <span class="w-6 h-0.5 bg-[#1D63D6] rounded-full"></span>
            ¿Por qué elegir SIAPP?
            <span class="w-6 h-0.5 bg-[#1D63D6] rounded-full"></span>
          </span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#001F48] dark:text-white font-heading leading-tight">
            Orden, ahorro y confianza en <span class="text-[#1D63D6] dark:text-blue-400">cada decisión</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Tu crecimiento institucional es nuestra misión. Haz clic en cada pilar para inspeccionar su valor clave.
          </p>
        </div>

        <!-- Layout Radial 3 Izquierda · Núcleo Central · 3 Derecha (Webvie Solutions) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <!-- Izquierda: Beneficios 01 - 03 -->
          <div class="lg:col-span-4 space-y-4">
            <button
              v-for="ben in executiveBenefits.slice(0, 3)"
              :key="ben.num"
              type="button"
              @click="activeBenefitNum = ben.num"
              @mouseenter="activeBenefitNum = ben.num"
              :class="[
                'w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 cursor-pointer',
                activeBenefitNum === ben.num
                  ? 'bg-[#001F48] text-white border-[#1D63D6] shadow-xl scale-[1.02]'
                  : 'siapp-studio-card text-[#001F48] dark:text-white'
              ]"
            >
              <div
                :class="[
                  'w-11 h-11 rounded-full flex items-center justify-center text-lg shrink-0 border transition-colors',
                  activeBenefitNum === ben.num
                    ? 'bg-[#FF7300] text-white border-orange-400'
                    : 'bg-blue-50 dark:bg-blue-950/60 text-[#1D63D6] dark:text-blue-400 border-blue-200 dark:border-blue-800'
                ]"
              >
                <i :class="ben.icon"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span :class="activeBenefitNum === ben.num ? 'text-[#FF9238]' : 'text-slate-400'" class="text-[11px] font-extrabold font-heading">{{ ben.num }}</span>
                  <h4 class="text-xs sm:text-sm font-extrabold font-heading leading-snug">{{ ben.title }}</h4>
                </div>
                <p :class="activeBenefitNum === ben.num ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'" class="text-[11.5px] mt-1 leading-snug">
                  {{ ben.desc }}
                </p>
              </div>
            </button>
          </div>

          <!-- Centro: Emblema Interactivo SIAPP (Estilo Webvie focal point) -->
          <div class="lg:col-span-4 flex flex-col items-center justify-center py-4">
            <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <!-- Anillos concéntricos -->
              <div class="absolute inset-0 rounded-full border-2 border-dashed border-blue-300/70 dark:border-blue-700/60 animate-[spin_32s_linear_infinite]"></div>
              <div class="absolute inset-5 rounded-full bg-gradient-to-br from-[#1D63D6]/15 via-blue-100/40 to-[#FF7300]/15 dark:from-[#1D63D6]/25 dark:to-[#FF7300]/20 blur-xl"></div>

              <div class="relative z-10 w-52 h-52 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-[#001F48] via-[#0B3578] to-[#1D63D6] text-white shadow-2xl border-4 border-white dark:border-slate-800 p-5 flex flex-col items-center justify-center text-center">
                <transition name="siapp-panel-morph" mode="out-in">
                  <div :key="activeBenefit.num" class="flex flex-col items-center space-y-2">
                    <div class="w-12 h-12 rounded-2xl bg-[#FF7300] text-white flex items-center justify-center text-2xl shadow-lg shadow-orange-500/30">
                      <i :class="activeBenefit.icon"></i>
                    </div>
                    <span class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FF9238]">
                      Pilar {{ activeBenefit.num }}
                    </span>
                    <div class="text-sm font-extrabold font-heading leading-tight">
                      {{ activeBenefit.title }}
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>

          <!-- Derecha: Beneficios 04 - 06 -->
          <div class="lg:col-span-4 space-y-4">
            <button
              v-for="ben in executiveBenefits.slice(3, 6)"
              :key="ben.num"
              type="button"
              @click="activeBenefitNum = ben.num"
              @mouseenter="activeBenefitNum = ben.num"
              :class="[
                'w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 cursor-pointer',
                activeBenefitNum === ben.num
                  ? 'bg-[#001F48] text-white border-[#1D63D6] shadow-xl scale-[1.02]'
                  : 'siapp-studio-card text-[#001F48] dark:text-white'
              ]"
            >
              <div
                :class="[
                  'w-11 h-11 rounded-full flex items-center justify-center text-lg shrink-0 border transition-colors',
                  activeBenefitNum === ben.num
                    ? 'bg-[#FF7300] text-white border-orange-400'
                    : 'bg-blue-50 dark:bg-blue-950/60 text-[#1D63D6] dark:text-blue-400 border-blue-200 dark:border-blue-800'
                ]"
              >
                <i :class="ben.icon"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span :class="activeBenefitNum === ben.num ? 'text-[#FF9238]' : 'text-slate-400'" class="text-[11px] font-extrabold font-heading">{{ ben.num }}</span>
                  <h4 class="text-xs sm:text-sm font-extrabold font-heading leading-snug">{{ ben.title }}</h4>
                </div>
                <p :class="activeBenefitNum === ben.num ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'" class="text-[11.5px] mt-1 leading-snug">
                  {{ ben.desc }}
                </p>
              </div>
            </button>
          </div>
        </div>

        <!-- Franja Oscura Navy de Servicios Clave (Directamente inspirada en Webvie Solutions "OUR SERVICES") -->
        <div class="rounded-3xl bg-gradient-to-r from-[#02122B] via-[#001F48] to-[#062B66] text-white p-6 sm:p-8 shadow-2xl border border-blue-800/40">
          <div class="flex items-center justify-center gap-4 mb-6">
            <span class="h-px w-12 sm:w-20 bg-blue-400/40"></span>
            <span class="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FF9238] font-heading">
              NUESTRAS CAPACIDADES CLAVE
            </span>
            <span class="h-px w-12 sm:w-20 bg-blue-400/40"></span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            <div
              v-for="srv in ribbonServices"
              :key="srv.label"
              class="flex flex-col items-center text-center px-3 pt-3 sm:pt-0 space-y-2.5 group"
            >
              <div class="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-[#FF7300] text-blue-200 group-hover:text-white flex items-center justify-center text-2xl transition-colors duration-300">
                <i :class="srv.icon"></i>
              </div>
              <span class="text-[11px] font-extrabold tracking-wider text-white/95 leading-tight">
                {{ srv.label }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox de capturas -->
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
              aria-label="Cerrar"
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
