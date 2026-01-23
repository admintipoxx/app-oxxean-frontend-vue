<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposEstadoCivil, 
    crearTipoEstadoCivil, 
    actualizarTipoEstadoCivil, 
    eliminarTipoEstadoCivil 
} from '@/api/tipoEstadoCivilApi'; 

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
    { key: 'idTipoEstadoCivil', label: '#', width: '80px', align: 'center' },
    { key: 'tipoEstadoCivil', label: 'Estado Civil', align: 'left' },
];

const listaEstados = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoEstadoCivil: null,
    tipoEstadoCivil: '',
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposEstadoCivil();
        // Filtramos para mostrar solo los que no están eliminados lógicamente (status 0)
        listaEstados.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar estados civiles' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoEstadoCivil: null, tipoEstadoCivil: '', status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoEstadoCivil.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            // Tu API usa PUT y recibe el DTO completo
            await actualizarTipoEstadoCivil({ 
                idTipoEstadoCivil: formulario.value.idTipoEstadoCivil,
                tipoEstadoCivil: formulario.value.tipoEstadoCivil,
                status: formulario.value.status
            });
        } else {
            // Al crear, solo enviamos el nombre para evitar el error 400 de NestJS
            await crearTipoEstadoCivil({ 
                tipoEstadoCivil: formulario.value.tipoEstadoCivil 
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
        text: "El registro se marcará como inactivo",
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
            await eliminarTipoEstadoCivil(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Estado Civil</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaEstados" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoEstadoCivil"
            searchPlaceholder="buscar estado..."
            fileName="Maestro_Estado_Civil"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoEstadoCivil)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Estado Civil' : 'Agregar Estado Civil'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Descripción del Estado Civil</label>
                <input 
                    v-model="formulario.tipoEstadoCivil" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Soltero(a), Casado(a), Viudo(a)..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>