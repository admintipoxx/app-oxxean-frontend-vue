<script setup>
    import { ref, onMounted, watch } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import DataTableComponents from '@/utils/DataTableComponents.vue';
    import { obtenerTodasLasNombradas, obtenerNombradaPorId, eliminarNombrada } from '@/api/nombradaApi';
    import ModalContratoEmpleado from '@/components/GestionPersonas/Nombradas/ModalContratoEmpleado.vue';
    import { obtenerTarifarioPorIdTipoLabor } from '@/api/tarifarioApi';
    import Swal from 'sweetalert2';

    const route = useRoute();
    const router = useRouter();

    const nombradas = ref([]);
    const empleadosDeNombrada = ref([]); 
    const loadingMaestro = ref(true);
    const loadingDetalle = ref(false);

    const showModalContrato = ref(false);
    const contratoData = ref(null);
    const nombradaActiva = ref(null); 

    const columnasNombrada = [
        { key: 'idNombrada', label: 'ID', width: '5%'},
        { key: 'fechaCreacionFormateada', label: 'Fecha Creación' },
        { key: 'nombreEmpresa', label: 'Empresa'},
        { key: 'tipoTurno', label: 'Turno'},
        { key: 'tipoOperacion', label: 'Operacion'},
        { key: 'tipoNombrada', label: 'Tipo'},
        { key: 'nombreResponsable', label: 'Responsable'}, 
        { key: 'DT_NombradaId', label: 'ID DT Nombrada'},
        { key: 'cantidadEmpleados', label: 'N° Colab.'},
    ];

    const columnasEmpleados = [
        { key: 'tipoEstadoEmpleado', label: 'Estado'},
        { key: 'numeroDocumentoEmpleado', label: 'Documento'},
        { key: 'apellidos', label: 'Apellidos'},
        { key: 'nombreCompleto', label: 'Nombre' },
        { key: 'tipoLabor', label: 'Cargo'},
        { key: 'sueldoBaseTarifario', label: 'Sueldo Base'},
        { key: 'DT_rel_Lab_Id', label: 'Rel.Lab.ID DT'},
        { key: 'DT_Nombrada_Id', label: 'DT Id Nombrada'},
        { key: 'estadoFirmaContratoDigital', label: 'Firma Digital'},
        { key: 'DT_RelacionLaboral', label: 'DT Relación Laboral'},
        { key: 'estadoEnvioContrato', label: 'Contrato Digital'},
        { key: 'DT_TipoJornada', label: 'DT Jornada'}
    ];

    const fetchNombradas = async () => {
        loadingMaestro.value = true;
        try {
            const data = await obtenerTodasLasNombradas();
            nombradas.value = data.map(n => ({
                ...n,
                fechaCreacionFormateada: new Date(n.fechaCreacion).toLocaleDateString(),
                nombreEmpresa: n.empresa?.nombreEmpresa || 'S/N',
                tipoNombrada: n.tipoNombrada.tipoNombrada || 'S/N',
                tipoOperacion: n.tipoOperacion.tipoOperacion || 'S/N',
                tipoTurno: n.tipoTurno?.tipoTurno || 'N/A',
                nombreResponsable: n.user.nombreUsuario || 'N/A', 
                cantidadEmpleados: n.empleados?.length || 0
            }));
        } catch (error) {
            console.error("Error al cargar maestro:", error);
        } finally {
            loadingMaestro.value = false;
        }
    };

    const fetchDetalleNombrada = async (id) => {
        if (!id) {
            empleadosDeNombrada.value = [];
            nombradaActiva.value = null;
            return;
        }
        loadingDetalle.value = true;
        try {
            const response = await obtenerNombradaPorId(id);
            const data = Array.isArray(response) 
                ? response.find(n => n.idNombrada == id) 
                : response;
            
            nombradaActiva.value = data; 

            if (data && data.empleados) {
                const empleadosConSueldo = await Promise.all(data.empleados.map(async (e) => {
                    const emp = e.empleado;
                    const idLabor = emp.informacionLaboralEmpleado?.tipoLabor?.idTipoLabor;
                    let sueldoBase = 0;
                    if (idLabor) {
                        try {
                            const tarifario = await obtenerTarifarioPorIdTipoLabor(idLabor);
                            sueldoBase = tarifario.sueldoBaseTarifario; 
                        } catch (err) {
                            console.warn(`Sin tarifa para labor ${idLabor}`);
                        }
                    }
                    return {
                        ...emp,
                        idEmpleado: emp.idEmpleado,
                        idTipoEstadoEmpleado: emp.tipoEstadoEmpleado?.idTipoEstadoEmpleado,
                        tipoEstadoEmpleado: emp.tipoEstadoEmpleado?.tipoEstadoEmpleado,
                        numeroDocumentoEmpleado: emp.numeroDocumentoEmpleado || 'N/A',
                        nombreCompleto: emp.nombreEmpleado,
                        apellidos: `${emp.primerApellidoEmpleado} ${emp.segundoApellidoEmpleado || ''}`,
                        tipoLabor: emp.informacionLaboralEmpleado?.tipoLabor?.tipoLabor || 'N/A',
                        sueldoBaseTarifario: sueldoBase 
                    };
                }));
                empleadosDeNombrada.value = empleadosConSueldo;
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            loadingDetalle.value = false;
        }
    };

    const verContrato = (empleado) => {
        contratoData.value = {
            fecha: new Date(nombradaActiva.value?.fechaCreacion).toLocaleDateString('es-CL') || new Date().toLocaleDateString('es-CL'),
            turno: nombradaActiva.value?.tipoTurno?.tipoTurno || 'N/A',
            idRelacionLaboral: `NOM-${nombradaActiva.value?.idNombrada}.${empleado.idEmpleado}`,
            nave: "OPERACIÓN PORTUARIA",
            empresa: empleado.datosOrganizacionEmpleado?.empresa?.nombreEmpresa || 'OXXEAN',
            rutEmpresa: empleado.datosOrganizacionEmpleado?.empresa?.rutEmpresa || '77.777.777-7',
            trabajador: empleado.nombreCompleto,
            rutTrabajador: empleado.numeroDocumentoEmpleado,
            faena: empleado.tipoLabor,
            valorTurno: 22170 
        };
        showModalContrato.value = true;
    };

    // ── FIX: función eliminar con confirmación ────────────────────────────────
    const confirmarEliminar = async (id) => {
        const result = await Swal.fire({
            title: '¿Eliminar nombrada?',
            text: `Se eliminará la nombrada #${id} y todos sus colaboradores.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (!result.isConfirmed) return;

        try {
            Swal.fire({ title: 'Eliminando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
            await eliminarNombrada(id);

            // Si el detalle abierto es el que se eliminó, cerrarlo
            if (route.params.idNombrada == id) {
                router.push({ name: 'Nombrada' });
            }

            await fetchNombradas();

            Swal.fire({ icon: 'success', text: 'Nombrada eliminada correctamente', confirmButtonColor: '#1E6181' });
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: error.message || 'No se pudo eliminar la nombrada', confirmButtonColor: '#1E6181' });
        }
    };

    const seleccionarNombrada = (id) => {
        router.push({ name: 'NombradaEmpleados', params: { idNombrada: id } });
    };

    watch(() => route.params.idNombrada, (newId) => {
        console.log("Cambiando a Nombrada ID:", newId);
        fetchDetalleNombrada(newId);
    }, { immediate: true }); 

    onMounted(fetchNombradas);
</script>

<template>
    <div class="mb-3">
        <div class="bg-white shadow m-2 rounded-lg p-3">
            <h5 class="text-oxxean-primary font-weight-bold mb-3">Nombradas</h5>
            
            <DataTableComponents 
                :data="nombradas" 
                :columns="columnasNombrada" 
                :loading="loadingMaestro"
                filterKey="tipoTurno"
                searchPlaceholder="Turno..."
            >
                <template #actions="{ item }">
                    <div class="d-flex flex-nowrap align-items-center">
                        <!-- DT -->
                        <button class="btn btn-sm btn-light text-oxxean-primary mr-2" 
                            @click="seleccionarNombrada(item.idNombrada)"
                            title="Ver en DT">
                            <img src="/icons/dt.ico" width="18" alt="">
                        </button>
                        <!-- Editar -->
                        <button class="btn btn-sm btn-warning text-white mr-2" 
                            @click="seleccionarNombrada(item.idNombrada)"
                            title="Editar">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <!-- FIX: Eliminar ahora llama a confirmarEliminar -->
                        <button class="btn btn-sm btn-danger mr-2" 
                            @click="confirmarEliminar(item.idNombrada)"
                            title="Eliminar">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                        <!-- Ver detalle -->
                        <button class="btn btn-sm btn-secondary text-white" 
                            @click="seleccionarNombrada(item.idNombrada)"
                            title="Ver detalle">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </template>
            </DataTableComponents>
        </div>

        <div v-if="route.params.idNombrada" class="bg-white shadow m-2 rounded-lg p-3">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="text-oxxean-primary font-weight-bold mb-0">
                    Colaboradores Nombrada #{{ nombradaActiva?.idNombrada }} - {{ nombradaActiva?.tipoTurno?.tipoTurno }}
                </h5>
                <button class="btn btn-sm btn-secondary btn-size-oxxean" @click="router.push({ name: 'Nombrada' })">
                    <i class="fas fa-times"></i> Cerrar
                </button>
            </div>

            <div class="form-row shadow-sm bg-light my-2 m-1 rounded-lg">
                <div class="col mb-2">
                    <label class="text-muted mb-0 d-block">Fecha:</label>
                    <span class="font-weight-bold">
                        {{ new Date(nombradaActiva?.fechaCreacion).toLocaleDateString('es-CL') }}
                    </span>
                </div>
                <div class="col mb-2">
                    <label class="text-muted mb-0 d-block">Empresa:</label>
                    <span class="font-weight-bold">{{ nombradaActiva?.empresa?.nombreEmpresa }}</span>
                </div>
                <div class="col mb-2">
                    <label class="text-muted mb-0 d-block">Operación:</label>
                    <span class="font-weight-bold">{{ nombradaActiva?.tipoOperacion?.tipoOperacion }}</span>
                </div>
                <div class="col mb-2">
                    <label class="text-muted mb-0 d-block">Tipo Nombrada:</label>
                    <span class="font-weight-bold">{{ nombradaActiva?.tipoNombrada?.tipoNombrada }}</span>
                </div>
                <div class="col mb-2">
                    <label class="text-muted mb-0 d-block">Responsable:</label>
                    <span class="font-weight-bold">{{ nombradaActiva?.user?.nombreUsuario }}</span>
                </div>
            </div>

            <DataTableComponents 
                :data="empleadosDeNombrada" 
                :columns="columnasEmpleados" 
                :loading="loadingDetalle"
                filterKey="nombreCompleto"
                searchPlaceholder="nombre..."
            >
                <template #cell-tipoEstadoEmpleado="{ item }">
                    <span class="d-flex align-items-center badge badge-pill font-weight-bold p-2" 
                        :class="{
                            'bg-danger text-white': item.idTipoEstadoEmpleado === 1,
                            'bg-warning text-white': item.idTipoEstadoEmpleado === 2,
                            'bg-success text-white': item.idTipoEstadoEmpleado === 3,
                            'bg-secondary text-white': !item.idTipoEstadoEmpleado || item.idTipoEstadoEmpleado > 3
                        }">
                        <i class="fas fa-circle mr-1" style="font-size: 0.6rem;"></i>
                        {{ item.tipoEstadoEmpleado }}
                    </span>
                </template>
                <template #cell-sueldoBaseTarifario="{ item }">
                    <span class="font-weight-bold">
                        ${{ item.sueldoBaseTarifario?.toLocaleString('es-CL') }}
                    </span>
                </template>
                <template #actions="{ item }">
                    <button class="btn btn-sm btn-light" 
                            @click="verContrato(item)" 
                            title="Ver Contrato Digital">
                        <i class="fa-solid fa-file-signature"></i>
                    </button>
                </template>
            </DataTableComponents>
        </div>

        <ModalContratoEmpleado 
            v-if="showModalContrato && contratoData" 
            :show="showModalContrato" 
            :data="contratoData" 
            @close="showModalContrato = false" 
        />
    </div>
</template>

<style scoped>
    .text-oxxean-primary {
        color: #003366;
    }
</style>