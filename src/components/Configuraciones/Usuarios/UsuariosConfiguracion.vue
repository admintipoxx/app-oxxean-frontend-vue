<script setup>
import { ref, onMounted } from 'vue';
import { getAllUsers, deleteUser } from '@/api/usersApi'; 
import DataTableComponents from '@/utils/DataTableComponents.vue';
import ModalCrearUsuario from '@/components/Configuraciones/Usuarios/ModalCrearUsuario.vue';
import Swal from 'sweetalert2';

const users = ref([]);
const loadingUsers = ref(true);
const showUserModal = ref(false);
const selectedUser = ref(null); 

const userColumns = [
  { key: 'idUsuario', label: '#', width: '10%' },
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
    Swal.fire('Error', 'No se pudieron cargar los usuarios', 'error');
  } finally {
    loadingUsers.value = false;
  }
};

const openCreateModal = () => {
  selectedUser.value = null; 
  showUserModal.value = true;
};

const openEditModal = (user) => {
  selectedUser.value = { ...user }; 
  showUserModal.value = true;
};

const confirmDelete = async (id) => {
  const result = await Swal.fire({
    title: '¿Eliminar Usuario?',
    text: "El usuario será marcado como inactivo.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    customClass: {
      confirmButton: 'btn btn-danger mx-1',
      cancelButton: 'btn btn-secondary mx-1'
    },
    buttonsStyling: false
  });

  if (result.isConfirmed) {
    try {
      await deleteUser(id);
      Swal.fire({
        icon: 'success',
        title: '¡Eliminado!',
        text: 'Usuario desactivado correctamente.',
        timer: 1500,
        showConfirmButton: false
      });
      fetchUsers(); 
    } catch (error) {
      Swal.fire('Error', error.message || 'No se pudo eliminar el usuario', 'error');
    }
  }
};

onMounted(fetchUsers);
</script>

<template>
  <div class="bg-white shadow m-2 rounded-lg p-2">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="text-oxxean-primary font-weight-bold mb-0">Gestión de Usuarios</h5>
        <button @click="openCreateModal" class="btn-oxxean-primary btn-size-oxxean btn-sm">
          <i class="fas fa-plus mr-1"></i> Agregar
        </button>
      </div>

      <DataTableComponents 
        :data="users" 
        :columns="userColumns" 
        :loading="loadingUsers" 
        filterKey="nombreUsuario" 
        searchPlaceholder="Buscar por nombre..."
      >
        <template #cell-status="{ item }">
          <span class="badge px-4 py-2 rounded-pill" :class="item.status === 1 ? 'badge-success' : 'badge-danger'">
            {{ item.status === 1 ? 'Activo' : 'Inactivo' }}
          </span>
        </template>

        <template #actions="{ item }">
          <button 
            @click="openEditModal(item)" 
            class="btn btn-sm btn-light border mr-1 text-primary shadow-sm"
            title="Editar usuario"
          >
            <i class="fas fa-edit"></i>
          </button>
          <button 
            @click="confirmDelete(item.idUsuario)" 
            class="btn btn-sm btn-light border text-danger shadow-sm"
            title="Eliminar usuario"
            :disabled="item.status === 0"
          >
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </template>
      </DataTableComponents>

      <ModalCrearUsuario 
        :isVisible="showUserModal" 
        :userToEdit="selectedUser"
        @close="showUserModal = false" 
        @userCreated="fetchUsers" 
      />
  </div>
</template>