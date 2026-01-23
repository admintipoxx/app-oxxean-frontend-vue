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

// 1. Columnas actualizadas con Porcentaje
const columnas = [
    { key: 'idTipoRegimenPrevisional', label: 'ID', width: '80px', align: 'center' },
    { key: 'tipoRegimenPrevisional', label: 'Régimen Previsional', align: 'left' },
    { key: 'porcentajeTipoRegimenPrevisional', label: '% Cotización', width: '120px', align: 'center' },
];

const listaRegimenes = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

// 2. Formulario con el nuevo atributo entero
const formulario = ref({
    idTipoRegimenPrevisional: null,
    tipoRegimenPrevisional: '',
    porcentajeTipoRegimenPrevisional: 0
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
    // Reset incluyendo el porcentaje
    formulario.value = { 
        idTipoRegimenPrevisional: null, 
        tipoRegimenPrevisional: '',
        porcentajeTipoRegimenPrevisional: 0 
    };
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
        // 3. Payload formateado con Number entero (parseInt por seguridad)
        const payload = { 
            tipoRegimenPrevisional: formulario.value.tipoRegimenPrevisional,
            porcentajeTipoRegimenPrevisional: parseInt(formulario.value.porcentajeTipoRegimenPrevisional) || 0
        };

        if (editando.value) {
            await actualizarRegimenPrevisional(formulario.value.idTipoRegimenPrevisional, payload);
        } else {
            await crearRegimenPrevisional(payload);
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
    <div class="bg-white shadow m-2 rounded-lg p-2">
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
            <template #cell-porcentajeTipoRegimenPrevisional="{ item }">
                <span class="">{{ item.porcentajeTipoRegimenPrevisional }}%</span>
            </template>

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
            <div class="form-row">
                <div class="form-group col-md-8">
                    <label class="small font-weight-bold">Nombre del Régimen</label>
                    <input 
                        v-model="formulario.tipoRegimenPrevisional" 
                        type="text" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="Ej: AFP, IPS, etc..."
                    >
                </div>
                <div class="form-group col-md-4">
                    <label class="small font-weight-bold">Porcentaje (%)</label>
                    <input 
                        v-model="formulario.porcentajeTipoRegimenPrevisional" 
                        type="number" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="0"
                        onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                        @keyup.enter="guardar"
                    >
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>