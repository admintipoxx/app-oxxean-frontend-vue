<script setup>
    import { ref, watch, onMounted } from 'vue';
    import { actualizarEstadoEmpleado } from '@/api/empleadoApi';
    import { obtenerTiposEstadoEmpleado } from '@/api/tipoEstadoEmpleadoApi'; // Importamos el nuevo API
    import Swal from 'sweetalert2';

    const props = defineProps({
        show: Boolean,
        empleado: Object
    });

    const emit = defineEmits(['close', 'actualizado']);

    const selectedEstado = ref(null);
    const estados = ref([]); // Lista para almacenar los tipos desde el back
    const enviando = ref(false);
    const cargandoEstados = ref(false);

    // Cargar la lista de estados desde el backend
    const cargarListaEstados = async () => {
        cargandoEstados.value = true;
        try {
            const data = await obtenerTiposEstadoEmpleado();
            estados.value = data;
        } catch (error) {
            console.error("No se pudieron cargar los estados del servidor");
        } finally {
            cargandoEstados.value = false;
        }
    };

    // Llamamos a la carga cuando se monta el componente
    onMounted(cargarListaEstados);

    // Sincronizar el estado del empleado seleccionado
    watch(() => props.empleado, (newVal) => {
        if (newVal) {
            // Nota: Usamos idEstado que es como viene mapeado en tu fetchEmpleados del padre
            selectedEstado.value = newVal.idEstado;
        }
    }, { immediate: true });

    const guardarCambio = async () => {
        if (!selectedEstado.value) return;
        
        enviando.value = true;
        try {
            await actualizarEstadoEmpleado(props.empleado.idEmpleado, selectedEstado.value);
            
            Swal.fire({
                icon: 'success',
                title: '¡Éxito!',
                text: 'Estado actualizado correctamente',
                timer: 2000,
                showConfirmButton: false
            });
            
            emit('actualizado'); 
            emit('close');
        } catch (error) {
            Swal.fire('Error', 'No se pudo actualizar el estado', 'error');
        } finally {
            enviando.value = false;
        }
    };
</script>

<template>
    <div v-if="show" class="modal-backdrop fade show"></div>
    <div v-if="show" class="modal fade show d-block" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-dialog-centered" role="document">
            <div class="modal-content border-0 shadow-lg">
                <div class="modal-header bg-oxxean-primary text-white p-2">
                    <h5 class="modal-title ml-2">Actualizar Estado: {{ empleado?.nombreCompleto }}</h5>
                </div>
                <div class="modal-body ">
                    <label class="font-weight-bold text-secondary">Seleccione el nuevo estado:</label>
                    
                    <div v-if="cargandoEstados" class="text-center p-2">
                        <i class="fas fa-spinner fa-spin mr-2"></i> Cargando opciones...
                    </div>

                    <select v-else v-model="selectedEstado" class="form-control custom-select">
                        <option :value="null" disabled>-- Seleccione un estado --</option>
                        <option 
                            v-for="estado in estados" 
                            :key="estado.idTipoEstadoEmpleado" 
                            :value="estado.idTipoEstadoEmpleado"
                        >
                            {{ estado.tipoEstadoEmpleado }}
                        </option>
                    </select>
                </div>
                <div class="modal-footer bg-light ">
                    <button 
                        type="button" 
                        class="btn btn-sm btn-outline-secondary mr-2 btn-size-oxxean" 
                        @click="$emit('close')"
                    >
                        <i class="fa-solid fa-circle-xmark"></i> 
                        Cancelar
                    </button>
                    <button 
                        type="button" 
                        class="btn-oxxean-primary btn-size-oxxean btn-sm" 
                        :disabled="enviando || cargandoEstados"
                        @click="guardarCambio"
                    >
                        <i v-if="enviando" class="fas fa-spinner fa-spin mr-1"></i>
                        <i v-else class="fas fa-save mr-1"></i>
                        Guardar
                    </button>
                </div>
            </div>
        </div>
     </div>
</template>

<style scoped>
.modal-backdrop { z-index: 1040; background-color: rgba(0,0,0,0.5); }
.modal { z-index: 1050; }
</style>