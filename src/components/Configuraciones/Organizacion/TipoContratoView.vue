<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposContrato, 
    crearTipoContrato, 
    actualizarTipoContrato, 
    eliminarTipoContrato 
} from '@/api/tipoContratoApi';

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

// 1. Agregamos el Código a las columnas
const columnas = [
    { key: 'idTipoContrato', label: '#', width: '7%', align: 'center' },
    { key: 'codTipoContrato', label: 'Cod Tipo Contrato', width: '15%', align: 'center' },
    { key: 'tipoContrato', label: 'Tipo de Contrato', align: 'left' },
];

const listaContratos = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

// 2. Agregamos codTipoContrato al formulario inicial
const formulario = ref({
    idTipoContrato: null,
    codTipoContrato: null,
    tipoContrato: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerTiposContrato();
        listaContratos.value = response.data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Tipos de Contrato' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    // 3. Reset del formulario incluyendo el nuevo código
    formulario.value = { idTipoContrato: null, codTipoContrato: null, tipoContrato: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    // Validaciones
    if (!formulario.value.tipoContrato.trim()) return;
    if (!formulario.value.codTipoContrato) {
        return Swal.fire({ ...swalConfig, icon: 'warning', text: 'El código es obligatorio' });
    }

    cargandoProceso.value = true;
    try {
        // 4. Payload con ambos atributos
        const payload = { 
            tipoContrato: formulario.value.tipoContrato,
            codTipoContrato: Number(formulario.value.codTipoContrato)
        };

        if (editando.value) {
            await actualizarTipoContrato(formulario.value.idTipoContrato, payload);
        } else {
            await crearTipoContrato(payload);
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
        text: "El contrato se marcará como inactivo",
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
            await eliminarTipoContrato(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Tipos de Contrato</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaContratos" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoContrato"
            searchPlaceholder="tipo de contrato"
            fileName="Tipos_Contrato"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoContrato)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Contrato' : 'Agregar Contrato'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-row">
                <div class="form-group col-md-4">
                    <label class="small font-weight-bold">Cod Tipo Contrato</label>
                    <input 
                        v-model="formulario.codTipoContrato" 
                        type="number" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="0"
                    >
                </div>
                <div class="form-group col-md-8">
                    <label class="small font-weight-bold">Nombre del Tipo de Contrato</label>
                    <input 
                        v-model="formulario.tipoContrato" 
                        type="text" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="Ej: Indefinido..."
                        @keyup.enter="guardar"
                    >
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>