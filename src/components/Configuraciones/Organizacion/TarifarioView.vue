<script setup>
import { ref, onMounted, reactive, watch } from 'vue';
import DataTableComponents from '@/utils/DataTableComponents.vue';
import ModalFormConfiguraciones from '@/utils/ModalFormConfiguraciones.vue';
import { obtenerTarifarios, crearTarifario, actualizarTarifario, eliminarTarifario } from '@/api/tarifarioApi';
import Swal from 'sweetalert2';
import { formatCurrency } from '@/utils/formatoCLP';
import { obtenerTiposLabor } from '@/api/tipoLaborApi';

// Estado de la UI
const tarifarios = ref([]);
const loading = ref(true);
const modalLoading = ref(false);
const showModal = ref(false);
const isEdit = ref(false);
const selectedId = ref(null);

// Columnas de la tabla principal
const columns = [
    { key: 'descripcionTipoLaborTarifario', label: 'Tarifario', width: '20%'},
    { key: 'tipoLaborNombre', label: 'Labor', width: '30%' },
    { key: 'sueldoBaseTarifario', label: 'Sueldo Base', width: '13%' },
    { key: 'totalHaberesTarifario', label: 'Total Haberes', width: '13%' },
    { key: 'totalLiquidacionPago', label: 'Líquido', width: '13%' }
];

const form = reactive({
    idTipoLabor: '', 
    descripcionTipoLaborTarifario: '',
    sueldoBaseTarifario: 0, 
    gratificacionTarifario: 0, 
    movilicacionTarifario: 0,
    colacionTarifario: 0, 
    imponibleTarifario: 0, 
    totalHaberesTarifario: 0,
    totalDescuentoTarifario: 0, 
    totalLiquidacionPago: 0,
    descuentoCreditoCajaLosAndes: 0,
    totalSobretiempo: 0,
    cantidadHorasExtras: 0,
    valorHoraExtra: 0,
    impuestoRenta: 0
});

const tiposLabor = ref([]); 

const loadData = async () => {
    loading.value = true;
    try {
        const [resTarifarios, resTipos] = await Promise.all([
            obtenerTarifarios(),
            obtenerTiposLabor()
        ]);
        const dataTarifarios = resTarifarios.data || resTarifarios || [];
        const dataTipos = resTipos.data || resTipos || [];
        if (Array.isArray(dataTarifarios)) {
            tarifarios.value = dataTarifarios.map(t => ({
                ...t,
                tipoLaborNombre: t.tipoLabor?.tipoLabor || 'N/A'
            }));
        }
        tiposLabor.value = Array.isArray(dataTipos) ? dataTipos : [];
    } catch (e) { 
        Swal.fire('Error', 'No se pudieron cargar los datos', 'error');
    } finally { loading.value = false; }
};

const TASA_AFP = 0.1145; 
const TASA_SALUD = 0.07;  
const descuentoAfp = ref(0);
const descuentoSalud = ref(0);

// Lógica de cálculos automáticos
watch(() => [
    form.sueldoBaseTarifario, 
    form.movilicacionTarifario, 
    form.colacionTarifario,
    form.descuentoCreditoCajaLosAndes,
    form.totalSobretiempo,
    form.cantidadHorasExtras,
    form.valorHoraExtra,
    form.impuestoRenta
], () => {
    const sueldoBase = Number(form.sueldoBaseTarifario) || 0;
    const movilizacion = Number(form.movilicacionTarifario) || 0;
    const colacion = Number(form.colacionTarifario) || 0;
    const sobretiempo = Number(form.totalSobretiempo) || 0;
    const valorHorasExtras = Math.round((Number(form.cantidadHorasExtras) || 0) * (Number(form.valorHoraExtra) || 0));
    
    const descCaja = Number(form.descuentoCreditoCajaLosAndes) || 0;
    const impuesto = Number(form.impuestoRenta) || 0;

    form.gratificacionTarifario = Math.round(sueldoBase * 0.25);
    form.imponibleTarifario = sueldoBase + form.gratificacionTarifario + sobretiempo + valorHorasExtras;

    descuentoAfp.value = Math.round(form.imponibleTarifario * TASA_AFP);
    descuentoSalud.value = Math.round(form.imponibleTarifario * TASA_SALUD);
    
    form.totalDescuentoTarifario = descuentoAfp.value + descuentoSalud.value + descCaja + impuesto;
    form.totalHaberesTarifario = form.imponibleTarifario + movilizacion + colacion;
    form.totalLiquidacionPago = form.totalHaberesTarifario - form.totalDescuentoTarifario;
});

const openModal = (item = null) => {
    if (item) {
        isEdit.value = true;
        selectedId.value = item.idTarifario;
        Object.assign(form, item);
    } else {
        isEdit.value = false;
        Object.assign(form, { 
            idTipoLabor: '', 
            descripcionTipoLaborTarifario: '', 
            sueldoBaseTarifario: 0, gratificacionTarifario: 0, 
            movilicacionTarifario: 0, colacionTarifario: 0, totalDescuentoTarifario: 0,
            descuentoCreditoCajaLosAndes: 0, totalSobretiempo: 0, cantidadHorasExtras: 0,
            valorHoraExtra: 0, impuestoRenta: 0
        });
    }
    showModal.value = true;
};

const handleConfirm = async () => {
    modalLoading.value = true;
    try {
        const { idTarifario, tipoLabor, tipoLaborNombre, ...dataToSend } = form;

        if (isEdit.value) {
            await actualizarTarifario(selectedId.value, dataToSend);
        } else {
            await crearTarifario(dataToSend);
        }
        
        showModal.value = false;
        loadData();
        Swal.fire({ icon: 'success', title: 'Operación Exitosa', timer: 1000, showConfirmButton: false });
    } catch (e) { 
        console.error(e);
        Swal.fire('Error', 'Revisa los campos enviados', 'error'); 
    } finally { 
        modalLoading.value = false; 
    }
};

const handleDelete = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar registro?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#1E6181',
        confirmButtonText: 'Sí, eliminar'
    });
    if (result.isConfirmed) {
        try { await eliminarTarifario(id); loadData(); }
        catch (e) { Swal.fire('Error', 'No se pudo eliminar', 'error'); }
    }
};

onMounted(loadData);
</script>

<template>
    <div class="bg-white shadow m-2 rounded-lg p-2">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="text-oxxean-primary font-weight-bold mb-0">Gestión de Tarifarios</h5>
            <button @click="openModal()" class="btn-oxxean-primary btn-sm text-white">
                <i class="fas fa-plus mr-1"></i> Nuevo Tarifario
            </button>
        </div>

        <DataTableComponents :data="tarifarios" :columns="columns" :loading="loading">
            <template #cell-sueldoBaseTarifario="{ item }">
                <div class="font-weight-bold text-dark">
                    {{ formatCurrency(item.sueldoBaseTarifario) }}
                </div>
            </template>
            <template #cell-totalHaberesTarifario="{ item }">
                <div class="font-weight-bold text-dark">
                    {{ formatCurrency(item.totalHaberesTarifario) }}
                </div>
            </template>
            <template #cell-totalLiquidacionPago="{ item }">
                <div class="font-weight-bold text-dark">
                    {{ formatCurrency(item.totalLiquidacionPago) }}
                </div>
            </template>
            <template #actions="{ item }">
                <button class="btn btn-sm btn-light border text-warning mr-1" @click="openModal(item)">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-light border text-danger" @click="handleDelete(item.idTarifario)">
                    <i class="fas fa-trash"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones v-model="showModal" :title="isEdit ? 'Editar Tarifario' : 'Nuevo Tarifario'" :loading="modalLoading" @confirm="handleConfirm">
            <div class="row">
                <div class="col-12">
                    <table class="table table-sm table-borderless w-100" style="table-layout: fixed;">
                        <thead>
                            <tr class="border-bottom">
                                <th style="width: 25%;" class="small font-weight-bold align-middle">Configuración</th>
                                <th style="width: 35%;">
                                    <select v-model="form.idTipoLabor" class="form-control form-control-sm shadow-none">
                                        <option value="">Seleccionar Labor...</option>
                                        <option v-for="tipo in tiposLabor" :key="tipo.idTipoLabor" :value="tipo.idTipoLabor">
                                            {{ tipo.tipoLabor }}
                                        </option>
                                    </select>
                                </th>
                                <th colspan="2">
                                    <input 
                                        v-model="form.descripcionTipoLaborTarifario" 
                                        class="form-control form-control-sm shadow-none" 
                                        type="text" 
                                        placeholder="Descripción (Ej: Temporada Alta)"
                                    >
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="align-middle small font-weight-bold text-primary">Ingresos Imponibles</td>
                                <td colspan="3"></td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Sueldo Base</td>
                                <td><input type="number" v-model="form.sueldoBaseTarifario" class="form-control form-control-sm border shadow-none"></td>
                                <td class="align-middle small text-muted">AFP (11.45%)</td>
                                <td class="align-middle text-right small text-danger font-weight-bold">{{ formatCurrency(descuentoAfp) }}</td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Sobretiempo (Bono)</td>
                                <td><input type="number" v-model="form.totalSobretiempo" class="form-control form-control-sm border text-success font-weight-bold shadow-none"></td>
                                <td class="align-middle small text-muted">SALUD (7%)</td>
                                <td class="align-middle text-right small text-danger font-weight-bold">{{ formatCurrency(descuentoSalud) }}</td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Horas Extras (Cant/Val)</td>
                                <td class="d-flex">
                                    <input type="number" step="0.1" v-model="form.cantidadHorasExtras" class="form-control form-control-sm border mr-1 shadow-none" placeholder="Cant.">
                                    <input type="number" v-model="form.valorHoraExtra" class="form-control form-control-sm border shadow-none" placeholder="Valor $">
                                </td>
                                <td class="align-middle small text-muted font-weight-bold">Crédito Caja Andes</td>
                                <td><input type="number" v-model="form.descuentoCreditoCajaLosAndes" class="form-control form-control-sm border shadow-none"></td>
                            </tr>
                            <tr>
                                <td class="align-middle small text-muted italic">Gratificación (25%)</td>
                                <td class="align-middle small">{{ formatCurrency(form.gratificacionTarifario) }}</td>
                                <td class="align-middle small text-muted font-weight-bold">Impuesto Renta</td>
                                <td><input type="number" v-model="form.impuestoRenta" class="form-control form-control-sm border shadow-none"></td>
                            </tr>
                            <tr class="border-top">
                                <td class="align-middle small font-weight-bold text-primary">Ingresos No Imponibles</td>
                                <td colspan="3"></td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Movilización</td>
                                <td><input type="number" v-model="form.movilicacionTarifario" class="form-control form-control-sm border shadow-none"></td>
                                <td class="align-middle small">Colación</td>
                                <td><input type="number" v-model="form.colacionTarifario" class="form-control form-control-sm border shadow-none"></td>
                            </tr>
                        </tbody>
                        <tbody class="bg-light border-top">
                            <tr>
                                <td class="pt-2 small">Total Imponible</td>
                                <td class="text-right font-weight-bold small">{{ formatCurrency(form.imponibleTarifario) }}</td>
                                <td class="pt-2 text-danger small">Total Descuentos</td>
                                <td class="text-right text-danger font-weight-bold small">{{ formatCurrency(form.totalDescuentoTarifario) }}</td>
                            </tr>
                            <tr>
                                <td class="small">Total Haberes</td>
                                <td class="text-right font-weight-bold small">{{ formatCurrency(form.totalHaberesTarifario) }}</td>
                                <td class="font-weight-bold text-oxxean-primary small">Líquido a Pago</td>
                                <td class="text-right font-weight-bold text-oxxean-primary small">{{ formatCurrency(form.totalLiquidacionPago) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>

<style scoped>
td { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:deep(.modal-container) { max-width: 800px !important; }
.italic { font-style: italic; }
.shadow-none { box-shadow: none !important; }
</style>