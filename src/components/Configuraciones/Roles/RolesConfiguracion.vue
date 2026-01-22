<script setup>
import { ref, onMounted } from 'vue';
import { getAllRoles } from '@/api/rolesApi';
import DataTableComponents from '@/utils/DataTableComponents.vue';

const roles = ref([]);
const loadingRoles = ref(true);

const roleColumns = [
  { key: 'idTipoRolUsuario', label: 'ID', width: '20%' },
  { key: 'tipoRolUsuario', label: 'Tipo de Rol', width: '80%' }
];

const fetchRoles = async () => {
  try {
    loadingRoles.value = true;
    const data = await getAllRoles();
    roles.value = data;
  } catch (error) {
    console.error("Error al cargar roles:", error);
  } finally {
    loadingRoles.value = false;
  }
};

onMounted(fetchRoles);
</script>

<template>
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h5 class="text-oxxean-primary font-weight-bold mb-0">Configuración de Roles</h5>
    <button class="btn-oxxean-primary btn-sm btn-size-oxxean">
      <i class="fas fa-plus mr-1"></i> Agregar
    </button>
  </div>

  <DataTableComponents :data="roles" :columns="roleColumns" :loading="loadingRoles" filterKey="tipoRolUsuario" searchPlaceholder="nombre del rol">
    <template #actions="{ item }">
      <button class="btn btn-sm btn-light border mr-1 text-primary shadow-sm2"><i class="fas fa-edit"></i></button>
      <button class="btn btn-sm btn-light border text-danger shadow-sm"><i class="fa-solid fa-trash-can"></i></button>
    </template>
  </DataTableComponents>
</template>