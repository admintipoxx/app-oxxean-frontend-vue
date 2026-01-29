<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerLocaciones, 
    crearLocacion, 
    actualizarLocacion, 
    eliminarLocacion 
} from '@/api/locacionApi'; 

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

// 1. Agregamos codLocacion a las columnas
const columnas = [
    { key: 'idLocacion', label: '#', width: '6%', align: 'center' },
    { key: 'codLocacion', label: 'COD Locacion', width: '15%', align: 'center' },
    { key: 'nombreLocacion', label: 'Nombre de Locación', align: 'left' },
];

const listaLocaciones = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

// 2. Agregamos codLocacion al formulario
const formulario = ref({
    idLocacion: null,
    codLocacion: null,
    nombreLocacion: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerLocaciones();
        const data = response.data || response;
        listaLocaciones.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Locaciones' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    // 3. Reset del formulario incluyendo el código
    formulario.value = { idLocacion: null, codLocacion: null, nombreLocacion: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.nombreLocacion.trim()) return;
    if (!formulario.value.codLocacion) {
        return Swal.fire({ ...swalConfig, icon: 'warning', text: 'El código es obligatorio' });
    }

    cargandoProceso.value = true;
    try {
        // 4. Preparamos el payload con ambos campos
        const payload = { 
            nombreLocacion: formulario.value.nombreLocacion,
            codLocacion: Number(formulario.value.codLocacion)
        };

        if (editando.value) {
            await actualizarLocacion(formulario.value.idLocacion, payload);
        } else {
            await crearLocacion(payload);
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
        text: "La locación se marcará como inactiva",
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
            await eliminarLocacion(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Lista de Locaciones</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaLocaciones" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="nombreLocacion"
            searchPlaceholder="buscar locación..."
            fileName="Maestro_Locaciones"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idLocacion)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Locación' : 'Agregar Locación'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-row">
                <div class="form-group col-md-4">
                    <label class="small font-weight-bold">Código</label>
                    <input 
                        v-model="formulario.codLocacion" 
                        type="number" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="0"
                    >
                </div>
                <div class="form-group col-md-8">
                    <label class="small font-weight-bold">Nombre de la Locación</label>
                    <input 
                        v-model="formulario.nombreLocacion" 
                        type="text" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="Ej: Bodega Central..."
                        @keyup.enter="guardar"
                    >
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>