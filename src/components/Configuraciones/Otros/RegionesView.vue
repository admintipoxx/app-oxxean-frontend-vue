<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerRegiones, 
    crearRegion, 
    actualizarRegion, 
    eliminarRegion 
} from '@/api/regionApi'; 
import { obtenerPaises } from '@/api/paisApi'; 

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
    { key: 'idRegion', label: '#', width: '80px', align: 'center' },
    { key: 'nombreRegion', label: 'Región', align: 'left' },
    { key: 'nombrePais', label: 'País', align: 'left' }, 
];

const listaRegiones = ref([]);
const listaPaises = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idRegion: null,
    nombreRegion: '',
    idPais: null,
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const [regiones, paises] = await Promise.all([
            obtenerRegiones(),
            obtenerPaises()
        ]);
        
        listaRegiones.value = regiones
            .filter(item => item.status !== 0)
            .map(item => ({
                ...item,
                nombrePais: item.pais ? item.pais.nombrePais : 'N/A'
            }));

        listaPaises.value = paises.filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los datos' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idRegion: null, nombreRegion: '', idPais: null, status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { 
        idRegion: item.idRegion,
        nombreRegion: item.nombreRegion,
        idPais: item.idPais, 
        status: item.status
    };
    mostrarModal.value = true;
};

const guardar = async () => {
    // 1. Validación de campos obligatorios
    if (!formulario.value.nombreRegion?.trim() || !formulario.value.idPais) {
        Swal.fire({ ...swalConfig, icon: 'warning', title: 'Complete todos los campos' });
        return;
    }

    cargandoProceso.value = true;
    try {
        if (editando.value) {
            const dtoUpdate = {
                idRegion: Number(formulario.value.idRegion),
                nombreRegion: formulario.value.nombreRegion,
                idPais: Number(formulario.value.idPais),
                status: formulario.value.status
            };
            
            await actualizarRegion(dtoUpdate);

        } else {
            const dtoCreate = {
                nombreRegion: formulario.value.nombreRegion,
                idPais: Number(formulario.value.idPais)
            };

            await crearRegion(dtoCreate);
        }
        Swal.fire({ 
            ...swalConfig, 
            icon: 'success', 
            title: editando.value ? 'Actualizado correctamente' : 'Creado correctamente' 
        });
        
        mostrarModal.value = false;
        cargarDatos();

    } catch (error) {
        const msg = error.message && Array.isArray(error.message) 
            ? error.message[0] 
            : error.message || 'Error en el servidor';

        Swal.fire({ 
            ...swalConfig, 
            icon: 'error', 
            title: 'Error', 
            text: msg,
            timer: 1300 
        });
    } finally {
        cargandoProceso.value = false;
    }
};

const confirmarEliminar = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar?',
        text: "La región se marcará como inactiva",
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
            await eliminarRegion(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Regiones</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaRegiones" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="nombreRegion"
            searchPlaceholder="buscar región..."
            fileName="Maestro_Regiones"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idRegion)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Región' : 'Agregar Región'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-2">
                <label class="small font-weight-bold">País</label>
                <select v-model="formulario.idPais" class="form-control form-control-sm shadow-none">
                    <option :value="null" disabled>Seleccione un país...</option>
                    <option v-for="p in listaPaises" :key="p.idPais" :value="p.idPais">
                        {{ p.nombrePais }}
                    </option>
                </select>
            </div>
            
            <div class="form-group mb-0">
                <label class="small font-weight-bold">Nombre de la Región</label>
                <input 
                    v-model="formulario.nombreRegion" 
                    type="text" 
                    class="form-control form-control-sm shadow-none" 
                    placeholder="Ej: Región de Los Lagos..."
                    @keyup.enter="guardar"
                >
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>