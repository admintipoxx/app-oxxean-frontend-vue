<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerComunas, 
    crearComuna, 
    actualizarComuna, 
    eliminarComuna 
} from '@/api/comunaApi'; 
import { obtenerRegiones } from '@/api/regionApi'; 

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
    { key: 'idComuna', label: '#', width: '80px', align: 'center' },
    { key: 'nombreComuna', label: 'Comuna', align: 'left' },
    { key: 'nombreRegion', label: 'Región', align: 'left' },
];

const listaComunas = ref([]);
const listaRegiones = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idComuna: null,
    nombreComuna: '',
    idRegion: null,
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const [resComunas, resRegiones] = await Promise.all([
            obtenerComunas(),
            obtenerRegiones()
        ]);
        
        const dataComunas = resComunas.data || resComunas;
        listaComunas.value = dataComunas
            .filter(item => item.status !== 0)
            .map(item => ({
                ...item,
                nombreRegion: item.region ? item.region.nombreRegion : 'N/A'
            }));

        listaRegiones.value = (resRegiones.data || resRegiones).filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los datos' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idComuna: null, nombreComuna: '', idRegion: null, status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { 
        idComuna: item.idComuna,
        nombreComuna: item.nombreComuna,
        idRegion: item.idRegion, 
        status: item.status
    };
    mostrarModal.value = true;
};

const guardar = async () => {
    if (!formulario.value.nombreComuna?.trim() || !formulario.value.idRegion) {
        Swal.fire({ ...swalConfig, icon: 'warning', title: 'Complete todos los campos' });
        return;
    }

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            const payloadUpdate = {
                idComuna: Number(formulario.value.idComuna), 
                nombreComuna: formulario.value.nombreComuna,
                idRegion: formulario.value.idRegion,
                status: formulario.value.status
            };
            await actualizarComuna(formulario.value.idComuna, payloadUpdate);
        } else {
            const payloadCreate = {
                nombreComuna: formulario.value.nombreComuna,
                idRegion: formulario.value.idRegion
            };
            await crearComuna(payloadCreate);
        }
        
        Swal.fire({ ...swalConfig, icon: 'success', title: editando.value ? 'Actualizado' : 'Creado' });
        mostrarModal.value = false;
        cargarDatos();
    } catch (error) {
        const msg = error.message && Array.isArray(error.message) 
            ? error.message[0] 
            : error.message || 'Error en el proceso';
            
        Swal.fire({ ...swalConfig, icon: 'error', title: 'Error', text: msg, timer: 2500 });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar?',
        text: "La comuna se marcará como inactiva",
        icon: 'warning',
        width: '350px',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        customClass: { confirmButton: 'btn btn-danger btn-sm mx-1', cancelButton: 'btn btn-outline-secondary btn-sm mx-1' },
        buttonsStyling: false
    });

    if (result.isConfirmed) {
        try {
            await eliminarComuna(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Comunas</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaComunas" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="nombreComuna"
            searchPlaceholder="buscar comuna..."
            fileName="Maestro_Comunas"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idComuna)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Comuna' : 'Agregar Comuna'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-2">
                <label class="small font-weight-bold">Región</label>
                <select v-model="formulario.idRegion" class="form-control form-control-sm shadow-none">
                    <option :value="null" disabled>Seleccione una región...</option>
                    <option v-for="reg in listaRegiones" :key="reg.idRegion" :value="reg.idRegion">
                        {{ reg.nombreRegion }}
                    </option>
                </select>
            </div>
            
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre de la Comuna</label>
                <input 
                    v-model="formulario.nombreComuna" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Puerto Montt, Castro, Quellón..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>