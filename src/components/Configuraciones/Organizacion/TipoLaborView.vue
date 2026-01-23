<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerTiposLabor, 
    crearTipoLabor, 
    actualizarTipoLabor, 
    eliminarTipoLabor 
} from '@/api/tipoLaborApi'; 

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

// 1. Agregamos la columna a la tabla
const columnas = [
    { key: 'idTipoLabor', label: '#', width: '6%', align: 'center' },
    { key: 'codTipoLabor', label: 'Cod Tipo Labor', width: '15%', align: 'center' },
    { key: 'tipoLabor', label: 'Tipo de Labor', align: 'left' },
];

const listaLabores = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

// 2. Agregamos el campo al formulario reactivo
const formulario = ref({
    idTipoLabor: null,
    codTipoLabor: null,
    tipoLabor: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const response = await obtenerTiposLabor();
        const data = response.data || response;
        listaLabores.value = data.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Tipos de Labor' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    // 3. Reseteamos el nuevo campo
    formulario.value = { idTipoLabor: null, codTipoLabor: null, tipoLabor: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    // Validaciones básicas
    if (!formulario.value.tipoLabor.trim()) return;
    if (!formulario.value.codTipoLabor) {
        return Swal.fire({ ...swalConfig, icon: 'warning', text: 'Debe ingresar un código' });
    }

    cargandoProceso.value = true;
    try {
        // 4. Incluimos codTipoLabor en el payload de creación y actualización
        const payload = { 
            tipoLabor: formulario.value.tipoLabor,
            codTipoLabor: Number(formulario.value.codTipoLabor) 
        };

        if (editando.value) {
            await actualizarTipoLabor(formulario.value.idTipoLabor, payload);
        } else {
            await crearTipoLabor(payload);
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
        text: "El tipo de labor se marcará como inactivo",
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
            await eliminarTipoLabor(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Tipos de Labor</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaLabores" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoLabor"
            searchPlaceholder="tipo labor..."
            fileName="Tipos_de_Labor"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoLabor)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Tipo de Labor' : 'Agregar Tipo de Labor'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-row">
                <div class="form-group col-md-4">
                    <label class="small font-weight-bold">Código</label>
                    <input 
                        v-model="formulario.codTipoLabor" 
                        type="number" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="0"
                    >
                </div>
                <div class="form-group col-md-8">
                    <label class="small font-weight-bold">Descripción de la Labor</label>
                    <input 
                        v-model="formulario.tipoLabor" 
                        type="text" 
                        class="form-control form-control-sm shadow-none" 
                        placeholder="Ej: Administrativo, Operativo..."
                        @keyup.enter="guardar"
                    >
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>