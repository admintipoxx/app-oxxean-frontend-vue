<script setup>
  import { ref, onMounted } from 'vue';
  import { obtenerEmpleados } from '@/api/empleadoApi';
  import DataTableComponents from '@/utils/DataTableComponents.vue';
  import Swal from 'sweetalert2';
  import ModalContratoEmpleado from './ModalContratoEmpleado.vue';
  import { formatCurrency } from '@/utils/formatoCLP';
  import { useUsuarioStore } from '@/stores/usuarioStore';
  import { crearNombrada } from '@/api/nombradaApi';
  import { obtenerTurnos } from '@/api/tipoTurnoApi';

  const empleadosDisponibles = ref([]);
  const nominaSeleccionada = ref([]);
  const loading = ref(true);
  const tempChecked = ref([]); 
  const usuarioStore = useUsuarioStore();
  const tiposTurno = ref([]);
  const idTipoTurnoSeleccionado = ref(1);

  const columnsDisponibles = [
      { key: 'selection', label: '', width: '5%' }, 
      { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '13%' },
      { key: 'nombreCompleto', label: 'Nombre', width: '30%' },
      { key: 'tipoLabor', label: 'Labor', width: '30%' },
      { key: 'sueldoBaseTarifario', label: 'Sueldo Base', width: '15%' },
      { key: 'status', label: 'Estado', width: '15%' }
  ];

  const columnsNomina = [
      { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '20%' },
      { key: 'nombreCompleto', label: 'Nombre', width: '40%' },
      { key: 'tipoLabor', label: 'Labor', width: '30%' },
      { key: 'actions', label: '', width: '10%' }
  ];

  const fetchTurnos = async () => {
    try {
        const data = await obtenerTurnos();
        tiposTurno.value = data;
        if (data.length > 0) {
            idTipoTurnoSeleccionado.value = data[0].idTipoTurno;
        }
    } catch (error) {
        console.error("Error cargando turnos:", error);
        throw error;
    }
  };

  const fetchEmpleados = async () => {
      loading.value = true;
      try {
          const data = await obtenerEmpleados();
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
      idTipoTurnoSeleccionado.value = 1;
  };

  const guardarNombrada = async () => {
    if (nominaSeleccionada.value.length === 0) {
        return Swal.fire('Atención', 'La nómina está vacía', 'warning');
    }

    // Payload actualizado con idTipoTurno
    const payload = {
        idUsuario: usuarioStore.idUsuario,
        idTipoTurno: idTipoTurnoSeleccionado.value, // <--- Enviando el turno
        idsEmpleados: nominaSeleccionada.value.map(e => e.idEmpleado)
    };

    try {
        Swal.fire({
            title: 'Procesando...',
            text: 'Guardando la nueva nombrada',
            allowOutsideClick: false,
            didOpen: () => { Swal.showLoading(); }
        });

        await crearNombrada(payload);
        await Swal.fire({
            icon: 'success',
            title: '¡Éxito!',
            text: 'Nombrada creada correctamente',
            confirmButtonColor: '#003366'
        });
        cancelarNomina();
    } catch (error) {
      console.error("Error al guardar nombrada:", error);
      Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.message || 'No se pudo crear la nombrada'
      });
    }
  };

  const showModalContrato = ref(false);
  const contratoData = ref(null);

  const verContrato = (empleado) => {
      contratoData.value = {
          fecha: new Date().toLocaleDateString('es-CL'),
          turno: `TUR. ${idTipoTurnoSeleccionado.value}`, // Dinámico según el select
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
  
  onMounted(() =>{
    fetchEmpleados();
    fetchTurnos();
  });
</script>

<template>
  <div class="m-2">
    <div class="bg-white shadow rounded-lg p-3 mb-2">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="text-oxxean-primary font-weight-bold mb-0">
          <i class="fas fa-users-viewfinder mr-2"></i>Seleccionar Colaboradores Eventuales
        </h5>
        <button class="btn-oxxean-primary btn-size-oxxean btn-sm" @click="agregarANomina" :disabled="tempChecked.length === 0">
          <i class="fas fa-arrow-down mr-1"></i> Añadir ({{ tempChecked.length }})
        </button>
      </div>

      <DataTableComponents :data="empleadosDisponibles" :columns="columnsDisponibles" :loading="loading" filterKey="nombreCompleto">
        <template #cell-selection="{ item }">
          <input type="checkbox" :value="item.idEmpleado" v-model="tempChecked" class="custom-checkbox" :disabled="item.idTipoEstadoEmpleado !== 3">
        </template>
        <template #cell-sueldoBaseTarifario="{ item }">
          <div class="font-weight-bold text-dark">{{ formatCurrency(item.sueldoBaseTarifario) }}</div>
        </template>
        <template #cell-status="{ item }">
          <span class="d-flex align-items-center font-weight-bold" :class="{'text-success': item.idTipoEstadoEmpleado === 3, 'text-warning': item.idTipoEstadoEmpleado === 1, 'text-danger': item.idTipoEstadoEmpleado === 2}">
            {{ item.tipoEstadoEmpleado }}
          </span>
        </template>
      </DataTableComponents>
    </div>

    <div class="bg-white shadow rounded-lg p-3">
      <div class="row align-items-center mb-3">
        <div class="col-md-6">
          <h5 class="text-oxxean-primary font-weight-bold mb-0">
            <i class="fas fa-clipboard-list mr-2"></i>Nómina de la Nombrada
          </h5>
        </div>
        <div class="col-md-6 d-flex justify-content-end align-items-center">
          <label class="mr-2 mb-0 font-weight-bold text-secondary">Turno Asignado:</label>
          <select v-model="idTipoTurnoSeleccionado" class="form-control form-control-sm w-50 shadow-sm border-oxxean">
            <option v-for="turno in tiposTurno" :key="turno.idTipoTurno" :value="turno.idTipoTurno">
                {{ turno.tipoTurno }} ({{ turno.horaInicioTurno }} - {{ turno.horaTerminoTurno }})
            </option>
          </select>
        </div>
      </div>

      <DataTableComponents :data="nominaSeleccionada" :columns="columnsNomina" searchPlaceholder="Filtrar en selección...">
        <template #actions="{ item }">
            <button class="btn btn-sm btn-light border text-oxxean-primary mr-1 shadow-sm" @click="verContrato(item)" title="Ver Contrato Digital">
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
        <button class="btn-oxxean-primary btn-size-oxxean btn-sm shadow-sm" @click="guardarNombrada" :disabled="nominaSeleccionada.length === 0">
          <i class="fas fa-check-circle mr-1"></i> Crear
        </button>
      </div>
    </div>

    <ModalContratoEmpleado v-if="showModalContrato && contratoData" :show="showModalContrato" :data="contratoData" @close="showModalContrato = false" />
  </div>
</template>

<style scoped>
  .border-oxxean { border-color: #003366 !important; }
  .custom-checkbox { width: 18px; height: 18px; cursor: pointer; }
  .custom-checkbox:disabled { cursor: not-allowed; opacity: 0.5; }
</style>