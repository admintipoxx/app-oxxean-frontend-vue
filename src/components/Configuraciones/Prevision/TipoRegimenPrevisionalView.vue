<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerRegimenesPrevisionales, 
    crearRegimenPrevisional, 
    actualizarRegimenPrevisional, 
    eliminarRegimenPrevisional 
} from '@/api/tipoRegimenPrevisionalApi';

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
    { key: 'idTipoRegimenPrevisional', label: 'ID', width: '80px', align: 'center' },
    { key: 'tipoRegimenPrevisional', label: 'Régimen Previsional', align: 'left' },
];

const listaRegimenes = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoRegimenPrevisional: null,
    tipoRegimenPrevisional: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerRegimenesPrevisionales();
        listaRegimenes.value = data.filter(r => r.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Tipos Regimenes Previsionales' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoRegimenPrevisional: null, tipoRegimenPrevisional: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoRegimenPrevisional.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            await actualizarRegimenPrevisional(formulario.value.idTipoRegimenPrevisional, { 
                tipoRegimenPrevisional: formulario.value.tipoRegimenPrevisional 
            });
        } else {
            await crearRegimenPrevisional({ 
                tipoRegimenPrevisional: formulario.value.tipoRegimenPrevisional 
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
        text: "El registro pasará a estar inactivo",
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
            await eliminarRegimenPrevisional(id);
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
    <div class="container-fluid pt-2 p-0">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Regímenes Previsionales</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaRegimenes" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoRegimenPrevisional"
            searchPlaceholder="nombre del régimen"
            fileName="Regimenes_Previsionales"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoRegimenPrevisional)" class="btn btn-sm btn-light border text-danger shadow-sm">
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
                <label class="small font-weight-bold">Nombre del Régimen Previsional</label>
                <input 
                    v-model="formulario.tipoRegimenPrevisional" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: AFP, IPS, etc..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>