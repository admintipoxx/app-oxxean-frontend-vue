<script setup>
  import { ref, onMounted } from 'vue';
  import { 
      getAllRoles, 
      crearTipoRolUsuario, 
      actualizarTipoRolUsuario, 
      eliminarTipoRolUsuario 
  } from '@/api/rolesApi';

  import DataTableComponents from '@/utils/DataTableComponents.vue';
  import ModalFormConfiguraciones from '@/utils/ModalFormConfiguraciones.vue';
  import Swal from 'sweetalert2';

  const swalConfig = {
      width: '350px',
      timer: 1500,
      timerProgressBar: true,
      showConfirmButton: false,
  };

  const roles = ref([]);
  const loadingRoles = ref(true);
  const cargandoProceso = ref(false);
  const mostrarModal = ref(false);
  const editando = ref(false);

  const roleColumns = [
      { key: 'idTipoRolUsuario', label: '#', width: '80px', align: 'center' },
      { key: 'tipoRolUsuario', label: 'Tipo de Rol', align: 'left' }
  ];

  const formulario = ref({
      idTipoRolUsuario: null,
      tipoRolUsuario: ''
  });


  const fetchRoles = async () => {
      try {
          loadingRoles.value = true;
          const data = await getAllRoles();
          roles.value = data.filter(r => r.status !== 0); 
      } catch (error) {
          Swal.fire({ ...swalConfig, icon: 'error', title: 'Error al cargar roles' });
      } finally {
          loadingRoles.value = false;
      }
  };

  const abrirModalCrear = () => {
      editando.value = false;
      formulario.value = { idTipoRolUsuario: null, tipoRolUsuario: '' };
      mostrarModal.value = true;
  };

  const abrirModalEditar = (item) => {
      editando.value = true;
      formulario.value = { ...item }; 
      mostrarModal.value = true;
  };

  const guardar = async () => {
      if (!formulario.value.tipoRolUsuario?.trim()) {
          Swal.fire({ ...swalConfig, icon: 'warning', title: 'Ingrese el nombre del rol' });
          return;
      }

      cargandoProceso.value = true;
      try {
          if (editando.value) {
              const id = Number(formulario.value.idTipoRolUsuario);
              const datos = { tipoRolUsuario: formulario.value.tipoRolUsuario };
              
              await actualizarTipoRolUsuario(id, datos); 
          } else {
              await crearTipoRolUsuario({ 
                  tipoRolUsuario: formulario.value.tipoRolUsuario 
              });
          }
          
          Swal.fire({ ...swalConfig, icon: 'success', title: editando.value ? 'Actualizado' : 'Creado' });
          mostrarModal.value = false;
          fetchRoles(); 
      } catch (error) {
          const msg = error.message && Array.isArray(error.message) ? error.message[0] : error.message;
          Swal.fire({ ...swalConfig, icon: 'error', title: 'Error', text: msg || 'No se pudo guardar', timer: 2500 });
      } finally {
          cargandoProceso.value = false;
      }
  };

  const confirmarEliminar = async (id) => {
      const result = await Swal.fire({
          title: '¿Eliminar Rol?',
          text: "Esta acción marcará el rol como inactivo.",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Eliminar',
          cancelButtonText: 'Cancelar',
          customClass: {
              confirmButton: 'btn btn-danger btn-sm mx-1',
              cancelButton: 'btn btn-outline-secondary btn-sm mx-1'
          },
          buttonsStyling: false
      });

      if (result.isConfirmed) {
          try {
              await eliminarTipoRolUsuario(id);
              Swal.fire({ ...swalConfig, icon: 'success', title: 'Eliminado' });
              fetchRoles();
          } catch (error) {
              Swal.fire({ ...swalConfig, icon: 'error', title: 'No se pudo eliminar' });
          }
      }
  };

  onMounted(fetchRoles);
</script>

<template>
    <div class="bg-white shadow m-2 rounded-lg p-2">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="text-oxxean-primary font-weight-bold mb-0">Configuración de Roles</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-sm btn-size-oxxean">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="roles" 
            :columns="roleColumns" 
            :loading="loadingRoles" 
            filterKey="tipoRolUsuario" 
            searchPlaceholder="buscar rol..."
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoRolUsuario)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Rol' : 'Nuevo Rol'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre del Rol</label>
                <input 
                    v-model="formulario.tipoRolUsuario" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Administrador, Operador..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>