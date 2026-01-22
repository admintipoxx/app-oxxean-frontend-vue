<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposFormaPago, 
    crearTipoFormaPago, 
    actualizarTipoFormaPago, 
    eliminarTipoFormaPago 
} from '@/api/tipoFormaPagoApi'; 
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
    { key: 'idTipoFormaPago', label: 'ID', width: '80px', align: 'center' },
    { key: 'tipoFormaPago', label: 'Forma de Pago', align: 'left' },
];

const listaFormasPago = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoFormaPago: null,
    tipoFormaPago: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposFormaPago();
        listaFormasPago.value = data.filter(i => i.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Formas de Pago' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoFormaPago: null, tipoFormaPago: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoFormaPago.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            await actualizarTipoFormaPago({
                idTipoFormaPago: formulario.value.idTipoFormaPago,
                tipoFormaPago: formulario.value.tipoFormaPago
            });
        } else {
            await crearTipoFormaPago({ 
                tipoFormaPago: formulario.value.tipoFormaPago 
            });
        }
        
        Swal.fire({ 
            ...swalConfig, 
            icon: 'success', 
            title: editando.value ? 'Actualizado' : 'Creado' 
        });
        
        mostrarModal.value = false;
        cargarDatos();
    } catch (error) {
        const msg = error.message && Array.isArray(error.message) ? error.message[0] : 'Error al procesar';
        Swal.fire({ ...swalConfig, width: '350px', icon: 'error', title: msg, timer: 2000 });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar?',
        text: "Se quitará de la lista activa",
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
            await eliminarTipoFormaPago(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Formas de Pago</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaFormasPago" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoFormaPago"
            searchPlaceholder="forma de pago"
            fileName="Formas_de_Pago"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoFormaPago)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Forma de Pago' : 'Agregar Forma de Pago'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Descripción de Forma de Pago</label>
                <input 
                    v-model="formulario.tipoFormaPago" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Efectivo, Transferencia, etc..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>