<script setup>
import { reactive, ref, watch } from 'vue';
import { getAllRoles } from '@/api/rolesApi';
import { registerUser } from '@/api/usersApi';

const props = defineProps({
    isVisible: { type: Boolean, default: false }
});

const emit = defineEmits(['close', 'userCreated']);
const loading = ref(false);
const roles = ref([]);

const form = reactive({
    nombreUsuario: '',
    passwordUsuario: '',
    idTipoRolUsuario: null,
    status: 1
});

const resetForm = () => {
    form.nombreUsuario = '';
    form.passwordUsuario = '';
    form.status = 1;
    if (roles.value.length > 0) {
        form.idTipoRolUsuario = roles.value[0].idTipoRolUsuario;
    }
};

const cargarRoles = async () => {
    try {
        const data = await getAllRoles();
        roles.value = data;
        if (roles.value.length > 0 && !form.idTipoRolUsuario) {
            form.idTipoRolUsuario = roles.value[0].idTipoRolUsuario;
        }
    } catch (error) {
        console.error("Error al cargar roles:", error.message);
    }
};

// Limpiar y cargar cada vez que el modal se abre
watch(() => props.isVisible, (newVal) => {
    if (newVal) {
        cargarRoles();
        resetForm();
    }
});

const closeModal = () => {
    emit('close');
};

const handleSubmit = async () => {
    if (!form.idTipoRolUsuario) return alert("Por favor seleccione un rol");
    
    loading.value = true;
    try {
        await registerUser(form);
        alert("Usuario creado exitosamente");
        emit('userCreated'); // Avisa al padre para refrescar tabla
        closeModal();
    } catch (error) {
        alert(error.message || "Error al registrar usuario");
    } finally {
        loading.value = false;
    }
};
</script>

<template>
  <div v-if="isVisible">
    <div class="modal-backdrop fade show"></div>
    
    <div class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-lg shadow-lg" role="document">
        <div class="modal-content border-0">
          
          <div class="modal-header bg-oxxean-primary text-white p-2">
            <h5 class="modal-title font-weight-bold ml-2">Crear Nuevo Usuario</h5>
          </div>

          <div class="modal-body p-4">
            <form @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group col-md-6">
                  <label class="d">Nombre de Usuario</label>
                  <input v-model="form.nombreUsuario" type="text" class="form-control form-control-sm" placeholder="Ej: Ricardo" required>
                </div>
                <div class="form-group col-md-6">
                  <label class="">Contraseña</label>
                  <input v-model="form.passwordUsuario" type="password" class="form-control form-control-sm" placeholder="********" required>
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group col-md-6">
                  <label class="">Rol de Usuario</label>
                  <select v-model="form.idTipoRolUsuario" class="form-control form-control-sm" required>
                    <option v-for="rol in roles" :key="rol.idTipoRolUsuario" :value="rol.idTipoRolUsuario">
                      {{ rol.tipoRolUsuario }}
                    </option>
                  </select>
                </div>
                <div class="form-group col-md-6">
                  <label class="">Estado</label>
                  <select v-model="form.status" class="form-control form-control-sm">
                    <option :value="1">Activo</option>
                    <option :value="0">Inactivo</option>
                  </select>
                </div>
              </div>

              <div class="d-flex justify-content-end mt-4 border-top pt-3">
                <button type="button" class="btn btn-sm btn-outline-secondary mr-2" @click="closeModal" :disabled="loading">
                 <i class="fa-solid fa-circle-xmark"></i> Cancelar
                </button>
                <button type="submit" class="btn-sm btn-oxxean-primary bg-oxxean-primary" :disabled="loading">
                  <span v-if="loading" class="spinner-border spinner-border-sm mr-1"></span>
                  <i class="fa-solid fa-circle-check"></i>
                  {{ loading ? 'Registrando...' : 'Crear Usuario' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1040;
}
.modal {
  z-index: 1050;
}
</style>