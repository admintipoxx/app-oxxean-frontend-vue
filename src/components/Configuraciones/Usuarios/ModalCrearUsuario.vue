<script setup>
import { reactive, ref, watch, computed } from 'vue';
import { getAllRoles } from '@/api/rolesApi';
import { registerUser, updateUser } from '@/api/usersApi'; // Importamos ambas
import Swal from 'sweetalert2';

const props = defineProps({
    isVisible: { type: Boolean, default: false },
    userToEdit: { type: Object, default: null } // Prop para recibir los datos al editar
});

const emit = defineEmits(['close', 'userCreated']);
const loading = ref(false);
const roles = ref([]);

// Título dinámico
const isEditing = computed(() => !!props.userToEdit);

const form = reactive({
    nombreUsuario: '',
    passwordUsuario: '',
    idTipoRolUsuario: null,
    status: 1
});

const resetForm = () => {
    if (isEditing.value) {
        // Cargar datos del usuario a editar
        form.nombreUsuario = props.userToEdit.nombreUsuario;
        form.passwordUsuario = ''; // La contraseña se deja vacía al editar
        form.status = props.userToEdit.status;
        form.idTipoRolUsuario = props.userToEdit.rol?.idTipoRolUsuario || props.userToEdit.idTipoRolUsuario;
    } else {
        // Reset para nuevo usuario
        form.nombreUsuario = '';
        form.passwordUsuario = '';
        form.status = 1;
        if (roles.value.length > 0) {
            form.idTipoRolUsuario = roles.value[0].idTipoRolUsuario;
        }
    }
};

const cargarRoles = async () => {
    try {
        const data = await getAllRoles();
        roles.value = data;
        // Solo asignar por defecto si no estamos editando
        if (roles.value.length > 0 && !form.idTipoRolUsuario && !isEditing.value) {
            form.idTipoRolUsuario = roles.value[0].idTipoRolUsuario;
        }
    } catch (error) {
        console.error("Error al cargar roles:", error.message);
    }
};

watch(() => props.isVisible, async (newVal) => {
    if (newVal) {
        await cargarRoles();
        resetForm();
    }
});

const closeModal = () => {
    emit('close');
};

const handleSubmit = async () => {
    if (!form.idTipoRolUsuario) return Swal.fire('Aviso', "Seleccione un rol", 'warning');
    
    loading.value = true;
    try {
        if (isEditing.value) {
            // Lógica de Actualización
            const id = props.userToEdit.idUsuario;
            await updateUser(id, form);
            Swal.fire({ icon: 'success', title: 'Usuario actualizado', timer: 1500, showConfirmButton: false });
        } else {
            // Lógica de Creación
            await registerUser(form);
            Swal.fire({ icon: 'success', title: 'Usuario creado', timer: 1500, showConfirmButton: false });
        }
        
        emit('userCreated'); 
        closeModal();
    } catch (error) {
        Swal.fire('Error', error.message || "Error en la operación", 'error');
    } finally {
        loading.value = false;
    }
};
</script>

<template>
  <div v-if="isVisible">
    <div class="modal-backdrop fade show"></div>
    
    <div class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 shadow-lg">
          
          <div class="modal-header bg-oxxean-primary text-white p-2">
            <h5 class="modal-title font-weight-bold ml-2">
                {{ isEditing ? 'Editar Usuario' : 'Crear Nuevo Usuario' }}
            </h5>
          </div>

          <form @submit.prevent="handleSubmit">
            <div class="modal-body">
                <div class="form-row">
                  <div class="form-group col-md-6">
                    <label>Nombre de Usuario</label>
                    <input v-model="form.nombreUsuario" type="text" class="form-control form-control-sm" placeholder="Ej: Ricardo" required>
                  </div>
                  <div class="form-group col-md-6">
                    <label>Contraseña {{ isEditing ? '(Opcional)' : '' }}</label>
                    <input 
                      v-model="form.passwordUsuario" 
                      type="password" 
                      class="form-control form-control-sm" 
                      placeholder="********" 
                      :required="!isEditing"
                    >
                    <small v-if="isEditing" class="text-muted">Dejar en blanco para no cambiarla</small>
                  </div>
                </div>
                
                <div class="form-row">
                  <div class="form-group col-md-6">
                    <label>Rol de Usuario</label>
                    <select v-model="form.idTipoRolUsuario" class="form-control form-control-sm" required>
                      <option v-for="rol in roles" :key="rol.idTipoRolUsuario" :value="rol.idTipoRolUsuario">
                        {{ rol.tipoRolUsuario }}
                      </option>
                    </select>
                  </div>
                  <div class="form-group col-md-6">
                    <label>Estado</label>
                    <select v-model="form.status" class="form-control form-control-sm">
                      <option :value="1">Activo</option>
                      <option :value="0">Inactivo</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="modal-footer bg-light ">
                  <button type="button" class="btn btn-sm btn-outline-secondary mr-2 btn-size-oxxean" @click="closeModal" :disabled="loading">
                  <i class="fa-solid fa-circle-xmark"></i> Cancelar
                  </button>
                  <button type="submit" class="btn-sm btn-oxxean-primary btn-size-oxxean shadow-sm" :disabled="loading">
                    <span v-if="loading" class="spinner-border spinner-border-sm mr-1"></span>
                    <i class="fas fa-save mr-1"></i>
                    {{ loading ? 'Procesando...' : (isEditing ? 'Guardar Cambios' : 'Crear Usuario') }}
                  </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}
.modal {
  z-index: 1050;
}
</style>