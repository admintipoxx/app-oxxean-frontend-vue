<script setup>
import { ref, computed, watch } from 'vue';
import XLSX from 'xlsx-js-style/dist/xlsx.bundle.js';

const props = defineProps({
  data: Array,
  columns: Array,
  loading: Boolean,
  searchPlaceholder: String,
  filterKey: String,
  fileName: { type: String, default: 'Reporte_OXXEAN' }
});

const filterText = ref(''); 
const columnFilters = ref({});
const currentPage = ref(1);
const itemsPerPage = 10;
const maxVisiblePages = 5;

// Inicializar filtros de columna
watch(() => props.columns, (newCols) => {
  newCols.forEach(col => {
    if (columnFilters.value[col.key] === undefined) {
      columnFilters.value[col.key] = '';
    }
  });
}, { immediate: true });

watch([filterText, columnFilters], () => {
  currentPage.value = 1;
}, { deep: true });

const filteredData = computed(() => {
  return props.data.filter(item => {
    // Filtro Global
    const globalMatch = !filterText.value || 
      (item[props.filterKey] || '').toString().toLowerCase().includes(filterText.value.toLowerCase());

    // Filtro por Columna
    const columnMatch = Object.keys(columnFilters.value).every(key => {
      const searchTerm = columnFilters.value[key] || '';
      if (!searchTerm) return true;
      const cellValue = (item[key] || '').toString().toLowerCase();
      return cellValue.includes(searchTerm.toLowerCase());
    });

    return globalMatch && columnMatch;
  });
});

const totalPages = computed(() => Math.ceil(filteredData.value.length / itemsPerPage) || 1);

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredData.value.slice(start, start + itemsPerPage);
});

const displayedPages = computed(() => {
  const pages = [];
  let startPage = Math.max(currentPage.value - Math.floor(maxVisiblePages / 2), 1);
  let endPage = startPage + maxVisiblePages - 1;
  if (endPage > totalPages.value) {
    endPage = totalPages.value;
    startPage = Math.max(endPage - maxVisiblePages + 1, 1);
  }
  for (let i = startPage; i <= endPage; i++) pages.push(i);
  return pages;
});

const setPage = (page) => {
  if (page >= 1 && page <= totalPages.value) currentPage.value = page;
};

const clearFilters = () => {
  filterText.value = '';
  Object.keys(columnFilters.value).forEach(key => columnFilters.value[key] = '');
};

const exportExcel = () => {
  const headers = props.columns.map(col => col.label);
  const dataRows = filteredData.value.map(item => {
    return props.columns.map(col => item[col.key]);
  });

  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
  
  // Diseño de Excel (Oxxean Style)
  const range = XLSX.utils.decode_range(worksheet['!ref']);
  for (let C = range.s.c; C <= range.e.c; ++C) {
    const address = XLSX.utils.encode_col(C) + "1"; 
    if (!worksheet[address]) continue;
    worksheet[address].s = {
      fill: { fgColor: { rgb: "1E6181" } },
      font: { name: 'Arial', sz: 11, bold: true, color: { rgb: "FFFFFF" } },
      alignment: { vertical: "center", horizontal: "center" }
    };
  }
  worksheet['!cols'] = props.columns.map(() => ({ wch: 22 }));

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");
  XLSX.writeFile(workbook, `${props.fileName}.xlsx`);
};
</script>

<template>
  <div class="datatable-container">
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
      <div class="search-box">
        <div class="input-group">
          <div class="input-group-prepend">
            <span class="input-group-text bg-white border-right-0">
              <i class="fas fa-search text-muted"></i>
            </span>
          </div>
          <input 
            type="text" 
            v-model="filterText" 
            class="form-control form-control-sm border-left-0 shadow-none" 
            :placeholder="'Buscar por ' + searchPlaceholder + '...'"
          >
        </div>
      </div>
      
      <div class="export-tools">
        <button @click="clearFilters" class="btn btn-outline-danger btn-sm mr-2 shadow-sm" :disabled="loading">
          <i class="fas fa-filter-circle-xmark"></i> Limpiar Filtros
        </button>
        <button @click="exportExcel" class="btn btn-outline-success btn-sm btn-size-oxxean" :disabled="loading">
          <i class="fas fa-file-excel mr-1"></i> Exportar
        </button>
      </div>
    </div>

    <div class="table-wrapper shadow-sm">
      <div class="table-responsive">
        <table class="table  table-striped mb-0  fixed-layout">
          <thead class="bg-oxxean-primary text-white">
            <tr>
              <th 
                v-for="col in columns" 
                :key="col.key" 
                :style="{ textAlign: col.align || 'left', width: col.width || 'auto' }" 
                class="header-filter-cell"
              >
                <input 
                  type="text" 
                  v-model="columnFilters[col.key]"
                  class="form-control form-control-sm column-header-input"
                  :placeholder="col.label"
                />
              </th>
              <th v-if="$slots.actions" class="text-center" style="width: 110px;">
                <span class="px-2 font-weight-bold" style="font-size: 0.75rem; text-transform: uppercase;">Acciones</span>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="loading" class="">
              <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="status-cell text-center">
                <div class="spinner-border text-primary" role="status"></div>
                <div class="mt-2 text-muted font-weight-bold">Cargando datos...</div>
              </td>
            </tr>
            <tr v-else-if="filteredData.length === 0">
              <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="status-cell text-center text-muted">
                <i class="fas fa-search fa-2x mb-2 d-block opacity-50"></i>
                No se encontraron resultados
              </td>
            </tr>
            <tr v-else v-for="(item, index) in paginatedData" :key="index">
              <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align || 'left' }">
                <slot :name="'cell-' + col.key" :item="item">
                  <span class="text-truncate d-block">{{ item[col.key] }}</span>
                </slot>
              </td>
              <td v-if="$slots.actions" class="text-right">
                <slot name="actions" :item="item"></slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-center mt-3" v-if="!loading && filteredData.length > 0">
      <small class="text-muted">Mostrando {{ paginatedData.length }} de {{ filteredData.length }} registros</small>
      <nav>
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="setPage(currentPage - 1)"><i class="fas fa-angle-left"></i></button>
          </li>
          <li v-for="page in displayedPages" :key="page" class="page-item" :class="{ active: currentPage === page }">
            <button class="page-link" @click="setPage(page)">{{ page }}</button>
          </li>
          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link" @click="setPage(currentPage + 1)"><i class="fas fa-angle-right"></i></button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>
<style scoped>
/* Scroll Horizontal Configuración */
.table-responsive {
  display: block;
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Permitir que la tabla crezca según contenido */
.dynamic-layout {
  table-layout: auto;
  width: 100%;
  min-width: 100%; /* Asegura que no sea más pequeña que el contenedor */
}

.table td {
  padding: 10px 8px;
  vertical-align: middle;
}

.table-wrapper {
  background: white;
  border-radius: 8px;
  border: 1px solid #eef2f5;
  overflow: hidden; /* Mantiene las esquinas redondeadas */
}

.bg-oxxean-primary {
  background-color: #1E6181 !important;
}

.header-filter-cell {
  padding: 8px 4px !important;
  vertical-align: middle;
}

.column-header-input {
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid transparent;
  color: white;
  font-weight: 700;
  font-size: 0.75rem;
  height: 30px;
  min-width: 120px; /* Evita que los filtros se achiquen demasiado */
}

.column-header-input::placeholder {
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  font-size: 0.7rem;
}

.column-header-input:focus {
  background-color: white;
  color: #1E6181;
  border-color: white;
  box-shadow: none;
}

.page-link {
  color: #1E6181;
  border-radius: 4px !important;
  margin: 0 2px;
}

.page-item.active .page-link {
  background-color: #1E6181 !important;
  border-color: #1E6181 !important;
}

.status-cell {
  height: 250px;
  vertical-align: middle !important;
}

/* Evita que el texto se rompa en múltiples líneas para forzar el scroll horizontal si es necesario */
.text-nowrap {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Estilo para la barra de scroll (opcional) */
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #f7fafc;
}
</style>