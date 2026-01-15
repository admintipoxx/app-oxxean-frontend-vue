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
const currentPage = ref(1);
const itemsPerPage = 10;
const maxVisiblePages = 5; // Cantidad de números a mostrar en el paginador

// Resetear a la página 1 cuando se busca algo
watch(filterText, () => currentPage.value = 1);

// Lógica de filtrado por texto
const filteredData = computed(() => {
  if (!filterText.value) return props.data;
  return props.data.filter(item => {
    const value = item[props.filterKey] || '';
    return value.toString().toLowerCase().includes(filterText.value.toLowerCase());
  });
});

// Lógica de Paginación
const totalPages = computed(() => Math.ceil(filteredData.value.length / itemsPerPage) || 1);

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredData.value.slice(start, start + itemsPerPage);
});

// Generar el rango de números visibles (ej: 1, 2, 3, 4, 5)
const displayedPages = computed(() => {
  const pages = [];
  let startPage = Math.max(currentPage.value - Math.floor(maxVisiblePages / 2), 1);
  let endPage = startPage + maxVisiblePages - 1;

  if (endPage > totalPages.value) {
    endPage = totalPages.value;
    startPage = Math.max(endPage - maxVisiblePages + 1, 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  return pages;
});

const setPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

// Exportación a Excel
const exportExcel = () => {
  const headers = props.columns.map(col => col.label);
  const dataRows = filteredData.value.map(item => {
    return props.columns.map(col => item[col.key]);
  });

  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
  
  // Estilos para el encabezado del Excel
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

const printTable = () => window.print();
</script>

<template>
  <div class="datatable-container">
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 no-print gap-2">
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
        <button @click="exportExcel" class="btn btn-outline-success btn-sm mr-2 shadow-sm btn-size-oxxean" :disabled="loading">
          <i class="fas fa-file-excel mr-1"></i> Excel
        </button>
        <button @click="printTable" class="btn btn-outline-secondary btn-sm shadow-sm btn-size-oxxean" :disabled="loading">
          <i class="fas fa-print mr-1"></i> Imprimir
        </button>
      </div>
    </div>

    <div class="table-wrapper shadow-sm">
      <div class="table-responsive">
        <table class="table table-striped table-hover mb-0 table-borderless fixed-layout">
          <thead class="bg-oxxean-primary text-white">
            <tr>
              <th 
                v-for="col in columns" 
                :key="col.key" 
                :style="{ textAlign: col.align || 'left', width: col.width || 'auto' }" 
                class="py-2"
              >
                {{ col.label }}
              </th>
              <th v-if="$slots.actions" class="text-right py-2 no-print" style="width: 120px;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="status-cell">
                <div class="status-wrapper">
                  <div class="spinner-border" style="width: 35px; height: 35px; color: #1E6181; border-width: 4px;"></div>
                  <small class="mt-2 font-weight-bold text-muted">Cargando datos...</small>
                </div>
              </td>
            </tr>

            <tr v-else-if="filteredData.length === 0">
              <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="status-cell">
                <div class="status-wrapper text-muted">
                  <i class="fas fa-folder-open fa-3x mb-2 opacity-50"></i>
                  <span class="font-weight-bold">No se encontraron resultados</span>
                </div>
              </td>
            </tr>

            <tr v-else v-for="(item, index) in paginatedData" :key="index">
              <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align || 'left' }">
                <slot :name="'cell-' + col.key" :item="item">
                  <span class="text-truncate d-block">{{ item[col.key] }}</span>
                </slot>
              </td>
              <td v-if="$slots.actions" class="text-right no-print">
                <slot name="actions" :item="item"></slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="d-flex justify-content-between align-items-center mt-3 no-print" v-if="!loading && filteredData.length > 0">
      <small class="text-muted font-italic">
        Mostrando {{ paginatedData.length }} de {{ filteredData.length }} registros
      </small>
      
      <nav aria-label="Navegación de tabla">
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link shadow-none" @click="setPage(1)" title="Primero">
              <i class="fas fa-angle-double-left"></i>
            </button>
          </li>

          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link shadow-none" @click="setPage(currentPage - 1)">
              <i class="fas fa-angle-left"></i>
            </button>
          </li>

          <li v-for="page in displayedPages" :key="page" class="page-item" :class="{ active: currentPage === page }">
            <button class="page-link shadow-none" @click="setPage(page)">{{ page }}</button>
          </li>

          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link shadow-none" @click="setPage(currentPage + 1)">
              <i class="fas fa-angle-right"></i>
            </button>
          </li>

          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link shadow-none" @click="setPage(totalPages)" title="Último">
              <i class="fas fa-angle-double-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.table td {
  padding: 8px 6px;
  vertical-align: middle;
}
.fixed-layout {
  table-layout: fixed;
  width: 100%;
}

.table-wrapper {
  background: white;
  border-radius: 7px;
  overflow: hidden;
}

.status-cell {
  padding: 0 !important;
  height: 350px;
  vertical-align: middle;
}

.status-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.bg-oxxean-primary {
  background-color: #1E6181 !important;
}

.search-box {
  min-width: 280px;
}

/* Estilos Paginador */
.page-link {
  color: #1E6181;
  cursor: pointer;
  min-width: 25px;
  text-align: center;
  border: 1px solid #dee2e6;
  margin: 0 2px;
  border-radius: 4px !important;
  transition: all 0.2s;
}

.page-item.active .page-link {
  background-color: #1E6181 !important;
  border-color: #1E6181 !important;
  color: white !important;
  font-weight: bold;
}

.page-item.disabled .page-link {
  color: #c0c0c0;
  pointer-events: none;
  background-color: #f8f9fa;
}

.page-link:hover:not(.disabled) {
  background-color: #e9ecef;
  color: #15465d;
}

.text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media print {
  .no-print {
    display: none !important;
  }
  .table-wrapper {
    box-shadow: none !important;
    border: 1px solid #eee !important;
  }
}
</style>