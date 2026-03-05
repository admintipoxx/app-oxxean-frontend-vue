<script setup>
    import { ref, reactive, onMounted, toRaw, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import Swal from 'sweetalert2';
    import { useSelectsEmpleadoEventual } from '@/composables/useSelectsEmpleadoEventual';
    import { obtenerEmpleadoPorId, actualizarEmpleado } from '@/api/empleadoApi'; 
    import { getAllUsers } from '@/api/usersApi';
    import { useUsuarioStore } from '@/stores/usuarioStore';
    import ModalRelacionLaboral from './ModalRelacionLaboral.vue';

    const route = useRoute();
    const router = useRouter();
    const usuarioStore = useUsuarioStore();

    const { 
        tiposDocumento, listaPaises, listaSexos, listaEstadosCiviles,
        listaFormasPago, listaPeriodosPago, listaBancos, listaTiposCuenta,
        listaRegimenes, listaFondoCotizacion, listaPlanesPrevisionales,
        listaEmpresas, listaCargos, listaJefaturas, listaComunas,
        listaTiposContrato, listaTiposJornada, listaTipoRegimenesHorarios,
        listaTiposLabor, listaClasificacionIne, listaLocaciones, listaTipoRecintos, listaTiposAfc,
        cargarCatalogosFormulario 
    } = useSelectsEmpleadoEventual();

    const loading = ref(true);
    const isSaving = ref(false);
    const currentStep = ref(1); 
    const idEmpleado = route.params.idEmpleado;
    const showModalRRLL = ref(false);

    const creadoPor = ref('');
    const fechaCreacion = ref('');
    const modificadoPor = ref('');
    const fechaModificado = ref('');
    const fotoEmpleado = ref('');

    const form = reactive({
        idEmpleado: null,
        idUsuario: usuarioStore.idUsuario,
        nombreEmpleado: '', primerApellidoEmpleado: '', segundoApellidoEmpleado: '',
        idTipoDocumentoEmpleado: '', numeroDocumentoEmpleado: '',
        idPaisNacimiento: '', idTipoSexo: '', idTipoEstadoCivil: '',
        fechaNacimiento: '', telefonoParticular: '', emailParticular: '',
        fotoEmpleado: '', fechaIngresoCompania: '',
        idTipoFormaPago: '', idTipoPeriodoPago: 2, idTipoBanco: '',
        idTipoCuenta: '', numeroCuentaDatosPagoEmpleado: '',
        idTipoRegimenPrevisional: '', idTipoFondoCotizacion: '',
        idPlanPrevisional: '', idTipoAfc: '',
        planIsapreUf: 0, planIsaprePesos: 0, planIsaprePorcentual: 0, idTipoEstadoApv: 1,
        idEmpresa: '', idTipoCargo: '', idJefaturaSupervisor: '', idComuna: '', idTipoRecinto: '',
        idTipoEstadoSindicato: 1, idTipoContrato: 2, idTipoJornada: '', idTipoRegimenHorario: '',
        idTipoLabor: '', idTipoClasificacionIne: 1, idLocacion: '', idTipoEstadoMutual: 1,
        codigoCentroCosto: ''
    });

    // ── FIX: mapeo explícito de IDs desde subtablas anidadas ─────────────────
   const cargarDatosEmpleado = async () => {
    try {
        loading.value = true;
        const res = await obtenerEmpleadoPorId(idEmpleado);
        const allUsuarios = await getAllUsers();

        // ── FIX: backend devuelve objeto plano con subtablas nombradas correctamente
        const data = res;
        const pago = res.datosPagoEmpleado;
        const prev = res.informacionPrevisionalEmpleado;
        const org  = res.datosOrganizacionEmpleado;
        const lab  = res.informacionLaboralEmpleado;

        // Formatear fechas
        if (data.fechaNacimiento)      data.fechaNacimiento      = data.fechaNacimiento.split('T')[0];
        if (data.fechaIngresoCompania) data.fechaIngresoCompania = data.fechaIngresoCompania.split('T')[0];

        // Datos base (la entidad Empleado tiene IDs planos directamente)
        form.idEmpleado              = data.idEmpleado;
        form.nombreEmpleado          = data.nombreEmpleado          || '';
        form.primerApellidoEmpleado  = data.primerApellidoEmpleado  || '';
        form.segundoApellidoEmpleado = data.segundoApellidoEmpleado || '';
        form.idTipoDocumentoEmpleado = data.idTipoDocumentoEmpleado || '';
        form.numeroDocumentoEmpleado = data.numeroDocumentoEmpleado || '';
        form.idPaisNacimiento        = data.idPaisNacimiento        || '';
        form.idTipoSexo              = data.idTipoSexo              || '';
        form.idTipoEstadoCivil       = data.idTipoEstadoCivil       || '';
        form.fechaNacimiento         = data.fechaNacimiento         || '';
        form.telefonoParticular      = data.telefonoParticular      || '';
        form.emailParticular         = data.emailParticular         || '';
        form.fechaIngresoCompania    = data.fechaIngresoCompania    || '';
        form.codigoCentroCosto       = data.codigoCentroCosto       || '';
        fotoEmpleado.value           = data.fotoEmpleado            || '';

        // Auditoría
        const creadorObj     = allUsuarios.find(u => u.idUsuario === data.creadoPor);
        const modificadorObj = allUsuarios.find(u => u.idUsuario === data.modificadoPor);
        creadoPor.value       = creadorObj?.nombreUsuario     ?? 'Desconocido';
        modificadoPor.value   = modificadorObj?.nombreUsuario ?? '';
        fechaCreacion.value   = data.fechaCreacion   || '';
        fechaModificado.value = data.fechaModificado || '';

        // Datos de Pago
        if (pago) {
            form.idTipoFormaPago               = pago.idTipoFormaPago   ?? pago.tipoFormaPago?.idTipoFormaPago     ?? '';
            form.idTipoPeriodoPago             = pago.idTipoPeriodoPago ?? pago.tipoPeriodoPago?.idTipoPeriodoPago ?? 2;
            form.idTipoBanco                   = pago.idTipoBanco       ?? pago.tipoBanco?.idTipoBanco             ?? '';
            form.idTipoCuenta                  = pago.idTipoCuenta      ?? pago.tipoCuenta?.idTipoCuenta           ?? '';
            form.numeroCuentaDatosPagoEmpleado = pago.numeroCuentaDatosPagoEmpleado || '';
        }

        // Información Previsional
        if (prev) {
            form.idTipoRegimenPrevisional  = prev.idTipoRegimenPrevisional ?? prev.tipoRegimenPrevisional?.idTipoRegimenPrevisional ?? '';
            form.idTipoFondoCotizacion     = prev.idTipoFondoCotizacion    ?? prev.tipoFondoCotizacion?.idTipoFondoCotizacion       ?? '';
            form.idTipoAfc                = prev.idTipoAfc                ?? prev.tipoAfc?.idTipoAfc                               ?? '';
            form.idTipoEstadoApv          = prev.idTipoEstadoApv          ?? prev.tipoEstadoApv?.idTipoEstadoApv                   ?? 1;
            form.idPlanPrevisional        = prev.idPlanPrevisional        ?? prev.planPrevisional?.idPlanPrevisional               ?? '';
        }

        // Datos Organización
        if (org) {
            form.idEmpresa             = org.idEmpresa             ?? org.empresa?.idEmpresa             ?? '';
            form.idTipoCargo           = org.idTipoCargo           ?? org.tipoCargo?.idTipoCargo          ?? '';
            form.idJefaturaSupervisor  = org.idJefaturaSupervisor  ?? org.jefaturaSupervisor?.idUsuario   ?? '';
            form.idComuna              = org.idComuna              ?? org.comuna?.idComuna                ?? '';
            form.idTipoRecinto         = org.idTipoRecinto         ?? org.tipoRecinto?.idTipoRecinto      ?? '';
            form.idTipoEstadoSindicato = org.idTipoEstadoSindicato ?? 1;
        }

        // Información Laboral
        if (lab) {
            form.idTipoContrato         = lab.idTipoContrato         ?? lab.tipoContrato?.idTipoContrato                     ?? '';
            form.idTipoJornada          = lab.idTipoJornada          ?? lab.tipoJornada?.idTipoJornada                       ?? '';
            form.idTipoRegimenHorario   = lab.idTipoRegimenHorario   ?? lab.tipoRegimenHorario?.idTipoRegimenHorario         ?? '';
            form.idTipoLabor            = lab.idTipoLabor            ?? lab.tipoLabor?.idTipoLabor                           ?? '';
            form.idTipoClasificacionIne = lab.idTipoClasificacionIne ?? lab.tipoClasificacionIne?.idTipoClasificacionIne     ?? 1;
            form.idLocacion             = lab.idLocacion             ?? lab.locacion?.idLocacion                             ?? '';
            form.idTipoEstadoMutual     = lab.idTipoEstadoMutual     ?? 1;
        }

    } catch (error) {
        console.error("Error al mapear data:", error);
        Swal.fire('Error', 'No se pudo procesar la información del empleado', 'error');
    } finally {
        loading.value = false;
    }
};

    const handleUpdate = async () => {
        isSaving.value = true;
        try {
            const rawData = toRaw(form);
            if (isNaN(usuarioStore.idUsuario)) {
                throw new Error("No se pudo obtener un ID de usuario válido de la sesión.");
            }
            const dataToSend = { 
                ...rawData,
                idUsuario: Number(usuarioStore.idUsuario)
            };

            const camposRechazados = [
                'idEmpleado', 'status', 'idTipoEstadoEmpleado', 'creadoPor',
                'fechaCreacion', 'datosPagoEmpleado', 'informacionPrevisionalEmpleado',
                'datosOrganizacionEmpleado', 'informacionLaboralEmpleado',
                'numeroDocumentoEmpleado', 'modificadoPor', 'fechaModificado'
            ];
            camposRechazados.forEach(key => delete dataToSend[key]);

            Object.keys(dataToSend).forEach(key => {
                if (key.startsWith('id') || key.startsWith('plan') || key.startsWith('numero')) {
                    if (dataToSend[key] !== null && dataToSend[key] !== '') {
                        dataToSend[key] = Number(dataToSend[key]);
                    }
                }
            });

            await actualizarEmpleado(idEmpleado, dataToSend);
            await Swal.fire({
                icon: 'success',
                text: 'La ficha ha sido actualizada correctamente.',
                confirmButtonColor: '#1E6181'
            });
            router.push('/gestion-personas');

        } catch (error) {
            console.error("Error 400 detallado:", error.response?.data);
            const msgs = error.response?.data?.message;
            Swal.fire({
                icon: 'error',
                title: 'Error de Validación',
                text: Array.isArray(msgs) ? msgs.join(' | ') : 'Consulte la consola para más detalles.'
            });
        } finally {
            isSaving.value = false;
        }
    };

    const formatearTelefono = (event) => {
        let valor = event.target.value;
        if (!valor.startsWith('+569')) { valor = '+569'; }
        const prefijo = '+569';
        let resto = valor.substring(4); 
        resto = resto.replace(/\D/g, '');
        resto = resto.substring(0, 8);
        form.telefonoParticular = prefijo + resto;
    };

    const tiposCuentaFiltrados = computed(() => {
        const bancoSeleccionado = Number(form.idTipoBanco);
        if (bancoSeleccionado === 6) {
            return listaTiposCuenta.value;
        } else {
            return listaTiposCuenta.value.filter(cuenta => cuenta.idTipoCuenta !== 4);
        }
    });

    // ── Catálogos primero, luego datos ───────────────────────────────────────
    onMounted(async () => {
        await cargarCatalogosFormulario();
        await cargarDatosEmpleado();
    });
</script>

<template>
<div class="container-fluid pt-2 p-2 mb-2">
    <div class="bg-white shadow p-2 rounded-lg">
        <div class="d-flex align-items-center justify-content-center position-relative" style="min-height: 40px;">
            <router-link v-if="currentStep === 1" to="/gestion-personas" class="btn btn-outline-secondary position-absolute btn-size-oxxean btn-sm" style="left: 0;">
                <i class="fa-solid fa-circle-arrow-left mr-1"></i> Volver
            </router-link>
            <h5 class="text-oxxean-primary font-weight-bold mb-0"> 
                <i class="fa-solid fa-file-contract text-oxxean-primary"></i> Actualizar Ficha
            </h5>
            <p class="position-absolute mb-0 small" style="right: 0;">
               <small v-if="!modificadoPor">Creado por: {{ creadoPor }}</small> 
               <small v-else>Modificado por: {{ modificadoPor }}</small>
            </p>
        </div>
        <hr class="mt-1">

        <div class="step-content">
            <div class="animate-fade-in">
                <h6>Datos Colaborador</h6>
                <div class="form-row">
                    <div class="col-sm-3 text-center">
                        <img width="200px" :src="(fotoEmpleado ? `http://localhost:3000${fotoEmpleado}` : '/images/foto-preterminada.png')" alt="">
                    </div>
                    <div class="col-sm-9">
                        <div class="form-row px-3">
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Nombre <strong class="text-danger">*</strong></label>
                                <input type="text" v-model="form.nombreEmpleado" class="form-control form-control-sm" required>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Primer Apellido <strong class="text-danger">*</strong></label>
                                <input type="text" v-model="form.primerApellidoEmpleado" class="form-control form-control-sm" required>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Segundo Apellido</label>
                                <input type="text" v-model="form.segundoApellidoEmpleado" class="form-control form-control-sm">
                            </div>
                        </div>  
                        <div class="form-row mt-2 px-3">
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Tipo de Documento <strong class="text-danger">*</strong></label>
                                <select v-model="form.idTipoDocumentoEmpleado" class="form-control form-control-sm" disabled>
                                    <option value="">Seleccionar...</option>
                                    <option v-for="item in tiposDocumento" :key="item.idTipoDocumento" :value="item.idTipoDocumento">
                                        {{ item.tipoDocumento }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Numero de Documento <strong class="text-danger">*</strong></label>
                                <input type="text" v-model="form.numeroDocumentoEmpleado" class="form-control form-control-sm" 
                                    :placeholder="form.idTipoDocumentoEmpleado === 1 ? '12.345.678-9' : 'Ingrese número'" 
                                    :maxlength="form.idTipoDocumentoEmpleado === 1 ? 12 : 20" disabled required>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Pais Nacimiento <strong class="text-danger">*</strong></label>
                                <select v-model="form.idPaisNacimiento" class="form-control form-control-sm" required>
                                    <option value="">Seleccionar...</option>
                                    <option v-for="pais in listaPaises" :key="pais.idPais" :value="pais.idPais">{{ pais.nombrePais }}</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-row mt-2 px-3">
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Sexo <strong class="text-danger">*</strong></label>
                                <select v-model="form.idTipoSexo" class="form-control form-control-sm" required>
                                    <option value="">Seleccionar...</option>
                                    <option v-for="sexo in listaSexos" :key="sexo.idTipoSexo" :value="sexo.idTipoSexo">{{ sexo.tipoSexo }}</option>
                                </select>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Estado Civil <strong class="text-danger">*</strong></label>
                                <select v-model="form.idTipoEstadoCivil" class="form-control form-control-sm" required>
                                    <option value="">Seleccionar...</option>
                                    <option v-for="estado in listaEstadosCiviles" :key="estado.idTipoEstadoCivil" :value="estado.idTipoEstadoCivil">{{ estado.tipoEstadoCivil }}</option>
                                </select>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Fecha de Nacimiento <strong class="text-danger">*</strong></label>
                                <input type="date" v-model="form.fechaNacimiento" class="form-control form-control-sm" required>
                            </div>
                        </div>
                        <div class="form-row mt-2 px-3">
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Teléfono Particular<strong class="text-danger">*</strong></label>
                                <input type="text" v-model="form.telefonoParticular" class="form-control form-control-sm" 
                                    placeholder="+56912345678" @input="formatearTelefono" maxlength="12" required>
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Email Particular</label>
                                <input type="email" v-model="form.emailParticular" class="form-control form-control-sm">
                            </div>
                            <div class="col-sm-6 col-lg-4">
                                <label class="small">Fecha Ingreso Compañía <strong class="text-danger">*</strong></label>
                                <input type="date" v-model="form.fechaIngresoCompania" class="form-control form-control-sm">
                            </div>
                        </div>
                    </div>
                </div>

                <hr>
                <h6>Datos de Pago</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Forma de Pago <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoFormaPago" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="forma in listaFormasPago" :key="forma.idTipoFormaPago" :value="forma.idTipoFormaPago">{{ forma.tipoFormaPago }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Periodo de Pago <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoPeriodoPago" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="periodoPago in listaPeriodosPago" :key="periodoPago.idTipoPeriodoPago" :value="periodoPago.idTipoPeriodoPago">{{ periodoPago.tipoPeriodoPago }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Banco <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoBanco" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="banco in listaBancos" :key="banco.idTipoBanco" :value="banco.idTipoBanco">{{ banco.tipoBanco }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo de Cuenta <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoCuenta" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="cuenta in tiposCuentaFiltrados" :key="cuenta.idTipoCuenta" :value="cuenta.idTipoCuenta">{{ cuenta.tipoCuenta }}</option>
                        </select>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Numero de Cuenta <strong class="text-danger">*</strong></label>
                        <input type="text" v-model="form.numeroCuentaDatosPagoEmpleado" class="form-control form-control-sm">
                    </div>
                </div>

                <hr>
                <h6>Informacion Previsional</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Régimen Previsional <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoRegimenPrevisional" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="regimen in listaRegimenes" :key="regimen.idTipoRegimenPrevisional" :value="regimen.idTipoRegimenPrevisional">{{ regimen.tipoRegimenPrevisional }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fondo de Cotización <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoFondoCotizacion" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="fondo in listaFondoCotizacion" :key="fondo.idTipoFondoCotizacion" :value="fondo.idTipoFondoCotizacion">{{ fondo.tipoFondoCotizacion }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">AFC <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoAfc" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="afc in listaTiposAfc" :key="afc.idTipoAfc" :value="afc.idTipoAfc">{{ afc.tipoAfc }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">APV <strong class="text-danger">*</strong></label>
                        <div class="form-group">
                            <div class="radio-group-container">
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="apvSI" name="apvGroup" :value="2" v-model="form.idTipoEstadoApv" class="custom-control-input">
                                    <label class="custom-control-label" for="apvSI">Si</label>
                                </div>
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="apvNO" name="apvGroup" :value="1" v-model="form.idTipoEstadoApv" class="custom-control-input">
                                    <label class="custom-control-label" for="apvNO">No</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fonasa/Isapre <strong class="text-danger">*</strong></label>
                        <select v-model="form.idPlanPrevisional" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="plan in listaPlanesPrevisionales" :key="plan.idPlanPrevisional" :value="plan.idPlanPrevisional">{{ plan.planPrevisional }}</option>
                        </select>
                    </div>
                    <template v-if="form.idPlanPrevisional === 2">
                        <div class="col-md-3">
                            <label>Plan UF:</label>
                            <input type="number" step="0.01" v-model="form.planIsapreUf" class="form-control form-control-sm">
                        </div>
                        <div class="col-md-3">
                            <label>Plan Pesos ($):</label>
                            <input type="number" v-model="form.planIsaprePesos" class="form-control form-control-sm">
                        </div>
                        <div class="col-md-3">
                            <label>Plan Porcentual (%):</label>
                            <input type="number" step="0.1" v-model="form.planIsaprePorcentual" class="form-control form-control-sm">
                        </div>
                    </template>
                </div>

                <hr>
                <h6>Datos Organizacion</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Empresa <strong class="text-danger">*</strong></label>
                        <select v-model="form.idEmpresa" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="empresa in listaEmpresas" :key="empresa.idEmpresa" :value="empresa.idEmpresa">{{ empresa.nombreEmpresa }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Puesto/Cargo <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoCargo" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="cargo in listaCargos" :key="cargo.idTipoCargo" :value="cargo.idTipoCargo">{{ cargo.tipoCargo }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Jefatura/Supervisor <strong class="text-danger">*</strong></label>
                        <select v-model="form.idJefaturaSupervisor" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="jefe in listaJefaturas" :key="jefe.idUsuario" :value="jefe.idUsuario">{{ jefe.nombreUsuario }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Comuna <strong class="text-danger">*</strong></label>
                        <select v-model="form.idComuna" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="comuna in listaComunas" :key="comuna.idComuna" :value="comuna.idComuna">{{ comuna.nombreComuna }}</option>
                        </select>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Recinto <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoRecinto" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="recinto in listaTipoRecintos" :key="recinto.idTipoRecinto" :value="recinto.idTipoRecinto">{{ recinto.tipoRecinto }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Sindicato <strong class="text-danger">*</strong></label>
                        <div class="form-group">
                            <div class="radio-group-container">
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="sindicatoSI" name="sindicatoGroup" :value="2" v-model="form.idTipoEstadoSindicato" class="custom-control-input">
                                    <label class="custom-control-label" for="sindicatoSI">Si</label>
                                </div>
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="sindicatoNO" name="sindicatoGroup" :value="1" v-model="form.idTipoEstadoSindicato" class="custom-control-input">
                                    <label class="custom-control-label" for="sindicatoNO">No</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <hr>
                <h6>Informacion Laboral</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo Contrato <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoContrato" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="contrato in listaTiposContrato" :key="contrato.idTipoContrato" :value="contrato.idTipoContrato">{{ contrato.tipoContrato }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo Jornada <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoJornada" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="jornada in listaTiposJornada" :key="jornada.idTipoJornada" :value="jornada.idTipoJornada">{{ jornada.tipoJornada }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Regimen Horario <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoRegimenHorario" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="tipoRegimenHorario in listaTipoRegimenesHorarios" :key="tipoRegimenHorario.idTipoRegimenHorario" :value="tipoRegimenHorario.idTipoRegimenHorario">{{ tipoRegimenHorario.tipoRegimenHorario }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo Labor <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoLabor" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="labor in listaTiposLabor" :key="labor.idTipoLabor" :value="labor.idTipoLabor">{{ labor.tipoLabor }}</option>
                        </select>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Clasificación INE <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoClasificacionIne" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="ine in listaClasificacionIne" :key="ine.idTipoClasificacionIne" :value="ine.idTipoClasificacionIne">{{ ine.tipoClasificacionIne }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Locacion <strong class="text-danger">*</strong></label>
                        <select v-model="form.idLocacion" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="loc in listaLocaciones" :key="loc.idLocacion" :value="loc.idLocacion">{{ loc.nombreLocacion }}</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Mutual <strong class="text-danger">*</strong></label>
                        <div class="form-group">
                            <div class="radio-group-container">
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="mutualSI" name="mutualGroup" :value="2" v-model="form.idTipoEstadoMutual" class="custom-control-input">
                                    <label class="custom-control-label" for="mutualSI">Si</label>
                                </div>
                                <div class="custom-control custom-radio custom-control-inline">
                                    <input type="radio" id="mutualNO" name="mutualGroup" :value="1" v-model="form.idTipoEstadoMutual" class="custom-control-input">
                                    <label class="custom-control-label" for="mutualNO">No</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <hr>
                <h6>Centro de Costo</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Codigo Centro Costo <strong class="text-danger">*</strong></label>
                        <select v-model="form.codigoCentroCosto" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option value="300">300</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <hr>
        <div class="form-row mt-3 mb-2 px-3">
            <div class="col-sm-9 col-lg-9">
                <span class="small">Los campos marcados con <strong class="text-danger">*</strong> son obligatorios.</span>
            </div>
            <div class="col-sm-3 col-lg-3 text-right">
                <button @click="showModalRRLL = true" class="btn btn-sm btn-outline-primary btn-size-oxxean mr-2">
                    <i class="fa-solid fa-file-contract mr-1"></i> Relación Laboral
                </button>
                <button @click="handleUpdate" class="btn-oxxean-primary btn-sm btn-size-oxxean" :disabled="isSaving">
                    <i :class="isSaving ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-save'" class="mr-2"></i> 
                    {{ isSaving ? 'Actualizando...' : 'Actualizar' }}
                </button>
            </div>
        </div>
    </div>

    <ModalRelacionLaboral
        :show="showModalRRLL"
        :empleado="form"
        @close="showModalRRLL = false"
        @created="showModalRRLL = false"
    />
</div>
</template>

<style scoped>
  .animate-fade-in {
    animation: fadeIn 0.5s ease-in-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .btn-size-oxxean {
    min-width: 120px;
  }
</style>