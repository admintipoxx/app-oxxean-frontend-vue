<script setup>
    import { ref, onMounted } from 'vue';
    import { obtenerEmpleados } from '@/api/empleadoApi';
    import DataTableComponents from '@/utils/DataTableComponents.vue';
    import Swal from 'sweetalert2';
    import ModalContratoEmpleado from './ModalContratoEmpleado.vue';
    import { formatCurrency } from '@/utils/formatoCLP';

    const empleadosDisponibles = ref([]);
    const nominaSeleccionada = ref([]);
    const loading = ref(true);
    const tempChecked = ref([]); 

    const columnsDisponibles = [
        { key: 'selection', label: '', width: '5%' }, 
        { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '13%' },
        { key: 'nombreCompleto', label: 'Nombre', width: '30%' },
        { key: 'tipoLabor', label: 'Labor', width: '20%' },
        { key: 'status', label: 'Estado', width: '15%' }
    ];

    const columnsNomina = [
        { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '20%' },
        { key: 'nombreCompleto', label: 'Nombre', width: '40%' },
        { key: 'tipoLabor', label: 'Labor', width: '30%' },
        { key: 'actions', label: '', width: '10%' }
    ];

    const fetchEmpleados = async () => {
        loading.value = true;
        try {
            const data = await obtenerEmpleados();
            console.log(data)
            empleadosDisponibles.value = data.map(emp => {
            const listaTarifarios = emp.informacionLaboralEmpleado?.tipoLabor?.tarifarios;
            const sueldoBase = (listaTarifarios && listaTarifarios.length > 0) 
                ? listaTarifarios[0].sueldoBaseTarifario 
                : 0;
            return {
                ...emp,
                nombreCompleto: `${emp.nombreEmpleado} ${emp.primerApellidoEmpleado} ${emp.segundoApellidoEmpleado || ''}`,
                tipoLabor: emp.informacionLaboralEmpleado?.tipoLabor?.tipoLabor || 'N/A',
                sueldoBaseTarifario: sueldoBase, 
                idTipoEstadoEmpleado: emp.tipoEstadoEmpleado?.idTipoEstadoEmpleado,
                tipoEstadoEmpleado: emp.tipoEstadoEmpleado?.tipoEstadoEmpleado || 'N/A'
            };
        });
        } catch (error) {
            console.error("Error cargando empleados:", error);
        } finally {
            loading.value = false;
        }
    };

    const agregarANomina = () => {
        if (tempChecked.value.length === 0) return;
        tempChecked.value.forEach(id => {
            const empleado = empleadosDisponibles.value.find(e => e.idEmpleado === id);
            if (empleado && !nominaSeleccionada.value.some(n => n.idEmpleado === id)) {
                nominaSeleccionada.value.push(empleado);
            }
        });
        tempChecked.value = [];
    };

    const quitarDeNomina = (id) => {
        nominaSeleccionada.value = nominaSeleccionada.value.filter(e => e.idEmpleado !== id);
    };

    const cancelarNomina = () => {
        nominaSeleccionada.value = [];
        tempChecked.value = [];
    };

    const guardarNombrada = async () => {
        if (nominaSeleccionada.value.length === 0) {
            return Swal.fire('Atención', 'La nómina está vacía', 'warning');
        }
        console.log("Guardando nómina con IDs:", nominaSeleccionada.value.map(e => e.idEmpleado));
        Swal.fire('¡Éxito!', 'Nombrada creada correctamente', 'success');
    };

    const showModalContrato = ref(false);
    const contratoData = ref(null);

    const verContrato = (empleado) => {
        console.log(empleado)
        contratoData.value = {
            fecha: new Date().toLocaleDateString('es-CL'),
            turno: "TUR. 3", 
            idRelacionLaboral: '3434340.0',
            nave: "SEM 05/2026",
            empresa: empleado.datosOrganizacionEmpleado.empresa.nombreEmpresa,
            rutEmpresa: empleado.datosOrganizacionEmpleado.empresa.rutEmpresa,
            trabajador: empleado.nombreCompleto,
            rutTrabajador: empleado.numeroDocumentoEmpleado,
            faena: empleado.tipoLabor,
            valorTurno: 22170 
        };
        showModalContrato.value = true;
    };
    
    onMounted(fetchEmpleados);
</script>

<template>
  <div class="m-2">
    <div class="bg-white shadow rounded-lg p-3 mb-2">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="text-oxxean-primary font-weight-bold mb-0">
          <i class="fas fa-users-viewfinder mr-2"></i>Seleccionar Colaboradores Eventuales
        </h5>
        <button 
          class="btn-oxxean-primary btn-size-oxxean btn-sm" 
          @click="agregarANomina"
          :disabled="tempChecked.length === 0"
        >
          <i class="fas fa-arrow-down mr-1"></i> Añadir ({{ tempChecked.length }})
        </button>
      </div>

      <DataTableComponents 
        :data="empleadosDisponibles" 
        :columns="columnsDisponibles" 
        :loading="loading" 
        filterKey="nombreCompleto"
        searchPlaceholder="Buscar por nombre o documento..."
      >
        <template #cell-selection="{ item }">
          <input 
            type="checkbox" 
            :value="item.idEmpleado" 
            v-model="tempChecked"
            class="custom-checkbox"
            :disabled="item.idTipoEstadoEmpleado !== 3"
            :title="item.idTipoEstadoEmpleado !== 3 ? 'Solo empleados en estado Activo pueden ser seleccionados' : ''"
          >
        </template>
        <template #cell-sueldoBaseTarifario="{ item }">
          <div class="text-right font-weight-bold text-dark">
            {{ formatCurrency(item.sueldoBaseTarifario) }}
          </div>
        </template>

        <template #cell-status="{ item }">
          <span class="d-flex align-items-center font-weight-bold" :class="{'text-success': item.idTipoEstadoEmpleado === 3, 'text-warning': item.idTipoEstadoEmpleado === 1, 'text-danger': item.idTipoEstadoEmpleado === 2}">
            <i v-if="item.idTipoEstadoEmpleado === 1" class="fa-solid fa-ban mr-2"></i>
            <i v-else-if="item.idTipoEstadoEmpleado === 2" class="fa-solid fa-circle-xmark mr-2"></i>
            <i v-else-if="item.idTipoEstadoEmpleado === 3" class="fa-regular fa-circle-check mr-2"></i>
            {{ item.tipoEstadoEmpleado }}
          </span>
        </template>
      </DataTableComponents>
    </div>

    <div class="bg-white shadow rounded-lg p-3">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="text-oxxean-primary font-weight-bold mb-0">
          <i class="fas fa-clipboard-list mr-2"></i>Nómina de la Nombrada
        </h5>
        <span class="badge badge-info p-2">{{ nominaSeleccionada.length }} Seleccionados</span>
      </div>

      <DataTableComponents 
        :data="nominaSeleccionada" 
        :columns="columnsNomina" 
        searchPlaceholder="Filtrar en selección..."
      >
        <template #actions="{ item }">
            <button 
                class="btn btn-sm btn-light border text-oxxean-primary mr-1 shadow-sm" 
                @click="verContrato(item)"
                title="Ver Contrato Digital"
            >
                <i class="fa-solid fa-file-signature"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger border-0" @click="quitarDeNomina(item.idEmpleado)">
                <i class="fas fa-times"></i>
            </button>
        </template>
      </DataTableComponents>

      <div class="d-flex justify-content-end mt-4 pt-3 border-top">
        <button class="btn btn-sm btn-outline-secondary btn-size-oxxean mr-2" @click="cancelarNomina">
          <i class="fa-solid fa-circle-xmark mr-1"></i> Cancelar
        </button>
        <button 
          class="btn-oxxean-primary btn-size-oxxean btn-sm shadow-sm" 
          @click="guardarNombrada"
          :disabled="nominaSeleccionada.length === 0"
        >
          <i class="fas fa-check-circle mr-1"></i> Crear
        </button>
      </div>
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
  .custom-checkbox {
    width: 18px;
    height: 18px;
    cursor: pointer;
  }
  .custom-checkbox:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
</style>