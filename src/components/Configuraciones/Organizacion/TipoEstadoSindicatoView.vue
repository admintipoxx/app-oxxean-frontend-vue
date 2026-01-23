<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposEstadoSindicato, 
    crearTipoEstadoSindicato, 
    actualizarTipoEstadoSindicato, 
    eliminarTipoEstadoSindicato 
} from '@/api/tipoEstadoSindicatoApi'; 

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
    { key: 'idTipoEstadoSindicato', label: '#', width: '80px', align: 'center' },
    { key: 'tipoEstadoSindicato', label: 'Estado Sindicato', align: 'left' },
];

const listaEstadosSindicato = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoEstadoSindicato: null,
    tipoEstadoSindicato: '',
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerTiposEstadoSindicato();
        const data = response.data || response;
        // Filtrar activos (status != 0)
        listaEstadosSindicato.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Estados de Sindicato' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoEstadoSindicato: null, tipoEstadoSindicato: '', status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoEstadoSindicato.trim()) return;

    cargandoProceso.value = true;
    try {
        const datosEnvio = { 
            tipoEstadoSindicato: formulario.value.tipoEstadoSindicato,
            status: formulario.value.status 
        };

        if (editando.value) {
            await actualizarTipoEstadoSindicato(formulario.value.idTipoEstadoSindicato, datosEnvio);
        } else {
            await crearTipoEstadoSindicato(datosEnvio);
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
        text: "El estado se marcará como inactivo",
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
            await eliminarTipoEstadoSindicato(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Tipo Estado Sindicato</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaEstadosSindicato" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoEstadoSindicato"
            searchPlaceholder="buscar estado..."
            fileName="Maestro_Estado_Sindicato"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoEstadoSindicato)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Estado Sindicato' : 'Agregar Estado Sindicato'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre del Estado</label>
                <input 
                    v-model="formulario.tipoEstadoSindicato" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Sindicalizado, No Sindicalizado, En Proceso..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>