<script setup>
import { ref, onMounted } from 'vue';
import { obtenerTiposBanco, crearTipoBanco, actualizarTipoBanco, eliminarTipoBanco } from '@/api/tipoBancoApi';
import DataTableComponents from '@/utils/DataTableComponents.vue'; 
import ModalFormConfiguraciones from '../../../utils/ModalFormConfiguraciones.vue';
import Swal from 'sweetalert2';

const swalConfig = {
    width: '350px',
    timer: 1100,
    timerProgressBar: true,
    showConfirmButton: false,
    customClass: {
        confirmButton: 'btn btn-primary-oxxean btn-sm',
        cancelButton: 'btn btn-outline-secondary btn-sm'
    },
    buttonsStyling: false
};

const columnas = [
    { key: 'idTipoBanco', label: '#', width: '80px', align: 'center' },
    { key: 'tipoBanco', label: 'Tipo de Banco', align: 'left' },
];

const listaBancos = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idTipoBanco: null,
    tipoBanco: ''
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const data = await obtenerTiposBanco();
        listaBancos.value = data.filter(b => b.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar Bancos' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idTipoBanco: null, tipoBanco: '' };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { ...item };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.tipoBanco.trim()) return;

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            await actualizarTipoBanco(formulario.value.idTipoBanco, { tipoBanco: formulario.value.tipoBanco });
        } else {
            await crearTipoBanco({ tipoBanco: formulario.value.tipoBanco});
        }
        
        Swal.fire({ 
            ...swalConfig, 
            icon: 'success', 
            text: editando.value ? 'Banco Actualizado' : 'Creado' 
        });
        
        mostrarModal.value = false;
        cargarDatos();
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al procesar' });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        text: "Se marcará como inactivo",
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
            await eliminarTipoBanco(id);
            Swal.fire({ ...swalConfig, icon: 'success', title: 'Banco Eliminado' });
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Bancos</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaBancos" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="tipoBanco"
            searchPlaceholder="banco"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idTipoBanco)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Banco' : 'Agregar Banco'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Descripción del Banco</label>
                <input 
                    v-model="formulario.tipoBanco" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Escriba aquí..."
                    @keyup.enter="guardar"
                    autofocus
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>

<style>
.btn-sm {
    padding: 4px 10px;
    font-size: 13px;
}
</style>