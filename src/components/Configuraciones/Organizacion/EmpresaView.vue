<script setup>
import { ref, onMounted } from 'vue';
import { 
    obtenerEmpresas, 
    crearEmpresa, 
    actualizarEmpresa, 
    eliminarEmpresa 
} from '@/api/empresaApi'; 
import { obtenerComunas } from '@/api/comunaApi'; 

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
    { key: 'idEmpresa', label: '#', width: '70px', align: 'center' },
    { key: 'rutEmpresa', label: 'Rut'},
    { key: 'nombreEmpresa', label: 'Empresa', align: 'left' },
    { key: 'direccionEmpresa', label: 'Dirección', align: 'left' },
    { key: 'nombreComuna', label: 'Comuna', align: 'left' },
];

const listaEmpresas = ref([]);
const listaComunas = ref([]);
const cargandoTabla = ref(false);
const cargandoProceso = ref(false);
const mostrarModal = ref(false);
const editando = ref(false);

const formulario = ref({
    idEmpresa: null,
    rutEmpresa: '',
    nombreEmpresa: '',
    direccionEmpresa: '',
    idComuna: null,
    status: 1
});

const cargarDatos = async () => {
    cargandoTabla.value = true;
    try {
        const [resEmpresas, resComunas] = await Promise.all([
            obtenerEmpresas(),
            obtenerComunas()
        ]);
        
        const dataEmpresas = resEmpresas.data || resEmpresas;
        listaEmpresas.value = dataEmpresas
            .filter(item => item.status !== 0)
            .map(item => ({
                ...item,
                nombreComuna: item.comuna ? item.comuna.nombreComuna : 'N/A'
            }));

        listaComunas.value = (resComunas.data || resComunas).filter(item => item.status !== 0);
    } catch (error) {
        Swal.fire({ ...swalConfig, icon: 'error', text: 'Error al cargar los datos' });
    } finally {
        cargandoTabla.value = false;
    }
};

const abrirModalCrear = () => {
    editando.value = false;
    formulario.value = { idEmpresa: null, nombreEmpresa: '', direccionEmpresa: 'S/N', idComuna: null, status: 1 };
    mostrarModal.value = true;
};

const abrirModalEditar = (item) => {
    editando.value = true;
    formulario.value = { 
        idEmpresa: item.idEmpresa,
        rutEmpresa: item.rutEmpresa,
        nombreEmpresa: item.nombreEmpresa,
        direccionEmpresa: item.direccionEmpresa,
        idComuna: item.idComuna,
        status: item.status
    };
    mostrarModal.value = true;
};

const guardar = async () => {
    const {rutEmpresa, nombreEmpresa, direccionEmpresa, idComuna } = formulario.value;
    if (!rutEmpresa.trim() || !nombreEmpresa.trim() || !direccionEmpresa.trim() || !idComuna) {
        Swal.fire({ ...swalConfig, icon: 'warning', title: 'Complete todos los campos' });
        return;
    }

    cargandoProceso.value = true;
    try {
        const payload = { 
            rutEmpresa,
            nombreEmpresa, 
            direccionEmpresa, 
            idComuna, 
            status: formulario.value.status 
        };

        if (editando.value) {
            await actualizarEmpresa(formulario.value.idEmpresa, payload);
        } else {
            await crearEmpresa(payload);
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
        text: "La empresa se marcará como inactiva",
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
            await eliminarEmpresa(id);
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
            <h5 class="m-0 font-weight-bold" style="color: #1E6181;">Empresas</h5>
            <button @click="abrirModalCrear" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                <i class="fas fa-plus mr-1"></i> Agregar
            </button>
        </div>

        <DataTableComponents 
            :data="listaEmpresas" 
            :columns="columnas" 
            :loading="cargandoTabla"
            filterKey="nombreEmpresa"
            searchPlaceholder="buscar empresa..."
            fileName="Maestro_Empresas"
        >
            <template #actions="{ item }">
                <button @click="abrirModalEditar(item)" class="btn btn-sm btn-light border mr-1 text-primary shadow-sm">
                    <i class="fas fa-edit"></i>
                </button>
                <button @click="confirmarEliminar(item.idEmpresa)" class="btn btn-sm btn-light border text-danger shadow-sm">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="mostrarModal" 
            :title="editando ? 'Editar Empresa' : 'Agregar Empresa'"
            :loading="cargandoProceso"
            @confirm="guardar"
        >
            <div class="form-group mb-2">
                <label class="small font-weight-bold">Rut Empresa</label>
                <input v-model="formulario.rutEmpresa" type="text" class="form-control form-control-sm shadow-none" placeholder="Rut Empresa...">
            </div>
            <div class="form-group mb-2">
                <label class="small font-weight-bold">Nombre de Empresa</label>
                <input v-model="formulario.nombreEmpresa" type="text" class="form-control form-control-sm shadow-none" placeholder="Nombre legal...">
            </div>

            <div class="form-group mb-2">
                <label class="small font-weight-bold">Dirección</label>
                <input v-model="formulario.direccionEmpresa" type="text" class="form-control form-control-sm shadow-none" placeholder="Calle, número, oficina...">
            </div>

            <div class="form-group mb-0">
                <label class="small font-weight-bold">Comuna</label>
                <select v-model="formulario.idComuna" class="form-control form-control-sm shadow-none">
                    <option :value="null" disabled>Seleccione una comuna...</option>
                    <option v-for="com in listaComunas" :key="com.idComuna" :value="com.idComuna">
                        {{ com.nombreComuna }}
                    </option>
                </select>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>