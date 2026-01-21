<script setup>
import { ref, onMounted } from 'vue';
import DataTableComponents from '@/utils/DataTableComponents.vue';

const tarifario = ref([]);
const loading = ref(true);

const columns = [
  { key: 'id', label: 'ID', width: '10%' },
  { key: 'tipoLabor', label: 'Tipo Labor', width: '50%' },
  { key: 'tarifa', label: 'Tarifa', width: '20%' },
  { key: 'status', label: 'Estado', width: '20%' }
];

const fetchTarifarioMock = async () => {
  try {
    loading.value = true;
    await new Promise(resolve => setTimeout(resolve, 200));

    tarifario.value = [
      { id: 101, tipoLabor: 'Movilizador', tarifa: 15000, status: 1 },
      { id: 102, tipoLabor: 'Maquinista de Grúa Portuaria', tarifa: 32000, status: 1 },
      { id: 103, tipoLabor: 'Operador de Reach Stacker', tarifa: 28500, status: 1 },
      { id: 104, tipoLabor: 'Tarjador Portuario', tarifa: 18000, status: 1 },
      { id: 105, tipoLabor: 'Capataz de Cuadrilla', tarifa: 25000, status: 1 },
      { id: 106, tipoLabor: 'Operador de Montacargas', tarifa: 21000, status: 0 },
    ];
  } catch (error) {
    console.error("Error al cargar el tarifario:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchTarifarioMock);
</script>

<template>
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h5 class="text-oxxean-primary font-weight-bold mb-0">Tarifario de Labores Portuarias</h5>
    <button class="btn-oxxean-primary btn-size-oxxean btn-sm">
      <i class="fas fa-plus mr-1"></i> Agregar
    </button>
  </div>

  <DataTableComponents 
    :data="tarifario" 
    :columns="columns" 
    :loading="loading" 
    filterKey="tipoLabor" 
    searchPlaceholder="nombre de labor..."
  >
    <template #cell-tarifa="{ item }">
      <span class="font-weight-bold">
        $ {{ item.tarifa.toLocaleString('es-CL') }}
      </span>
    </template>

    <template #cell-status="{ item }">
      <span class="badge px-4 py-2 rounded-pill" :class="item.status === 1 ? 'badge-success' : 'badge-danger'">
        {{ item.status === 1 ? 'Activo' : 'Inactivo' }}
      </span>
    </template>

    <template #actions="{ item }">
      <button class="btn btn-sm btn-warning text-white mr-2">
        <i class="fas fa-edit"></i>
      </button>
      <button class="btn btn-sm btn-danger text-white">
        <i class="fas fa-trash"></i>
      </button>
    </template>
  </DataTableComponents>
</template>

<style scoped>
</style>