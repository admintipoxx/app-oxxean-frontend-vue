<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposPeriodoPago, 
    crearTipoPeriodoPago, 
    actualizarTipoPeriodoPago, 
    eliminarTipoPeriodoPago 
} from '@/api/periodoPagoApi'; 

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
    { key: 'idTipoPeriodoPago', label: '#', width: '80px', align: 'center' },
    { key: 'tipoPeriodoPago', label: 'Periodo de Pago', align: 'left' },
];

const listaPeriodos = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoPeriodoPago: null,
    tipoPeriodoPago: '',
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposPeriodoPago();
        // Filtramos por status activo
        listaPeriodos.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los periodos de pago' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoPeriodoPago: null, tipoPeriodoPago: '', status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoPeriodoPago.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            // Actualización: enviamos ID y el objeto completo (incluyendo status)
            await actualizarTipoPeriodoPago(formulario.value.idTipoPeriodoPago, {
                tipoPeriodoPago: formulario.value.tipoPeriodoPago,
                status: formulario.value.status
            });
        } else {
            // Creación: Solo enviamos el campo necesario (sin status para evitar el Error 400)
            await crearTipoPeriodoPago({ 
                tipoPeriodoPago: formulario.value.tipoPeriodoPago 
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
        text: "El periodo se marcará como inactivo",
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
            await eliminarTipoPeriodoPago(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Maestro Tipos de Periodo de Pago</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaPeriodos" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoPeriodoPago"
            searchPlaceholder="buscar periodo..."
            fileName="Maestro_Periodo_Pago"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoPeriodoPago)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Periodo de Pago' : 'Agregar Periodo de Pago'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre del Periodo</label>
                <input 
                    v-model="formulario.tipoPeriodoPago" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Mensual, Quincenal, Semanal..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>