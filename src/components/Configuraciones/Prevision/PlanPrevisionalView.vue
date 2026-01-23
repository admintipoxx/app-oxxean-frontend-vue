<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerPlanesPrevisionales, 
    crearPlanPrevisional, 
    actualizarPlanPrevisional, 
    eliminarPlanPrevisional 
} from '@/api/planPrevisionalApi'; 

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
    { key: 'idPlanPrevisional', label: '#', width: '80px', align: 'center' },
    { key: 'planPrevisional', label: 'Institución Previsional (AFP)', align: 'left' },
];

const listaPlanes = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idPlanPrevisional: null,
    planPrevisional: '',
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerPlanesPrevisionales();
        // Filtramos los activos (status != 0)
        listaPlanes.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los planes previsionales' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idPlanPrevisional: null, planPrevisional: '', status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { 
        idPlanPrevisional: item.idPlanPrevisional,
        planPrevisional: item.planPrevisional,
        status: item.status
    };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.planPrevisional.trim()) {
        Swal.fire({ ...swalConfig, icon: 'warning', title: 'Ingrese el nombre del plan' });
        return;
    }

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            // PATCH: id en URL, datos en el body
            await actualizarPlanPrevisional(formulario.value.idPlanPrevisional, {
                planPrevisional: formulario.value.planPrevisional,
                status: formulario.value.status
            });
        } else {
            // POST: Solo el nombre (sin status para evitar error 400 de NestJS)
            await crearPlanPrevisional({ 
                planPrevisional: formulario.value.planPrevisional 
            });
        }
        
        Swal.fire({ ...swalConfig, icon: 'success', title: editando.value ? 'Actualizado' : 'Creado' });
        mostrarModal.value = false;
        cargarDatos();
    } catch (error) {
        const msg = Array.isArray(error.message) ? error.message[0] : error.message || 'Error';
        Swal.fire({ ...swalConfig, icon: 'error', title: 'Error', text: msg, timer: 2500 });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar?',
        text: "El plan previsional se marcará como inactivo",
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
            await eliminarPlanPrevisional(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Planes Previsionales</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar Plan
            </button>
        </div>

        <DataTableComponents 
            :data="listaPlanes" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="planPrevisional"
            searchPlaceholder="buscar institución..."
            fileName="Maestro_Planes_Previsionales"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idPlanPrevisional)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Plan Previsional' : 'Agregar Plan Previsional'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre de la AFP / Institución</label>
                <input 
                    v-model="formulario.planPrevisional" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Habitat, Provida, Modelo..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>