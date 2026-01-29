<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposRegimenHorario, 
    crearTipoRegimenHorario, 
    actualizarTipoRegimenHorario, 
    eliminarTipoRegimenHorario 
} from '@/api/tipoRegimenHorarioApi';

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
    { key: 'idTipoRegimenHorario', label: '#', width: '80px', align: 'center' },
    { key: 'tipoRegimenHorario', label: 'Tipo de Régimen Horario', align: 'left' },
];

const listaRegimenes = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoRegimenHorario: null,
    tipoRegimenHorario: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerTiposRegimenHorario();
        const data = response.data || response; 
        listaRegimenes.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Regimen Horarios' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoRegimenHorario: null, tipoRegimenHorario: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoRegimenHorario.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            await actualizarTipoRegimenHorario(formulario.value.idTipoRegimenHorario, { 
                tipoRegimenHorario: formulario.value.tipoRegimenHorario 
            });
        } else {
            await crearTipoRegimenHorario({ 
                tipoRegimenHorario: formulario.value.tipoRegimenHorario 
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
        text: "El régimen se marcará como inactivo",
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
            await eliminarTipoRegimenHorario(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Régimen Horario</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaRegimenes" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoRegimenHorario"
            searchPlaceholder="tipo de régimen..."
            fileName="Tipos_Regimen_Horario"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoRegimenHorario)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Régimen' : 'Agregar Régimen'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre del Tipo de Régimen</label>
                <input 
                    v-model="formulario.tipoRegimenHorario" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Diurno, Nocturno, Mixto..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>