<script setup>
    import { ref, reactive, onMounted, watch, toRaw, computed } from 'vue';
    import { useSelectsEmpleadoEventual } from '@/composables/useSelectsEmpleadoEventual';
    import Swal from 'sweetalert2';
    import { validarRut, formatearRut } from '@/utils/validateRut';
    import { crearEmpleado } from '@/api/empleadoApi';
    import { useUsuarioStore } from '@/stores/usuarioStore';
    import { useRouter } from 'vue-router';
    import { verificarDocumentoUnico } from '@/api/empleadoApi';

    const usuarioStore = useUsuarioStore();
    const router = useRouter();

    const { 
        tiposDocumento, listaPaises, listaSexos, listaEstadosCiviles,
        listaFormasPago, listaPeriodosPago, listaBancos, listaTiposCuenta,
        listaRegimenes, listaFondoCotizacion, listaPlanesPrevisionales,
        listaEmpresas, listaCargos, listaJefaturas, listaComunas,
        listaTiposContrato, listaTiposJornada, listaTipoRegimenesHorarios,
        listaTiposLabor, listaClasificacionIne, listaLocaciones, listaTipoRecintos, listaTiposAfc,
        cargarCatalogosFormulario 
    } = useSelectsEmpleadoEventual();

    const currentStep = ref(1);
    const fileName = ref('');

    const form = reactive({
        idUsuario: usuarioStore.idUsuario, nombreEmpleado: '', primerApellidoEmpleado: '', segundoApellidoEmpleado: '', idTipoDocumentoEmpleado: '', numeroDocumentoEmpleado: '', idPaisNacimiento: '', idTipoSexo: '', idTipoEstadoCivil: '',
        fechaNacimiento: '', telefonoParticular: '', emailParticular: '', fechaIngresoCompania: '',
        idTipoFormaPago: '', idTipoPeriodoPago: 2, idTipoBanco: '', idTipoCuenta: '', numeroCuentaDatosPagoEmpleado: '',
        idTipoRegimenPrevisional: '', idTipoFondoCotizacion: '', idPlanPrevisional: '', idTipoAfc: '', planIsapreUf: 0, planIsaprePesos: 0, planIsaprePorcentual: 0,
        idTipoEstadoApv: 1,
        idEmpresa: '', idTipoCargo: '', idJefaturaSupervisor: '', idComuna: '', idTipoRecinto: '', 
        idTipoEstadoSindicato: 1, 
        idTipoContrato: 2, idTipoJornada: '', idTipoRegimenHorario: '', idTipoLabor: 1, idTipoClasificacionIne: 1, idLocacion: '', 
        idTipoEstadoMutual: 1, 
        codigoCentroCosto: ''
    });

    const handleFile = (event) => {
        const file = event.target.files[0];
        fileName.value = file ? file.name : '';
    };

    const validarNumeroDocumentoExistente = async () => {
        const numero = form.numeroDocumentoEmpleado;
        
        if (!numero) return;

        if (form.idTipoDocumentoEmpleado === 1) {
            if (!validarRut(numero)) {
                Swal.fire({
                    icon: 'error',
                    title: 'RUT no válido',
                    text: 'El número de documento ingresado no es un RUT real.',
                    confirmButtonColor: '#1E6181',
                });
                return;
            }
        }

        try {
            const existe = await verificarDocumentoUnico(numero);
            
            if (existe) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Numero Documento duplicado',
                    text: `El empleado con número ${numero} ya se encuentra ingresado en el sistema.`,
                    confirmButtonColor: '#1E6181',
                    width: '400px'
                });
                form.numeroDocumentoEmpleado = '';
            }
        } catch (error) {
            console.error("No se pudo verificar el documento.");
        }
    };

    const handleSubmit = () => {
        const camposObligatorios = [
            { campo: form.nombreEmpleado, nombre: 'Nombre Empleado'},
            { campo: form.primerApellidoEmpleado, nombre: 'Primer Apellido'},
            { campo: form.idTipoDocumentoEmpleado, nombre: 'Tipo de Documento'},
            { campo: form.numeroDocumentoEmpleado, nombre: 'Número de Documento'},
            { campo: form.idPaisNacimiento, nombre: 'Pais de Nacimiento'},
            { campo: form.idTipoSexo, nombre: 'Tipo de Sexo'},
            { campo: form.idTipoEstadoCivil, nombre: 'Estado Civil'},
            { campo: form.fechaNacimiento, nombre: 'Fecha de Nacimiento'},
            { campo: form.telefonoParticular, nombre: 'Telefono Particular'},
            { campo: form.fechaIngresoCompania, nombre: 'Fecha Ingreso Compañia'},
            { campo: form.idTipoFormaPago, nombre: 'Forma de Pago'},
            { campo: form.idTipoPeriodoPago, nombre: 'Periodo de Pago'},
            { campo: form.idTipoBanco, nombre: 'Tipo de Banco'},
            { campo: form.idTipoCuenta, nombre: 'Tipo de Cuenta'},
            { campo: form.numeroCuentaDatosPagoEmpleado, nombre: 'Numero de Cuenta'},
            { campo: form.idTipoRegimenPrevisional, nombre: 'Regimen Previsional'},
            { campo: form.idTipoFondoCotizacion, nombre: 'Fondo de Cotizacion'},
            { campo: form.idTipoAfc, nombre: 'Estado Afc'},
            { campo: form.idTipoEstadoApv, nombre: 'Estado APV'},
            { campo: form.idPlanPrevisional, nombre: 'Plan Previsional'},
            { campo: form.idEmpresa, nombre: 'Empresa'},
            { campo: form.idTipoCargo, nombre: 'Puesto/Cargo'},
            { campo: form.idJefaturaSupervisor, nombre: 'Jefatura/Supervisor'},
            { campo: form.idComuna, nombre: 'Comuna'},
            { campo: form.idTipoRecinto, nombre: 'Recinto'},
            { campo: form.idTipoEstadoSindicato, nombre: 'Sindicato'},
            { campo: form.idTipoContrato, nombre: 'Tipo Contrato'},
            { campo: form.idTipoJornada, nombre: 'Tipo Jornada'},
            { campo: form.idTipoRegimenHorario, nombre: 'Regimen Horario'},
            { campo: form.idTipoLabor, nombre: 'Tipo Labor'},
            { campo: form.idTipoClasificacionIne, nombre: 'Clasificacion INE'},
            { campo: form.idLocacion, nombre: 'Locacion'},
            { campo: form.idTipoEstadoMutual, nombre: 'Mutual'},
            { campo: form.codigoCentroCosto, nombre: 'Centro de Costo'}
        ];

        if (form.idTipoDocumentoEmpleado === 1 && form.numeroDocumentoEmpleado) {
            if (!validarRut(form.numeroDocumentoEmpleado)) {
                Swal.fire({
                    icon: 'error',
                    title: 'RUT no válido',
                    text: 'El número de documento ingresado no es un RUT real (error de dígito verificador).',
                    confirmButtonColor: '#1E6181',
                    width: '400px'
                });
                return; 
            }
        }

        const faltantes = camposObligatorios.filter(item => !item.campo || item.campo === '');

        if (faltantes.length > 0) {
            const listaHtml = `
                <div style="text-align: left; margin-left: 20px;">
                    <p>Por favor completa los siguientes campos:</p>
                    <ul>
                        ${faltantes.map(f => `<li>${f.nombre}</li>`).join('')}
                    </ul>
                </div>
            `;
            Swal.fire({
                icon: 'error',
                title: 'Campos incompletos',
                html: listaHtml, 
                confirmButtonColor: '#1E6181',
                confirmButtonText: 'Entendido',
                width:'400px'
            });
            return;
        }

        const dataToSend = { 
            ...toRaw(form),
            nombreArchivo: fileName.value 
        };

        Swal.fire({
            text: "¿Deseas guardar la ficha?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, guardar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#1E6181',
            cancelButtonColor: '#d33',
            width: '400px'
        }).then(async (result) => { 
            if (result.isConfirmed) {
                try {
                    const dataRaw = toRaw(form);
                    const dataToSend = { 
                        ...dataRaw,
                        nombreArchivo: fileName.value 
                    };

                    await crearEmpleado(dataToSend);
                    Swal.fire({
                        text: 'El empleado ha sido registrado con éxito.',
                        icon: 'success',
                        timer: 1500,
                        width: '500px',
                        showConfirmButton: false,
                        willClose: () => {
                            router.push('/gestion-personas');
                        }
                    });

                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error al guardar',
                        text: error.message || 'Hubo un problema al conectar con el servidor.',
                        confirmButtonColor: '#1E6181'
                    });
                }
            }
        });
    };

    const formatearTelefono = (event) => {
        let valor = event.target.value;

        if (!valor.startsWith('+569')) {
            valor = '+569';
        }

        const prefijo = '+569';
        let resto = valor.substring(4); 
        resto = resto.replace(/\D/g, '');
        resto = resto.substring(0, 8);
        form.telefonoParticular = prefijo + resto;
    };

    watch(() => form.idPlanPrevisional, (nuevoValor) => {
        if (nuevoValor !== 2) {
            form.planIsapreUf = 0;
            form.planIsaprePesos = 0;
            form.planIsaprePorcentual = 0;
        }
    });

    watch(() => form.numeroDocumentoEmpleado, (nuevoValor) => {
        if (form.idTipoDocumentoEmpleado === 1 && nuevoValor) {
            try {
                const soloNumeros = nuevoValor.replace(/[^0-9kK]/g, '');
                
                if (soloNumeros.length > 1) {
                    const rutFormateado = formatearRut(soloNumeros);
                    if (form.numeroDocumentoEmpleado !== rutFormateado) {
                        form.numeroDocumentoEmpleado = rutFormateado;
                    }
                }
            } catch (error) {
                console.warn("Error al formatear RUT:", error);
            }
        }
    });

    watch(() => form.idEmpresa, (val) => {
        if (!val) return; 

        if (Number(val) === 1) {
            form.idTipoRecinto = 1;
        }else if(Number(val) === 2){ 
            form.idTipoRecinto = 2;
        } else {
            form.idTipoRecinto = null; 
        }
    });

    const tiposCuentaFiltrados = computed(() => {
        const bancoSeleccionado = Number(form.idTipoBanco);
        
        if (bancoSeleccionado === 6) {
            return listaTiposCuenta.value;
        } else {
            return listaTiposCuenta.value.filter(cuenta => cuenta.idTipoCuenta !== 4);
        }
    });
    
    onMounted(() => {
        cargarCatalogosFormulario();
    });
</script>
<template>
<div class="container-fluid pt-2 p-2 mb-2">
    <div class="bg-white shadow p-2 rounded-lg">
        <div class="d-flex align-items-center justify-content-center position-relative" style="min-height: 40px;">
            <router-link v-if="currentStep === 1" to="/gestion-personas" class="btn btn-outline-secondary position-absolute btn-size-oxxean btn-sm" style="left: 0;">
                <i class="fa-solid fa-circle-arrow-left mr-1"></i> Volver
            </router-link>
            <h5 class="text-oxxean-primary font-weight-bold mb-0"> <i class="fa-solid fa-file-contract text-oxxean-primary"></i> Nueva Ficha</h5>
        </div>
        <hr class="mt-1">
        <div class="step-content">
            <div v-if="currentStep === 1" class="animate-fade-in">
                <h6> Datos Colaborador</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Nombre <strong class="text-danger">*</strong></label>
                        <input type="text" v-model="form.nombreEmpleado" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Primer Apellido <strong class="text-danger">*</strong></label>
                        <input type="text" v-model="form.primerApellidoEmpleado" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Segundo Apellido</label>
                        <input type="text" v-model="form.segundoApellidoEmpleado" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo de Documento <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoDocumentoEmpleado" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="item in tiposDocumento" :key="item.idTipoDocumento" :value="item.idTipoDocumento">
                                {{ item.tipoDocumento }}
                            </option>
                        </select>
                    </div>
                </div>

                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Numero de Documento <strong class="text-danger">*</strong></label>
                        <input 
                            type="text" 
                            v-model="form.numeroDocumentoEmpleado" 
                            @blur="validarNumeroDocumentoExistente"
                            class="form-control form-control-sm" 
                            :placeholder="form.idTipoDocumentoEmpleado === 1 ? '12.345.678-9' : 'Ingrese número'" 
                            :maxlength="form.idTipoDocumentoEmpleado === 1 ? 12 : 20"
                            required 
                        >
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Pais Nacimiento <strong class="text-danger">*</strong></label>
                        <select v-model="form.idPaisNacimiento" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="pais in listaPaises" :key="pais.idPais" :value="pais.idPais">
                                {{ pais.nombrePais }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Sexo <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoSexo" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="sexo in listaSexos" :key="sexo.idTipoSexo" :value="sexo.idTipoSexo">
                                {{ sexo.tipoSexo }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Estado Civil <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoEstadoCivil" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="estado in listaEstadosCiviles"  :key="estado.idTipoEstadoCivil" :value="estado.idTipoEstadoCivil">
                                {{ estado.tipoEstadoCivil }}
                            </option>
                        </select>
                    </div>
                </div>

                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fecha de Nacimiento <strong class="text-danger">*</strong></label>
                        <input type="date" v-model="form.fechaNacimiento" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Teléfono Particular<strong class="text-danger">*</strong></label>
                        <input 
                            type="text" 
                            v-model="form.telefonoParticular" 
                            class="form-control form-control-sm" 
                            placeholder="+56912345678"
                            @input="formatearTelefono"
                            maxlength="12"
                            required
                        >
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Email Particular</label>
                        <input type="email" v-model="form.emailParticular" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fecha Ingreso Compañía <strong class="text-danger">*</strong></label>
                        <input type="date" v-model="form.fechaIngresoCompania" class="form-control form-control-sm">
                    </div>
                </div>

                <hr>
                <h6>Datos de Pago</h6>
                <div class="form-row px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Forma de Pago <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoFormaPago" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="forma in listaFormasPago" :key="forma.idTipoFormaPago" :value="forma.idTipoFormaPago" >
                                {{ forma.tipoFormaPago }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Periodo de Pago <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoPeriodoPago" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="periodoPago in listaPeriodosPago" :key="periodoPago.idTipoPeriodoPago" :value="periodoPago.idTipoPeriodoPago">
                                {{ periodoPago.tipoPeriodoPago }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Banco <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoBanco" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option  v-for="banco in listaBancos" :key="banco.idTipoBanco"  :value="banco.idTipoBanco">
                                {{ banco.tipoBanco }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo de Cuenta <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoCuenta" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="cuenta in tiposCuentaFiltrados" :key="cuenta.idTipoCuenta" :value="cuenta.idTipoCuenta">
                                {{ cuenta.tipoCuenta }}
                            </option>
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
                            <option v-for="regimen in listaRegimenes"  :key="regimen.idTipoRegimenPrevisional" :value="regimen.idTipoRegimenPrevisional">
                                {{ regimen.tipoRegimenPrevisional }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fondo de Cotización <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoFondoCotizacion" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="fondo in listaFondoCotizacion" :key="fondo.idTipoFondoCotizacion" :value="fondo.idTipoFondoCotizacion">
                                {{ fondo.tipoFondoCotizacion }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">AFC <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoAfc" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="afc in listaTiposAfc" :key="afc.idTipoAfc"  :value="afc.idTipoAfc">
                                {{ afc.tipoAfc }}
                            </option>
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
                            <option v-for="plan in listaPlanesPrevisionales" :key="plan.idPlanPrevisional" :value="plan.idPlanPrevisional">
                                {{ plan.planPrevisional }}
                            </option>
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
                            <option v-for="empresa in listaEmpresas" :key="empresa.idEmpresa" :value="empresa.idEmpresa">
                                {{ empresa.nombreEmpresa }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Puesto/Cargo <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoCargo" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="cargo in listaCargos" :key="cargo.idTipoCargo" :value="cargo.idTipoCargo">
                                {{ cargo.tipoCargo }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Jefatura/Supervisor <strong class="text-danger">*</strong></label>
                        <select v-model="form.idJefaturaSupervisor" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="jefe in listaJefaturas" :key="jefe.idUsuario" :value="jefe.idUsuario">
                                {{ jefe.nombreUsuario }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Comuna <strong class="text-danger">*</strong></label>
                        <select v-model="form.idComuna" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="comuna in listaComunas" :key="comuna.idComuna" :value="comuna.idComuna">
                                {{ comuna.nombreComuna }}
                            </option>
                        </select>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Recinto <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoRecinto" class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option v-for="recinto in listaTipoRecintos" :key="recinto.idTipoRecinto" :value="recinto.idTipoRecinto">
                                {{ recinto.tipoRecinto }}
                            </option>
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
                            <option v-for="contrato in listaTiposContrato"  :key="contrato.idTipoContrato"  :value="contrato.idTipoContrato">
                                {{ contrato.tipoContrato }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo Jornada <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoJornada" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="jornada in listaTiposJornada" :key="jornada.idTipoJornada"  :value="jornada.idTipoJornada">
                                {{ jornada.tipoJornada }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Regimen Horario <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoRegimenHorario" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="tipoRegimenHorario in listaTipoRegimenesHorarios" :key="tipoRegimenHorario.idTipoRegimenHorario"  :value="tipoRegimenHorario.idTipoRegimenHorario">
                                {{ tipoRegimenHorario.tipoRegimenHorario }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo Labor <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoLabor" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option  v-for="labor in listaTiposLabor"  :key="labor.idTipoLabor"  :value="labor.idTipoLabor">
                                {{ labor.tipoLabor }}
                            </option>
                        </select>
                    </div>
                </div>
                <div class="form-row mt-2 px-3">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Clasificación INE <strong class="text-danger">*</strong></label>
                        <select v-model="form.idTipoClasificacionIne" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option v-for="ine in listaClasificacionIne" :key="ine.idTipoClasificacionIne" :value="ine.idTipoClasificacionIne">
                                {{ ine.tipoClasificacionIne }}
                            </option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Locacion <strong class="text-danger">*</strong></label>
                       <select v-model="form.idLocacion" class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option  v-for="loc in listaLocaciones" :key="loc.idLocacion" :value="loc.idLocacion">
                                {{ loc.nombreLocacion }}
                            </option>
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
                <button @click="handleSubmit" class="btn-oxxean-primary btn-sm btn-size-oxxean">
                    <i class="fa-solid fa-circle-plus mr-2"></i> 
                    Guardar
                </button>
            </div>
        </div>
    </div>
</div>
</template>