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
  import { obtenerEmpresas } from '@/api/empresaApi';
  import { obtenerTiposNombrada } from '@/api/tipoNombradaApi';
  import { getAllUsers } from '@/api/usersApi';
  import { obtenerTiposOperacion } from '@/api/tipoOperacionApi';
  import { obtenerTarifarios } from '@/api/tarifarioApi';

  const empleadosDisponibles = ref([]);
  const nominaSeleccionada = ref([]);
  const loading = ref(true);
  const tempChecked = ref([]); 
  const usuarioStore = useUsuarioStore();

  const tiposTurno = ref([]);
  const idTipoTurnoSeleccionado = ref(1);

  const empresas = ref([]);
  const idEmpresa = ref(1);

  const tiposNombradas = ref([]);
  const idTipoNombrada = ref(1);

  const usuarios = ref([]);
  const idUsuario = ref();

  const tiposOperaciones = ref([]);
  const idTipoOperacion = ref();

  const tarifarios = ref([])
  const idTarifario = ref()

  const columnsDisponibles = [
      { key: 'selection', label: '', width: '5%' }, 
      { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '13%' },
      { key: 'nombreCompleto', label: 'Nombre', width: '30%' },
      { key: 'tipoLabor', label: 'Labor', width: '30%' },
      { key: 'sueldoBaseTarifario', label: 'Sueldo Base', width: '15%' },
      { key: 'status', label: 'Estado', width: '15%' }
  ];

  const hoy = new Date().toISOString().split('T')[0];
  const fechaNombrada = ref(hoy);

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

  const fetchEmpresas = async () => {
    try {
      const data = await obtenerEmpresas();
      empresas.value = data;
      if (data.length > 0) {
        idEmpresa.value = data[0].idEmpresa;
      }
    } catch (error) {
      console.error("Error cargando empresas:", error);
      throw error;
    }
  }

  const fetchTipoNombradas = async () => {
    try {
      const data = await obtenerTiposNombrada();
      tiposNombradas.value = data
      if (data.length > 0) {
        idTipoNombrada.value = data[0].idTipoNombrada;
      }
    } catch (error) {
      console.error("Error cargando Tipo Nombradas:", error);
      throw error;
    }
  }

  const fetchUsuarios = async () => {
    try {
      const data = await getAllUsers();
      usuarios.value = data
      if (data.length > 0) {
        idUsuario.value = data[0].idUsuario;
      }
    } catch (error) {
      console.error("Error cargando Usuarios:", error);
      throw error;
    }
  }

  const fetchTipoOperaciones = async () => {
    try {
      const data = await obtenerTiposOperacion();
      tiposOperaciones.value = data
      if (data.length > 0) {
        idTipoOperacion.value = data[0].idTipoOperacion;
      }
    } catch (error) {
      console.error("Error cargando Tipos de Operacion:", error);
      throw error;
    }
  }

  const fetchTarifarios = async () => {
    try {
      const data = await obtenerTarifarios();
      tarifarios.value = data
      if (data.length > 0) {
        idTarifario.value = data[0].idTarifario;
      }
    } catch (error) {
      console.error("Error cargando Tipos de Tarifario ", error);
      throw error;
    }
  }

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

    const errores = [];
    if (!fechaNombrada.value) errores.push("La fecha de la nombrada es obligatoria.");
    if (!idEmpresa.value) errores.push("Debe seleccionar una empresa.");
    if (!idTipoTurnoSeleccionado.value) errores.push("Debe seleccionar un turno.");
    if (!idTipoOperacion.value) errores.push("Debe seleccionar una operación (nave/semana).");
    if (!idTipoNombrada.value) errores.push("Debe seleccionar el tipo de nombrada.");
    if (!idUsuario.value) errores.push("Debe seleccionar un responsable.");

    const colaboradores = nominaSeleccionada.value.map(e => {
        if (!e.idTarifario) {
            errores.push(`El colaborador <b>${e.nombreCompleto}</b> no tiene un cargo/tarifario asignado.`);
        }
        return {
            idEmpleado: e.idEmpleado,
            idTarifario: e.idTarifario
        };
    });

    if (errores.length > 0) {
      return Swal.fire({
          icon: 'error',
          title: '<span style="font-size: 1.1rem">Campos Obligatorios</span>',
          width: '480px', 
          html: `
              <div style="text-align: left; font-size: 1.0rem; line-height: 1.2;">
                  <p class="mb-2 text-muted">Corrija lo siguiente:</p>
                  <ul style="list-style-type: none; padding-left: 0; margin-bottom: 0;">
                      ${errores.map(err => `
                          <li style="margin-bottom: 5px; display: flex; align-items: baseline;">
                              <i class="fas fa-exclamation-circle text-danger" style="font-size: 1.0rem; margin-right: 3px;"></i>
                              <span>${err}</span>
                          </li>
                      `).join('')}
                  </ul>
              </div>
          `,
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#1E6181',
          customClass: {
              popup: 'p-2' 
          }
      });
    }

    const payload = {
      idUsuario: usuarioStore.idUsuario, 
      idTipoTurno: idTipoTurnoSeleccionado.value,
      idEmpresa: idEmpresa.value,
      idTipoNombrada: idTipoNombrada.value,
      idResponsable: idUsuario.value, 
      idTipoOperacion: idTipoOperacion.value,
      fechaNombrada: fechaNombrada.value,
      colaboradores: colaboradores 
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
          text: 'Nombrada creada correctamente',
          confirmButtonColor: '#1E6181'
      });
      cancelarNomina();
    } catch (error) {
      const mensajeValidacion = error.message || 'Error desconocido al guardar';
      Swal.fire({
          icon: 'error',
          title: 'Restricción de Turno',
          text: mensajeValidacion, 
          confirmButtonColor: '#1E6181'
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

const showModalCargo = ref(false);
const empleadoSeleccionadoParaCargo = ref(null);

const abrirModalCargo = (empleado) => {
    empleadoSeleccionadoParaCargo.value = empleado;
    idTarifario.value = empleado.idTarifario || tarifarios.value[0]?.idTarifario;
    showModalCargo.value = true;
};

  const asignarCargo = () => {
    if (empleadoSeleccionadoParaCargo.value) {
      const empleado = nominaSeleccionada.value.find(
          e => e.idEmpleado === empleadoSeleccionadoParaCargo.value.idEmpleado
      );
      
      if (empleado) {
        empleado.idTarifario = idTarifario.value;
        
        const tarifarioSeleccionado = tarifarios.value.find(
            t => t.idTarifario === idTarifario.value
        );
        
        if (tarifarioSeleccionado) {
            empleado.nombreCargo = `${tarifarioSeleccionado.descripcionTipoLaborTarifario} - ${tarifarioSeleccionado.tipoLabor.tipoLabor}`;
            empleado.sueldoBaseTarifario = tarifarioSeleccionado.sueldoBaseTarifario;
        }
      }
    }
    showModalCargo.value = false;
  };
  
  onMounted(() =>{
    fetchEmpleados();
    fetchTurnos();
    fetchEmpresas();
    fetchTipoNombradas();
    fetchUsuarios();
    fetchTipoOperaciones();
    fetchTarifarios();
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
      </div>
      <div class="form-row mb-2">
        <div class="col-sm-3">
          <label class="" for="">Fecha</label>
          <input v-model="fechaNombrada" class="form-control form-control-sm" type="date">
        </div>
        <div class="col-sm-3">
          <label for="">Empresa</label>
          <select v-model="idEmpresa" name="" id="" class="form-control form-control-sm shadow-sm ">
            <option v-for="empresa in empresas" :key="empresa.idEmpresa" :value="empresa.idEmpresa">
              {{ empresa.nombreEmpresa  }}
            </option>
          </select>
        </div>
        <div class="col-sm-3">
          <label for="">Turno</label>
          <select v-model="idTipoTurnoSeleccionado" class="form-control form-control-sm shadow-sm ">
            <option v-for="turno in tiposTurno" :key="turno.idTipoTurno" :value="turno.idTipoTurno">
                {{ turno.tipoTurno }} ({{ turno.horaInicioTurno }} - {{ turno.horaTerminoTurno }})
            </option>
          </select>
        </div>
        <div class="col-sm-3">
          <label for="">Operación</label>
          <select v-model="idTipoOperacion" class="form-control form-control-sm shadow-sm ">
            <option v-for="tipoOperacion in tiposOperaciones" :key="tipoOperacion.idTipoOperacion" :value="tipoOperacion.idTipoOperacion">
                {{ tipoOperacion.tipoOperacion }}
            </option>
          </select>
        </div>
      </div>
      <div class="form-row mb-3">
        <div class="col-sm-3">
          <label for="">Tipo</label>
          <select v-model="idTipoNombrada" class="form-control form-control-sm shadow-sm ">
            <option v-for="tipoNombrada in tiposNombradas" :key="tipoNombrada.idTipoNombrada" :value="tipoNombrada.idTipoNombrada">
                {{ tipoNombrada.tipoNombrada }}
            </option>
          </select>
        </div>
        <div class="col-sm-3">
          <label for="">Responsable</label>
          <select v-model="idUsuario" class="form-control form-control-sm shadow-sm ">
            <option v-for="usuario in usuarios" :key="usuario.idUsuario" :value="usuario.idUsuario">
                {{ usuario.nombreUsuario }}
            </option>
          </select>
        </div>
      </div>
      <h6 class="text-muted">Lista de Colaboradores</h6>
      <div class=" rounded-lg">
        <div class="table-responsive  shadow-sm rounded-lg">
          <table class="table table-sm table-hover table-striped table-borderless">
            <thead class="bg-oxxean-primary text-white">
              <tr>
                <th class="pl-3">Colaborador</th>
                <th>N° Doc</th>
                <th>Cargo</th>
                <th class="text-center" width="15%">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in nominaSeleccionada" :key="item.idEmpleado" class="align-middle">
                <td class="pl-3 py-2">
                  <div class="d-flex align-items-center">
                    <span class="text-dark">{{ item.nombreCompleto }}</span>
                  </div>
                </td>

                <td class="py-2 small">
                  {{ item.numeroDocumentoEmpleado }}
                </td>

                <td class="py-2">
                  <div v-if="item.nombreCargo" class="badge badge-pill badge-info py-2 px-3 shadow-sm animate__animated animate__fadeIn">
                    <i class="fas fa-tag mr-1"></i> {{ item.nombreCargo }} 
                    <span class="ml-1 border-left pl-2 font-weight-bold">{{ formatCurrency(item.sueldoBaseTarifario) }}</span>
                  </div>
                  <span v-else class="text-warning small font-italic">
                    <i class="fas fa-exclamation-triangle mr-1"></i> Pendiente asignar cargo
                  </span>
                </td>

                <td class="text-right pr-3 py-2">
                  <div class="btn-group">
                    <button class="btn btn-sm btn-light border text-oxxean-primary shadow-sm mr-1" 
                      @click="verContrato(item)" 
                      title="Ver Contrato Digital">
                      <i class="fa-solid fa-file-signature"></i>
                    </button>
                    
                    <button class="btn btn-sm btn-light border text-oxxean-primary shadow-sm mr-1" 
                      @click="abrirModalCargo(item)" 
                      title="Asignar Cargo/Tarifario">
                      <i class="fa-solid fa-user-tag"></i>
                    </button>
                    
                    <button class="btn btn-sm btn-outline-danger border shadow-sm " 
                      @click="quitarDeNomina(item.idEmpleado)"
                      title="Quitar de la lista">
                      <i class="fa-solid fa-circle-xmark"></i>
                    </button>
                  </div>
                </td>
              </tr>

              <tr v-if="nominaSeleccionada.length === 0">
                <td colspan="4" class="text-center py-5 bg-light text-muted">
                  <i class="fas fa-info-circle mr-2"></i> No hay colaboradores añadidos a la nómina.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="d-flex justify-content-end mt-4 pt-3 border-top">
        <button class="btn btn-sm btn-outline-secondary btn-size-oxxean mr-2" @click="cancelarNomina">
          <i class="fa-solid fa-circle-xmark mr-1"></i> Cancelar
        </button>
        <button class="btn-oxxean-primary btn-size-oxxean btn-sm shadow-sm" @click="guardarNombrada" :disabled="nominaSeleccionada.length === 0">
          <i class="fas fa-check-circle mr-1"></i> Crear
        </button>
      </div>
    </div>
    <!-- Modal Contrato -->
    <ModalContratoEmpleado v-if="showModalContrato && contratoData" :show="showModalContrato" :data="contratoData" @close="showModalContrato = false" />
    <!-- Modal Contrato -->
    <!-- Modal Tipo Cargo -->
    <div v-if="showModalCargo" class="modal-backdrop-custom">
      <div class="modal-content-custom shadow-lg rounded">
        <div class="modal-header bg-oxxean-primary text-white p-2">
          <h6 class="m-2 font-weight-bold text-white">Asignar Cargo</h6>
        </div>
        <div class="p-4">
          <p class="small text-muted mb-2">Seleccione el cargo para: <br><strong>{{ empleadoSeleccionadoParaCargo?.nombreCompleto }}</strong></p>
          <select v-model="idTarifario" class="form-control form-control-sm ">
            <option v-for="tarifario in tarifarios" :key="tarifario.idTarifario" :value="tarifario.idTarifario">
              {{ tarifario.descripcionTipoLaborTarifario }} {{ tarifario.tipoLabor.tipoLabor }} - {{ formatCurrency(tarifario.sueldoBaseTarifario) }}
            </option>
          </select>
        </div>
        <div class="p-3 border-top bg-light d-flex justify-content-end">
          <button class="btn btn-sm btn-outline-secondary btn-size-oxxean mr-2" @click="showModalCargo = false">
            <i class="fa-solid fa-circle-xmark mr-1"></i> Cerrar
          </button>
          <button class="btn-oxxean-primary btn-size-oxxean btn-sm shadow-sm" @click="asignarCargo">
            <i class="fas fa-check-circle mr-1"></i> Confirmar
          </button>
        </div>
      </div>
    </div>
    <!-- Modal Contrato -->
  </div>
</template>

<style scoped>
  .custom-checkbox { width: 18px; height: 18px; cursor: pointer; }
  .custom-checkbox:disabled { cursor: not-allowed; opacity: 0.5; }

  .modal-backdrop-custom {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1050;
  }
  .modal-content-custom {
    background: white;
    width: 100%;
    max-width: 550px;
    overflow: hidden;
  }
</style>