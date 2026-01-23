<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposEstadoEmpleado, 
    crearTipoEstadoEmpleado, 
    actualizarTipoEstadoEmpleado, 
    eliminarTipoEstadoEmpleado 
} from '@/api/tipoEstadoEmpleadoApi'; 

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
    { key: 'idTipoEstadoEmpleado', label: '#', width: '80px', align: 'center' },
    { key: 'tipoEstadoEmpleado', label: 'Estado del Empleado', align: 'left' },
];

const listaEstados = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoEstadoEmpleado: null,
    tipoEstadoEmpleado: '',
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposEstadoEmpleado();
        listaEstados.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los datos' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoEstadoEmpleado: null, tipoEstadoEmpleado: '', status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoEstadoEmpleado.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            // PATCH /tipo-estado-empleado/:id
            await actualizarTipoEstadoEmpleado(formulario.value.idTipoEstadoEmpleado, {
                tipoEstadoEmpleado: formulario.value.tipoEstadoEmpleado,
                status: formulario.value.status
            });
        } else {
            // POST /tipo-estado-empleado (sin status)
            await crearTipoEstadoEmpleado({ 
                tipoEstadoEmpleado: formulario.value.tipoEstadoEmpleado 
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
            await eliminarTipoEstadoEmpleado(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Maestro de Estados de Empleado</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaEstados" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoEstadoEmpleado"
            searchPlaceholder="buscar estado..."
            fileName="Maestro_Estados_Empleado"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoEstadoEmpleado)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Estado' : 'Agregar Estado'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Descripción del Estado</label>
                <input 
                    v-model="formulario.tipoEstadoEmpleado" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Activo, Vacaciones, Licencia, Retirado..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>