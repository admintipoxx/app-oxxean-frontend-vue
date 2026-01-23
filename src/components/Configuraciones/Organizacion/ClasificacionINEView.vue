<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposClasificacionIne, 
    crearTipoClasificacionIne, 
    actualizarTipoClasificacionIne, 
    eliminarTipoClasificacionIne 
} from '@/api/tipoClasificacionIneApi'; 

import DataTableComponents from '@/utils/DataTableComponents.vue';
import ModalFormConfiguraciones from '@/utils/ModalFormConfiguraciones.vue';
import Swal from 'sweetalert2';

const swalConfig = {
    width: '350px',
    timer: 1100,
    timerProgressBar: true,
    showConfirmButton: false,
    buttonsStyling: false
};

const columnas = [
    { key: 'idTipoClasificacionIne', label: '#', width: '80px', align: 'center' },
    { key: 'tipoClasificacionIne', label: 'Tipo Clasificación INE', align: 'left' },
];

const listaClasificaciones = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoClasificacionIne: null,
    tipoClasificacionIne: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerTiposClasificacionIne();
        const data = response.data || response;
        listaClasificaciones.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Clasificacion INE' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoClasificacionIne: null, tipoClasificacionIne: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoClasificacionIne.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            await actualizarTipoClasificacionIne(formulario.value.idTipoClasificacionIne, { 
                tipoClasificacionIne: formulario.value.tipoClasificacionIne 
            });
        } else {
            await crearTipoClasificacionIne({ 
                tipoClasificacionIne: formulario.value.tipoClasificacionIne 
            });
        }
        
        Swal.fire({ ...swalConfig, icon: 'success', title: editando.value ? 'Actualizado' : 'Creado' });
        mostrarModal.value = false;
        cargarDatos();
    } catch (error) {
        const msg = Array.isArray(error.message) ? error.message[0] : error.message || 'Error';
        Swal.fire({ ...swalConfig, icon: 'error', title: msg, timer: 2000 });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar?',
        text: "La clasificación se marcará como inactiva",
        icon: 'warning',
        width: '350px',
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
            await eliminarTipoClasificacionIne(id);
            Swal.fire({ ...swalConfig, icon: 'success', title: 'Eliminado' });
            cargarDatos();
        } catch (error) {
            Swal.fire({ ...swalConfig, icon: 'error', title: 'Error al eliminar' });
        }
    }
};

onMounted(cargarDatos);
</script>

<template>
    <div class="bg-white shadow m-2 rounded-lg p-2">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Clasificaciones INE</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaClasificaciones" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoClasificacionIne"
            searchPlaceholder="clasificación INE..."
            fileName="Tipos_Clasificacion_INE"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoClasificacionIne)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Clasificación INE' : 'Agregar Clasificación INE'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre de la Clasificación</label>
                <input 
                    v-model="formulario.tipoClasificacionIne" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Personal Permanente, Temporal..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>