<template>
  <div class="space-y-6">
    <!-- TARJETAS RESUMEN -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 m-0 uppercase tracking-wider">
              Archivos Sugeridos
            </p>
            <h3 class="text-2xl font-black text-slate-900 dark:text-white mt-1 mb-0">
              {{ resumen.totalArchivos || 0 }}
            </h3>
          </div>
          <div class="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 text-xl">
            <i class="fa-light fa-files"></i>
          </div>
        </div>
        <p class="text-[11px] text-slate-400 mt-2 mb-0">
          Candidatos vencidos listos para revisión
        </p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 m-0 uppercase tracking-wider">
              Espacio a Liberar
            </p>
            <h3 class="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1 mb-0">
              {{ resumen.totalMegabytes || 0 }} MB
            </h3>
          </div>
          <div class="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xl">
            <i class="fa-light fa-hard-drive"></i>
          </div>
        </div>
        <p class="text-[11px] text-slate-400 mt-2 mb-0">
          Seleccionados: {{ selectedIds.length }} ({{ selectedMegabytes }} MB)
        </p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 m-0 uppercase tracking-wider">
              Política de Retención
            </p>
            <h3 class="text-2xl font-black text-sky-600 dark:text-sky-400 mt-1 mb-0">
              {{ resumen.diasRetencionConfigurados || 90 }} días
            </h3>
          </div>
          <div class="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/50 flex items-center justify-center text-sky-600 dark:text-sky-400 text-xl">
            <i class="fa-light fa-calendar-clock"></i>
          </div>
        </div>
        <p class="text-[11px] text-slate-400 mt-2 mb-0">
          Posterior a la fecha fin del grupo
        </p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 m-0 uppercase tracking-wider">
              Control de Seguridad
            </p>
            <h3 class="text-lg font-black mt-1 mb-0" :class="resumen.dryRunActivo ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'">
              {{ resumen.dryRunActivo ? 'DryRun Activo' : 'Eliminación Manual' }}
            </h3>
          </div>
          <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xl">
            <i class="fa-light fa-shield-check"></i>
          </div>
        </div>
        <p class="text-[11px] text-slate-400 mt-2 mb-0">
          Nunca se elimina de forma automática
        </p>
      </div>
    </div>

    <!-- PANEL PRINCIPAL -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 class="text-lg font-bold text-slate-900 dark:text-white m-0 flex items-center gap-2">
            <i class="fa-light fa-broom-wide text-amber-500"></i>
            <span>Centro de Control de Archivos (Azure Storage)</span>
          </h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-0">
            Revisa los archivos sugeridos de grupos finalizados hace más de {{ resumen.diasRetencionConfigurados || 90 }} días. Simula, protege o aprueba su eliminación manual.
          </p>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <div class="w-56">
            <DxSelectBox
              :items="comboInstituciones"
              display-expr="text"
              value-expr="id"
              v-model:value="filtroInstitucion"
              placeholder="Seleccionar Institución"
              :drop-down-options="{ container: 'body' }"
              @value-changed="cargarCandidatos"
            />
          </div>

          <div class="w-48">
            <DxSelectBox
              :items="comboModulos"
              display-expr="text"
              value-expr="id"
              v-model:value="filtroModulo"
              placeholder="Filtrar Módulo"
              :drop-down-options="{ container: 'body' }"
              @value-changed="cargarCandidatos"
            />
          </div>

          <DxButton
            text="Actualizar"
            icon="refresh"
            type="normal"
            styling-mode="outlined"
            :disabled="isCargando || isProcesando"
            @click="cargarCandidatos"
          />
        </div>
      </div>

      <!-- BARRA DE ACCIONES MANUALES -->
      <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-200/70 dark:border-slate-700/70">
        <div class="text-xs text-slate-600 dark:text-slate-300 font-medium">
          <span v-if="selectedIds.length === 0">Selecciona uno o más archivos de la tabla para operar.</span>
          <span v-else class="font-bold text-slate-900 dark:text-white">
            {{ selectedIds.length }} archivo(s) seleccionado(s) · {{ selectedMegabytes }} MB
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <DxButton
            text="Proteger (No Borrar)"
            icon="lock"
            type="normal"
            styling-mode="outlined"
            :disabled="selectedIds.length === 0 || isProcesando"
            @click="protegerSeleccionados"
          />
          <DxButton
            text="Simular (DryRun)"
            icon="search"
            type="default"
            styling-mode="outlined"
            :disabled="selectedIds.length === 0 || isProcesando"
            @click="ejecutarDepuracion(true)"
          />
          <DxButton
            :text="isProcesando ? 'Procesando...' : 'Eliminar de Azure'"
            icon="trash"
            type="danger"
            styling-mode="contained"
            :disabled="selectedIds.length === 0 || isProcesando"
            @click="confirmarYEliminar"
          />
        </div>
      </div>

      <!-- RESULTADO DE ÚLTIMA EJECUCIÓN / SIMULACIÓN -->
      <div
        v-if="ultimoResultado"
        class="p-4 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        :class="ultimoResultado.esSimulacion ? 'bg-sky-50 border-sky-200 text-sky-900 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'"
      >
        <div class="space-y-1">
          <div class="font-bold text-sm">
            {{ ultimoResultado.esSimulacion ? 'Resultado de Simulación (DryRun — No se eliminó nada)' : 'Resultado de Eliminación Manual' }}
          </div>
          <div>
            Solicitados: <b>{{ ultimoResultado.totalSolicitados }}</b> |
            {{ ultimoResultado.esSimulacion ? 'A eliminar' : 'Eliminados' }}: <b>{{ ultimoResultado.totalEliminados }}</b> |
            Omitidos: <b>{{ ultimoResultado.totalOmitidos }}</b> |
            Errores: <b>{{ ultimoResultado.totalErrores }}</b> |
            Espacio: <b>{{ ultimoResultado.megabytesLiberados }} MB</b>
          </div>
        </div>
        <DxButton text="Cerrar aviso" styling-mode="text" type="normal" @click="ultimoResultado = null" />
      </div>

      <!-- GRILLA DE ARCHIVOS SUGERIDOS -->
      <DxDataGrid
        ref="gridRef"
        :data-source="resumen.archivos"
        key-expr="archivoStorageID"
        :show-borders="true"
        :column-auto-width="true"
        :word-wrap-enabled="true"
        :row-alternation-enabled="false"
        :selected-row-keys="selectedIds"
        @selection-changed="onSelectionChanged"
      >
        <DxSelection mode="multiple" show-check-boxes-mode="always" select-all-mode="page" />
        <DxSearchPanel :visible="true" :width="260" placeholder="Buscar archivo o grupo..." />
        <DxPaging :page-size="20" />
        <DxPager :visible="true" :show-page-size-selector="true" :allowed-page-sizes="[10, 20, 50, 100]" :show-info="true" />

        <DxColumn data-field="modulo" caption="Módulo" :width="130" cell-template="moduloTpl" />
        <DxColumn data-field="nombreGrupo" caption="Grupo" :min-width="180" />
        <DxColumn data-field="fechaFinGrupo" caption="Fin Grupo" data-type="date" format="dd/MM/yyyy" :width="110" alignment="center" />
        <DxColumn data-field="nombreBlob" caption="Archivo en Storage" :min-width="220" />
        <DxColumn data-field="tamanoBytes" caption="Peso" :width="100" alignment="right" cell-template="pesoTpl" />
        <DxColumn data-field="fechaEliminacionProgramada" caption="Vencimiento" data-type="date" format="dd/MM/yyyy" :width="115" alignment="center" />
        <DxColumn data-field="diasVencido" caption="Días Vencido" :width="105" alignment="center" />
        <DxColumn data-field="listoParaEliminacion" caption="Estado" :width="110" alignment="center" cell-template="listoTpl" />
        <DxColumn caption="Ver" :width="70" alignment="center" :allow-sorting="false" cell-template="verTpl" />

        <template #moduloTpl="{ data }">
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {{ data.value }}
          </span>
        </template>

        <template #pesoTpl="{ data }">
          <span>{{ formatearPeso(data.value) }}</span>
        </template>

        <template #listoTpl="{ data }">
          <span
            class="px-2 py-0.5 rounded-full text-[11px] font-semibold"
            :class="data.value ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'"
          >
            {{ data.value ? 'Listo' : 'Pendiente' }}
          </span>
        </template>

        <template #verTpl="{ data }">
          <a
            v-if="data.data.urlArchivo"
            :href="data.data.urlArchivo"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sky-600 hover:text-sky-800 dark:text-sky-400"
            title="Abrir archivo en nueva pestaña"
          >
            <i class="fa-light fa-arrow-up-right-from-square"></i>
          </a>
        </template>
      </DxDataGrid>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { DxDataGrid, DxColumn, DxSearchPanel, DxPaging, DxPager, DxSelection } from 'devextreme-vue/data-grid';
import { DxSelectBox } from 'devextreme-vue/select-box';
import { DxButton } from 'devextreme-vue/button';
import { confirm } from 'devextreme/ui/dialog';
import apiClient from '@/api/axiosConfig';
import { showSuccess, showError } from '@/services/notification';
import { getErrorMessage } from '@/services/errorHandler';

const props = defineProps({
  empresas: {
    type: Array,
    default: () => []
  }
});

const gridRef = ref(null);
const isCargando = ref(false);
const isProcesando = ref(false);
const filtroInstitucion = ref('');
const filtroModulo = ref('TODOS');
const selectedIds = ref([]);
const selectedRows = ref([]);
const ultimoResultado = ref(null);

const resumen = ref({
  totalArchivos: 0,
  totalBytes: 0,
  totalMegabytes: 0,
  diasRetencionConfigurados: 90,
  dryRunActivo: true,
  archivos: []
});

const comboModulos = [
  { id: 'TODOS', text: 'Todos los Módulos' },
  { id: 'TAREA_ALUMNO', text: 'Entregas de Tareas' },
  { id: 'EXAMEN_ALUMNO', text: 'Entregas de Exámenes' },
  { id: 'TAREA', text: 'Tareas (Docente)' },
  { id: 'EXAMEN', text: 'Exámenes (Docente)' },
  { id: 'LECCION', text: 'Lecciones' }
];

const comboInstituciones = computed(() => {
  const items = [];
  if (props.empresas && props.empresas.length > 0) {
    props.empresas.forEach(emp => {
      const cod = (emp.codigoConexion || emp.subdominioSIAPP || '').trim();
      if (cod && !items.some(i => i.id.toLowerCase() === cod.toLowerCase())) {
        items.push({
          id: cod,
          text: emp.nombreComercial || cod
        });
      }
    });
  }
  return items;
});

const selectedMegabytes = computed(() => {
  const totalBytes = selectedRows.value.reduce((acc, row) => acc + (row.tamanoBytes || 0), 0);
  return (totalBytes / (1024 * 1024)).toFixed(2);
});

const formatearPeso = (bytes) => {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const onSelectionChanged = (e) => {
  selectedIds.value = e.selectedRowKeys || [];
  selectedRows.value = e.selectedRowsData || [];
};

const cargarCandidatos = async () => {
  if (!filtroInstitucion.value) {
    resumen.value = {
      totalArchivos: 0,
      totalBytes: 0,
      totalMegabytes: 0,
      diasRetencionConfigurados: 90,
      dryRunActivo: true,
      archivos: []
    };
    return;
  }

  isCargando.value = true;
  selectedIds.value = [];
  selectedRows.value = [];
  try {
    const params = {
      codigoConexion: filtroInstitucion.value
    };
    if (filtroModulo.value && filtroModulo.value !== 'TODOS') {
      params.modulo = filtroModulo.value;
    }
    const { data } = await apiClient.get('/storage-control/candidatos', { params });
    resumen.value = data || {
      totalArchivos: 0,
      totalBytes: 0,
      totalMegabytes: 0,
      diasRetencionConfigurados: 90,
      dryRunActivo: true,
      archivos: []
    };
  } catch (error) {
    showError(getErrorMessage(error));
  } finally {
    isCargando.value = false;
  }
};

const protegerSeleccionados = async () => {
  if (selectedIds.value.length === 0) return;

  const confirmado = await confirm(
    `¿Deseas proteger ${selectedIds.value.length} archivo(s) para que no vuelvan a sugerirse para eliminación?`,
    'Proteger Archivos'
  );
  if (!confirmado) return;

  isProcesando.value = true;
  try {
    const params = filtroInstitucion.value ? { codigoConexion: filtroInstitucion.value } : {};
    await apiClient.post(
      '/storage-control/proteger',
      {
        archivoStorageIDs: selectedIds.value,
        motivo: 'Protegido manualmente desde Centro de Control de Archivos'
      },
      { params }
    );
    showSuccess('Archivos protegidos correctamente.');
    await cargarCandidatos();
  } catch (error) {
    showError(getErrorMessage(error));
  } finally {
    isProcesando.value = false;
  }
};

const confirmarYEliminar = async () => {
  if (selectedIds.value.length === 0) return;

  const confirmado = await confirm(
    `Se eliminarán permanentemente ${selectedIds.value.length} archivo(s) (${selectedMegabytes.value} MB) de Azure Storage. ¿Deseas continuar?`,
    'Confirmar Eliminación Manual'
  );
  if (!confirmado) return;

  await ejecutarDepuracion(false);
};

const ejecutarDepuracion = async (dryRun) => {
  if (selectedIds.value.length === 0) return;

  isProcesando.value = true;
  try {
    const params = filtroInstitucion.value ? { codigoConexion: filtroInstitucion.value } : {};
    const { data } = await apiClient.post(
      '/storage-control/ejecutar-depuracion',
      {
        archivoStorageIDs: selectedIds.value,
        dryRun
      },
      { params }
    );
    ultimoResultado.value = data;
    if (dryRun) {
      showSuccess(`Simulación completada: ${data.totalEliminados} archivo(s) válidos (${data.megabytesLiberados} MB).`);
    } else {
      showSuccess(`Eliminación completada: ${data.totalEliminados} archivo(s) eliminados (${data.megabytesLiberados} MB liberados).`);
      await cargarCandidatos();
    }
  } catch (error) {
    showError(getErrorMessage(error));
  } finally {
    isProcesando.value = false;
  }
};

watch(comboInstituciones, (lista) => {
  if (!filtroInstitucion.value && lista.length > 0) {
    filtroInstitucion.value = lista[0].id;
    cargarCandidatos();
  }
}, { immediate: true });

onMounted(() => {
  if (filtroInstitucion.value) {
    cargarCandidatos();
  } else if (comboInstituciones.value.length > 0) {
    filtroInstitucion.value = comboInstituciones.value[0].id;
    cargarCandidatos();
  }
});
</script>
