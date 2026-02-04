<script setup>
import { ref } from 'vue';
import { actualizarFotoEmpleado } from '@/api/empleadoApi'; 

const props = defineProps(['show', 'empleado']);
const emit = defineEmits(['close', 'actualizado']);

const selectedFile = ref(null);
const previewUrl = ref(null);
const loading = ref(false);

const onFileSelected = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        alert("El archivo es demasiado grande. Máximo 2MB.");
        return;
    }

    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
};

const subirFoto = async () => {
    if (!selectedFile.value) return;
    
    loading.value = true;
    try {
        await actualizarFotoEmpleado(props.empleado.idEmpleado, selectedFile.value);
        
        alert('Foto actualizada con éxito');
        emit('actualizado'); 
        cerrarYLimpiar();
    } catch (error) {
        alert(error.message || 'Error al procesar la imagen en el servidor');
    } finally {
        loading.value = false;
    }
};

const cerrarYLimpiar = () => {
    selectedFile.value = null;
    previewUrl.value = null;
    emit('close');
};
</script>

<template>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" style="background: rgba(0,0,0,0.5)">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content shadow-lg border-0">
                <div class="modal-header bg-oxxean-primary text-white p-2">
                    <h5 class="modal-title font-weight-bold">
                        <i class="fas fa-user-circle mr-2"></i>Foto de Perfil
                    </h5>
                </div>
                
                <div class="modal-body text-center p-4">
                    <p class="text-muted mb-4">Colaborador: <strong>{{ empleado?.nombreCompleto }}</strong></p>
                    
                    <div class="position-relative d-inline-block mb-3">
                        <img :src="previewUrl || (empleado?.fotoEmpleado ? `http://localhost:3000${empleado.fotoEmpleado}` : '/img/default-avatar.png')" 
                             class="img-thumbnail rounded-circle shadow-sm" 
                             style="width: 160px; height: 160px; object-fit: cover; border: 3px solid #f8f9fa;">
                    </div>
            
                    <div class="form-group mt-3">
                        <label class="btn btn-outline-primary btn-sm px-4">
                            <i class="fas fa-upload mr-2"></i>{{ selectedFile ? 'Cambiar selección' : 'Seleccionar Imagen' }}
                            <input type="file" hidden @change="onFileSelected" accept="image/png, image/jpeg, image/jpg">
                        </label>
                        <div v-if="selectedFile" class="small text-success mt-1">
                            <i class="fas fa-check-circle"></i> {{ selectedFile.name }}
                        </div>
                    </div>
                    <small class="text-muted d-block mt-2">Formatos: JPG o PNG (Máx. 2MB)</small>
                </div>

                <div class="modal-footer bg-light">
                    <button type="button" class="btn btn-outline-secondary btn-sm px-4" @click="cerrarYLimpiar" :disabled="loading">
                        <i class="fa-solid fa-circle-xmark mr-1"></i> 
                        Cancelar
                    </button>
                    <button type="button" class="btn-oxxean-primary btn-size-oxxean btn-sm" :disabled="!selectedFile || loading" @click="subirFoto">
                        <span v-if="loading" class="spinner-border spinner-border-sm mr-1"></span>
                        <i v-else class="fas fa-save mr-1"></i>
                        Guardar Foto
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>