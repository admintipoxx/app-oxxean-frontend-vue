<script setup>
import { ref, onMounted } from 'vue';
import { getAllUsers } from '@/api/usersApi';
import DataTableComponents from '@/utils/DataTableComponents.vue';
import ModalCrearUsuario from '@/components/Configuraciones/Usuarios/ModalCrearUsuario.vue';

const users = ref([]);
const loadingUsers = ref(true);
const showUserModal = ref(false);

const userColumns = [
  { key: 'idUsuario', label: 'ID', width: '10%' },
  { key: 'nombreUsuario', label: 'Nombre de Usuario', width: '35%' },
  { key: 'rolNombre', label: 'Rol', width: '30%' },
  { key: 'status', label: 'Estado', width: '25%' }
];

const fetchUsers = async () => {
  try {
    loadingUsers.value = true;
    const data = await getAllUsers();
    users.value = data.map(u => ({
      ...u,
      rolNombre: u.rol?.tipoRolUsuario || 'N/A'
    }));
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
  } finally {
    loadingUsers.value = false;
  }
};

onMounted(fetchUsers);
</script>

<template>
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h5 class="text-oxxean-primary font-weight-bold mb-0">Gestión de Usuarios</h5>
    <button @click="showUserModal = true" class="btn-oxxean-primary btn-size-oxxean btn-sm">
      <i class="fas fa-plus mr-1"></i> Agregar
    </button>
  </div>

  <DataTableComponents :data="users" :columns="userColumns" :loading="loadingUsers" filterKey="nombreUsuario" searchPlaceholder="nombre">
    <template #cell-status="{ item }">
      <span class="badge px-4 py-2 rounded-pill" :class="item.status === 1 ? 'badge-success' : 'badge-danger'">
        {{ item.status === 1 ? 'Activo' : 'Inactivo' }}
      </span>
    </template>
    <template #actions="{ item }">
      <button class="btn btn-sm btn-light border mr-1 text-primary shadow-sm"><i class="fas fa-edit"></i></button>
      <button class="btn btn-sm btn-light border text-danger shadow-sm"><i class="fa-solid fa-trash-can"></i></button>
    </template>
  </DataTableComponents>

  <ModalCrearUsuario :isVisible="showUserModal" @close="showUserModal = false" @userCreated="fetchUsers" />
</template>