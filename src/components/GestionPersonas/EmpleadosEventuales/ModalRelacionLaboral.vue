<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import Swal from 'sweetalert2';
import { crearRelacionLaboral, obtenerRelacionLaboralPorEmpleado, finalizarRelacionLaboral } from '@/api/relacionLaboralApi';
import { obtenerTiposContrato } from '@/api/tipoContratoApi';
import { obtenerTiposJornada } from '@/api/tipoJornadaApi';
import { obtenerTiposLabor } from '@/api/tipoLaborApi';
import { obtenerEmpresas } from '@/api/empresaApi';

const props = defineProps({
  show: Boolean,
  empleado: Object
});

const emit = defineEmits(['close', 'created']);

const loading = ref(false);
const isSaving = ref(false);
const relacionesLaborales = ref([]);

const listaTiposContrato = ref([]);
const listaTiposJornada = ref([]);
const listaTiposLabor = ref([]);
const listaEmpresas = ref([]);

const form = reactive({
  idEmpleado: null,
  idTipoContrato: '',
  idTipoLabor: '',
  idTipoJornada: '',
  idEmpresa: '',
  fechaInicioContrato: '',
  fechaTerminoContrato: '',
  fechaCelebracionContrato: '',
  remuneracionBruta: '',
  horasExtraAutorizadas: 0,
});

const getIdEmpleado = () => {
  return props.empleado?.idEmpleado
    ?? props.empleado?.empleado?.idEmpleado
    ?? null;
};

const resetForm = () => {
  Object.assign(form, {
    idEmpleado: getIdEmpleado(),
    idTipoContrato: '',
    idTipoLabor: '',
    idTipoJornada: '',
    idEmpresa: '',
    fechaInicioContrato: '',
    fechaTerminoContrato: '',
    fechaCelebracionContrato: '',
    remuneracionBruta: '',
    horasExtraAutorizadas: 0,
  });
};

const cargarCatalogos = async () => {
  try {
    const [contratosRes, jornadasRes, laboresRes, empresas] = await Promise.all([
      obtenerTiposContrato(),
      obtenerTiposJornada(),
      obtenerTiposLabor(),
      obtenerEmpresas(),
    ]);
    listaTiposContrato.value = contratosRes.data ?? contratosRes;
    listaTiposJornada.value = jornadasRes.data ?? jornadasRes;
    listaTiposLabor.value = laboresRes.data ?? laboresRes;
    listaEmpresas.value = empresas;
  } catch (e) {
    console.error('Error cargando catálogos RRLL:', e);
  }
};

const cargarRelaciones = async () => {
  const idEmpleado = getIdEmpleado();
  if (!idEmpleado) {
    console.warn('cargarRelaciones: idEmpleado no definido');
    return;
  }
  loading.value = true;
  try {
    relacionesLaborales.value = await obtenerRelacionLaboralPorEmpleado(idEmpleado);
  } catch (e) {
    relacionesLaborales.value = [];
  } finally {
    loading.value = false;
  }
};

const handleGuardar = async () => {
  if (!form.idTipoContrato || !form.idTipoLabor || !form.idTipoJornada || !form.idEmpresa || !form.fechaInicioContrato || !form.fechaCelebracionContrato || !form.remuneracionBruta) {
    Swal.fire('Campos incompletos', 'Por favor completa todos los campos obligatorios.', 'warning');
    return;
  }

  isSaving.value = true;
  try {
    const idEmpleado = getIdEmpleado();

    await crearRelacionLaboral({
      ...form,
      idEmpleado: Number(idEmpleado),
      idTipoContrato: Number(form.idTipoContrato),
      idTipoLabor: Number(form.idTipoLabor),
      idTipoJornada: Number(form.idTipoJornada),
      idEmpresa: Number(form.idEmpresa),
      remuneracionBruta: Number(form.remuneracionBruta),
      horasExtraAutorizadas: Number(form.horasExtraAutorizadas),
    });

    await Swal.fire({ icon: 'success', text: 'Relación laboral registrada correctamente.', confirmButtonColor: '#1E6181' });
    resetForm();
    await cargarRelaciones();
    emit('created');
  } catch (e) {
    const msg = e?.message || 'Error al registrar la relación laboral.';
    Swal.fire('Error', msg, 'error');
  } finally {
    isSaving.value = false;
  }
};

const handleFinalizar = async (id) => {
  const confirm = await Swal.fire({
    title: '¿Finalizar relación laboral?',
    text: 'Esta acción no se puede deshacer.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#1E6181',
    cancelButtonText: 'Cancelar',
    confirmButtonText: 'Sí, finalizar'
  });
  if (!confirm.isConfirmed) return;

  try {
    await finalizarRelacionLaboral(id);
    await Swal.fire({ icon: 'success', text: 'Relación laboral finalizada.', confirmButtonColor: '#1E6181' });
    await cargarRelaciones();
  } catch (e) {
    Swal.fire('Error', 'No se pudo finalizar la relación laboral.', 'error');
  }
};

watch(() => props.show, async (val) => {
  if (val) {
    resetForm();
    await cargarCatalogos();
    await cargarRelaciones();
  }
});

onMounted(async () => {
  await cargarCatalogos();
});
</script>

<template>
  <div v-if="show">
    <div class="modal-backdrop fade show"></div>
    <div class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-xl modal-dialog-scrollable" role="document">
        <div class="modal-content border-0 shadow-lg">

          <div class="modal-header bg-oxxean-primary text-white p-2">
            <h5 class="modal-title font-weight-bold ml-2">
              <i class="fa-solid fa-file-contract mr-2"></i>
              Relación Laboral — {{ empleado?.empleado?.nombreEmpleado ?? empleado?.nombreEmpleado }} {{ empleado?.empleado?.primerApellidoEmpleado ?? empleado?.primerApellidoEmpleado }}
            </h5>
          </div>

          <div class="modal-body p-4">

            <h6 class="font-weight-bold text-oxxean-primary">Historial de Relaciones Laborales</h6>
            <div v-if="loading" class="text-center py-3">
              <i class="fa-solid fa-spinner fa-spin"></i> Cargando...
            </div>
            <div v-else-if="relacionesLaborales.length === 0" class="alert alert-info small">
              No hay relaciones laborales registradas para este colaborador.
            </div>
            <table v-else class="table table-sm table-bordered small mb-4">
              <thead class="thead-light">
                <tr>
                  <th>ID</th>
                  <th>Empresa</th>
                  <th>Contrato</th>
                  <th>Labor</th>
                  <th>Inicio</th>
                  <th>Término</th>
                  <th>Estado DT</th>
                  <th>ID DT</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="rrll in relacionesLaborales" :key="rrll.idRelacionLaboral">
                  <td>{{ rrll.idRelacionLaboral }}</td>
                  <td>{{ rrll.empresa?.nombreEmpresa }}</td>
                  <td>{{ rrll.tipoContrato?.tipoContrato }}</td>
                  <td>{{ rrll.tipoLabor?.tipoLabor }}</td>
                  <td>{{ rrll.fechaInicioContrato?.split('T')[0] }}</td>
                  <td>{{ rrll.fechaTerminoContrato?.split('T')[0] ?? '—' }}</td>
                  <td>
                    <span :class="{
                      'badge badge-success': rrll.estadoDt === 'ENVIADO',
                      'badge badge-warning': rrll.estadoDt === 'PENDIENTE',
                      'badge badge-danger': rrll.estadoDt === 'ERROR',
                    }">{{ rrll.estadoDt }}</span>
                  </td>
                  <td>{{ rrll.contratoIdDt ?? '—' }}</td>
                  <td>
                    <button v-if="rrll.status === 1" @click="handleFinalizar(rrll.idRelacionLaboral)"
                      class="btn btn-sm btn-outline-danger">
                      <i class="fa-solid fa-stop-circle"></i>
                    </button>
                    <span v-else class="badge badge-secondary">Finalizada</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <hr>

            <h6 class="font-weight-bold text-oxxean-primary">Nueva Relación Laboral</h6>
            <div class="form-row">
              <div class="col-sm-6 col-lg-3">
                <label class="small">Empresa <strong class="text-danger">*</strong></label>
                <select v-model="form.idEmpresa" class="form-control form-control-sm">
                  <option value="">Seleccionar...</option>
                  <option v-for="e in listaEmpresas" :key="e.idEmpresa" :value="e.idEmpresa">{{ e.nombreEmpresa }}</option>
                </select>
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Tipo Contrato <strong class="text-danger">*</strong></label>
                <select v-model="form.idTipoContrato" class="form-control form-control-sm">
                  <option value="">Seleccionar...</option>
                  <option v-for="c in listaTiposContrato" :key="c.idTipoContrato" :value="c.idTipoContrato">{{ c.tipoContrato }}</option>
                </select>
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Tipo Labor <strong class="text-danger">*</strong></label>
                <select v-model="form.idTipoLabor" class="form-control form-control-sm">
                  <option value="">Seleccionar...</option>
                  <option v-for="l in listaTiposLabor" :key="l.idTipoLabor" :value="l.idTipoLabor">{{ l.tipoLabor }}</option>
                </select>
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Tipo Jornada <strong class="text-danger">*</strong></label>
                <select v-model="form.idTipoJornada" class="form-control form-control-sm">
                  <option value="">Seleccionar...</option>
                  <option v-for="j in listaTiposJornada" :key="j.idTipoJornada" :value="j.idTipoJornada">{{ j.tipoJornada }}</option>
                </select>
              </div>
            </div>

            <div class="form-row mt-2">
              <div class="col-sm-6 col-lg-3">
                <label class="small">Fecha Celebración Contrato <strong class="text-danger">*</strong></label>
                <input type="date" v-model="form.fechaCelebracionContrato" class="form-control form-control-sm">
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Fecha Inicio <strong class="text-danger">*</strong></label>
                <input type="date" v-model="form.fechaInicioContrato" class="form-control form-control-sm">
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Fecha Término</label>
                <input type="date" v-model="form.fechaTerminoContrato" class="form-control form-control-sm">
              </div>
              <div class="col-sm-6 col-lg-3">
                <label class="small">Remuneración Bruta <strong class="text-danger">*</strong></label>
                <input type="number" v-model="form.remuneracionBruta" class="form-control form-control-sm" placeholder="$">
              </div>
            </div>

            <div class="form-row mt-2">
              <div class="col-sm-6 col-lg-3">
                <label class="small">Horas Extra Autorizadas</label>
                <input type="number" v-model="form.horasExtraAutorizadas" class="form-control form-control-sm" min="0">
              </div>
            </div>
          </div>

          <div class="modal-footer bg-light">
            <button type="button" class="btn btn-sm btn-outline-secondary btn-size-oxxean" @click="$emit('close')">
              <i class="fa-solid fa-circle-xmark mr-1"></i> Cerrar
            </button>
            <button type="button" class="btn-oxxean-primary btn-size-oxxean btn-sm shadow-sm"
              @click="handleGuardar" :disabled="isSaving">
              <i :class="isSaving ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-save'" class="mr-1"></i>
              {{ isSaving ? 'Guardando...' : 'Registrar RRLL' }}
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>