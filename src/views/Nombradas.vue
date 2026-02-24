<script setup>
    import { ref, onMounted, watch } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import DataTableComponents from '@/utils/DataTableComponents.vue';
    import { obtenerTodasLasNombradas, obtenerNombradaPorId } from '@/api/nombradaApi';
    import ModalContratoEmpleado from '@/components/GestionPersonas/Nombradas/ModalContratoEmpleado.vue';

    const route = useRoute();
    const router = useRouter();

    const nombradas = ref([]);
    const empleadosDeNombrada = ref([]); 
    const loadingMaestro = ref(true);
    const loadingDetalle = ref(false);

    // --- ESTADOS PARA EL CONTRATO ---
    const showModalContrato = ref(false);
    const contratoData = ref(null);
    const nombradaActiva = ref(null); 

    const columnasNombrada = [
        { key: 'idNombrada', label: 'ID'},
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
        { key: 'numeroDocumentoEmpleado', label: 'Documento',  },
        { key: 'apellidos', label: 'Apellidos'},
        { key: 'nombreCompleto', label: 'Nombre' },
        { key: 'tipoLabor', label: 'Cargo'},
        { key: 'sueldoBaseEmpleado', label: 'Sueldo Base', },
        { key: 'DT_rel_Lab_Id', label: 'Rel.Lab.ID DT', },
        { key: 'DT_Nombrada_Id', label: 'DT Id Nombrada'},
        { key: 'estadoFirmaContratoDigital', label: 'Firma Digital'},
        { key: 'DT_RelacionLaboral', label: 'DT Relacioón Laboral'},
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

            console.log(data)

            if (data && data.empleados) {
                empleadosDeNombrada.value = data.empleados.map(e => ({
                    ...e.empleado, 
                    idEmpleado: e.empleado?.idEmpleado,
                    idTipoEstadoEmpleado: e.empleado.tipoEstadoEmpleado.idTipoEstadoEmpleado,
                    tipoEstadoEmpleado: e.empleado.tipoEstadoEmpleado.tipoEstadoEmpleado,
                    numeroDocumentoEmpleado: e.empleado?.numeroDocumentoEmpleado || 'N/A',
                    nombreCompleto: e.empleado ? `${e.empleado.nombreEmpleado}` : 'Nombres no encontrado',
                    apellidos: e.empleado ? `${e.empleado.primerApellidoEmpleado} ${e.empleado.segundoApellidoEmpleado || ''}` : 'Apellidos encontrado',
                    tipoLabor: e.empleado?.informacionLaboralEmpleado?.tipoLabor?.tipoLabor || 'N/A'
                }));
            } else {
                empleadosDeNombrada.value = [];
            }
        } catch (error) {
            console.error("Error al cargar detalle:", error);
            empleadosDeNombrada.value = [];
        } finally {
            loadingDetalle.value = false;
        }
    };

    // --- FUNCIÓN PARA VER CONTRATO ---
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

    watch(() => route.params.idNombrada, (newId) => {
        console.log("Cambiando a Nombrada ID:", newId);
        fetchDetalleNombrada(newId);
    }, { immediate: true }); 

    const seleccionarNombrada = (id) => {
        router.push({ name: 'NombradaEmpleados', params: { idNombrada: id } });
    };

    onMounted(fetchNombradas);
</script>

<template>
    <div class="mb-3">
        <div class="bg-white shadow m-2 rounded-lg p-3">
            <h5 class="text-oxxean-primary font-weight-bold mb-3">Historial de Nombradas</h5>
            
            <DataTableComponents 
                :data="nombradas" 
                :columns="columnasNombrada" 
                :loading="loadingMaestro"
                filterKey="tipoTurnoTexto"
            >
                <template #actions="{ item }">
                    <button class="btn btn-sm border text-oxxean-primary" @click="seleccionarNombrada(item.idNombrada)">
                        <i class="fas fa-eye "></i>
                    </button>
                </template>
            </DataTableComponents>
        </div>

        <div v-if="route.params.idNombrada" class="bg-white shadow m-2 rounded-lg p-3">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="text-oxxean-primary font-weight-bold mb-0">
                    <i class="fas fa-users-viewfinder mr-2"></i>
                    Colaboradores en Nombrada #{{ route.params.idNombrada }}
                </h6>
                <button class="btn btn-sm btn-secondary btn-size-oxxean" @click="router.push({ name: 'Nombrada' })">
                    <i class="fas fa-times"></i> Cerrar
                </button>
            </div>

            <DataTableComponents 
                :data="empleadosDeNombrada" 
                :columns="columnasEmpleados" 
                :loading="loadingDetalle"
                filterKey="nombreCompleto"
                searchPlaceholder="Filtrar por nombre..."
            >
                <template #cell-tipoEstadoEmpleado="{ item }">
                    <span class="badge badge-pill font-weight-bold py-2" 
                        :class="{
                            'bg-danger text-white': item.idTipoEstadoEmpleado === 1,
                            'bg-warning text-dark': item.idTipoEstadoEmpleado === 2,
                            'bg-success text-white': item.idTipoEstadoEmpleado === 3,
                            'bg-secondary text-white': !item.idTipoEstadoEmpleado || item.idTipoEstadoEmpleado > 3
                        }">
                        <i class="fas fa-circle mr-1" style="font-size: 0.6rem;"></i>
                        {{ item.tipoEstadoEmpleado }}
                    </span>
                </template>
                <template #actions="{ item }">
                    <button class="btn btn-sm btn-light border text-oxxean-primary shadow-sm" 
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