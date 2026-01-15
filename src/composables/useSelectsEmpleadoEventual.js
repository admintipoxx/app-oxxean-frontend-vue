    import { ref } from 'vue';
    import { obtenerTiposDocumento } from '@/api/tipoDocumentoApi';
    import { obtenerPaises } from '@/api/paisApi';
    import { obtenerTiposSexo } from '@/api/tipoSexoApi';
    import { obtenerTiposEstadoCivil } from '@/api/tipoEstadoCivilApi';
    import { obtenerTiposFormaPago } from '@/api/tipoFormaPagoApi';
    import { obtenerTiposPeriodoPago } from '@/api/periodoPagoApi';
    import { obtenerTiposBanco } from '@/api/tipoBancoApi';
    import { obtenerTiposCuenta } from '@/api/tipoCuentaApi';
    import { obtenerRegimenesPrevisionales } from '@/api/tipoRegimenPrevisionalApi';
    import { obtenerTiposFondoCotizacion } from '@/api/tipoFondoCotizacionApi';
    import { obtenerPlanesPrevisionales } from '@/api/planPrevisionalApi';
    import { obtenerEmpresas } from '@/api/empresaApi';
    import { obtenerTiposCargo } from '@/api/tipoCargoApi';
    import { getAllUsersCharge } from '@/api/usersApi';
    import { obtenerComunas } from '@/api/comunaApi';
    import { obtenerTiposContrato } from '@/api/tipoContratoApi';
    import { obtenerTiposJornada } from '@/api/tipoJornadaApi';
    import { obtenerTiposRegimenHorario } from '@/api/tipoRegimenHorarioApi';
    import { obtenerTiposLabor } from '@/api/tipoLaborApi';
    import { obtenerTiposClasificacionIne } from '@/api/tipoClasificacionIneApi';
    import { obtenerLocaciones } from '@/api/locacionApi';
    import { obtenerTipoRecintos } from '@/api/tipoRecintoApi';
    import { obtenerTiposAfc } from '@/api/tipoAfcApi';


   export function useSelectsEmpleadoEventual() {
    const tiposDocumento = ref([]);
    const listaPaises = ref([]);
    const listaSexos = ref([]);
    const listaEstadosCiviles = ref([]);
    const listaFormasPago = ref([]);
    const listaPeriodosPago = ref([]);
    const listaBancos = ref([]);
    const listaTiposCuenta = ref([]);
    const listaRegimenes = ref([]);
    const listaFondoCotizacion = ref([]);
    const listaPlanesPrevisionales = ref([]);
    const listaEmpresas = ref([]);
    const listaCargos = ref([]);
    const listaJefaturas = ref([]);
    const listaComunas = ref([]);
    const listaTiposContrato = ref([]);
    const listaTiposJornada = ref([]);
    const listaTipoRegimenesHorarios = ref([]);
    const listaTiposLabor = ref([]);
    const listaClasificacionIne = ref([]);
    const listaLocaciones = ref([]);
    const listaTipoRecintos = ref([]);
    const listaTiposAfc = ref([])

    const cargarCatalogosFormulario = async () => {
        try {
            const [
                resDoc, resPais, resSexo, resEstCivil, resFormaPago, 
                resPeriodo, resBanco, resCuenta, resRegimen, resFondo,
                resPlanes, resEmpresa, resCargo, resJefes, resComunas,
                resContrato, resJornada, resTiposRegimenHor, resLabor, resIne, resLoc, resTipoRecinto, resTiposAfc
            ] = await Promise.all([
                obtenerTiposDocumento(), obtenerPaises(), obtenerTiposSexo(), obtenerTiposEstadoCivil(),
                obtenerTiposFormaPago(), obtenerTiposPeriodoPago(), obtenerTiposBanco(), obtenerTiposCuenta(),
                obtenerRegimenesPrevisionales(), obtenerTiposFondoCotizacion(), obtenerPlanesPrevisionales(),
                obtenerEmpresas(), obtenerTiposCargo(), getAllUsersCharge(), obtenerComunas(),
                obtenerTiposContrato(), obtenerTiposJornada(), obtenerTiposRegimenHorario(), 
                obtenerTiposLabor(), obtenerTiposClasificacionIne(), obtenerLocaciones(), obtenerTipoRecintos(), obtenerTiposAfc()
            ]);

            tiposDocumento.value = resDoc; 
            listaPaises.value = resPais;
            listaSexos.value = resSexo;
            listaEstadosCiviles.value = resEstCivil;
            listaFormasPago.value = resFormaPago;
            listaPeriodosPago.value = resPeriodo;
            listaBancos.value = resBanco;
            listaTiposCuenta.value = resCuenta;
            listaRegimenes.value = resRegimen;
            listaFondoCotizacion.value = resFondo;
            listaPlanesPrevisionales.value = resPlanes;
            listaEmpresas.value = resEmpresa;
            listaCargos.value = resCargo;
            listaJefaturas.value = resJefes.data;
            listaComunas.value = resComunas.data;
            listaTiposContrato.value = resContrato.data;
            listaTiposJornada.value = resJornada.data;
            listaTipoRegimenesHorarios.value = resTiposRegimenHor.data;
            listaTiposLabor.value = resLabor.data;
            listaClasificacionIne.value = resIne.data;
            listaLocaciones.value = resLoc.data;
            listaTipoRecintos.value = resTipoRecinto.data;
            listaTiposAfc.value = resTiposAfc.data

        } catch (error) {
            console.error("Error cargando catálogos en el composable:", error);
        }
    };

    return {
        tiposDocumento, listaPaises, listaSexos, listaEstadosCiviles,
        listaFormasPago, listaPeriodosPago, listaBancos, listaTiposCuenta,
        listaRegimenes, listaFondoCotizacion, listaPlanesPrevisionales,
        listaEmpresas, listaCargos, listaJefaturas, listaComunas,
        listaTiposContrato, listaTiposJornada, listaTipoRegimenesHorarios,
        listaTiposLabor, listaClasificacionIne, listaLocaciones, listaTipoRecintos, listaTiposAfc,
        cargarCatalogosFormulario
    };
}
