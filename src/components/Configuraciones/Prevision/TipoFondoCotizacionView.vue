<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposFondoCotizacion, 
    crearTipoFondoCotizacion, 
    actualizarTipoFondoCotizacion, 
    eliminarTipoFondoCotizacion 
} from '@/api/tipoFondoCotizacionApi';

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
    { key: 'idTipoFondoCotizacion', label: 'ID', width: '80px', align: 'center' },
    { key: 'tipoFondoCotizacion', label: 'Fondo de Cotización', align: 'left' },
    { key: 'porcentajeTipoFondoCotizacion', label: '% Cotización', width: '120px', align: 'center' },
];

const listaFondos = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoFondoCotizacion: null,
    tipoFondoCotizacion: '',
    porcentajeTipoFondoCotizacion: 0
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposFondoCotizacion();
        listaFondos.value = data.filter(f => f.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Tipos Fondos Cotizaciones' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoFondoCotizacion: null, tipoFondoCotizacion: '', porcentajeTipoFondoCotizacion: 0 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoFondoCotizacion.trim()) return;

    cargandoProceso.value = true;
    try {
        const payload = { 
            tipoFondoCotizacion: formulario.value.tipoFondoCotizacion,
            porcentajeTipoFondoCotizacion: Number(formulario.value.porcentajeTipoFondoCotizacion)
        };

        if (editando.value) {
            await actualizarTipoFondoCotizacion(formulario.value.idTipoFondoCotizacion, payload);
        } else {
            await crearTipoFondoCotizacion(payload);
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
        text: "El fondo quedará inactivo",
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
            await eliminarTipoFondoCotizacion(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Tipos de Fondo Cotización</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaFondos" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoFondoCotizacion"
            searchPlaceholder="nombre del fondo"
            fileName="Fondos_Cotizacion"
        >
            <template #cell-porcentajeTipoFondoCotizacion="{ item }">
                {{ item.porcentajeTipoFondoCotizacion }}%
            </template>

            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoFondoCotizacion)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Fondo' : 'Agregar Fondo'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-row">
                <div class="form-group col-md-8">
                    <label class="small font-weight-bold">Nombre del Fondo</label>
                    <input 
                        v-model="formulario.tipoFondoCotizacion" 
                        type="text" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="Ej: Fonasa, Isapre..."
                    >
                </div>
                <div class="form-group col-md-4">
                    <label class="small font-weight-bold">% Cotización</label>
                    <div class="input-group input-group-sm">
                        <input 
                            v-model="formulario.porcentajeTipoFondoCotizacion" 
                            type="number" 
                            class="form-control shadow-none" 
                            @keyup.enter="guardar"
                        >
                        <div class="input-group-append">
                            <span class="input-group-text">%</span>
                        </div>
                    </div>
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>