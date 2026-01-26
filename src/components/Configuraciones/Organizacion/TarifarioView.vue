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

const columns = [
    { key: 'tipoLaborNombre', label: 'Labor', width: '25%' },
    { key: 'sueldoBaseTarifario', label: 'Sueldo Base', width: '15%' },
    { key: 'totalHaberesTarifario', label: 'Total Haberes', width: '20%' },
    { key: 'totalLiquidacionPago', label: 'Líquido', width: '20%' }
];

const form = reactive({
    idTipoLabor: '', descripcionLaborTarifario: '',
    sueldoBaseTarifario: 0, gratificacionTarifario: 0, movilicacionTarifario: 0,
    colacionTarifario: 0, imponibleTarifario: 0, totalHaberesTarifario: 0,
    totalDescuentoTarifario: 0, totalLiquidacionPago: 0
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
        } else {
            console.warn("La respuesta de tarifarios no es un array:", dataTarifarios);
            tarifarios.value = [];
        }
        tiposLabor.value = Array.isArray(dataTipos) ? dataTipos : [];

    } catch (e) { 
        console.error("Error cargando datos:", e);
        Swal.fire('Error', 'No se pudieron cargar los datos maestros', 'error');
    } finally { 
        loading.value = false; 
    }
};

const TASA_AFP = 0.1145; // 11.45%
const TASA_SALUD = 0.07;  // 7%
const descuentoAfp = ref(0)
const descuentoSalud = ref(0)

// Cálculos automáticos 
watch(() => [
    form.sueldoBaseTarifario, 
    form.movilicacionTarifario, 
    form.colacionTarifario
], () => {
    const sueldoBase = Number(form.sueldoBaseTarifario) || 0;
    const movilizacion = Number(form.movilicacionTarifario) || 0;
    const colacion = Number(form.colacionTarifario) || 0;

    form.gratificacionTarifario = Math.round(sueldoBase * 0.25);
    form.imponibleTarifario = sueldoBase + form.gratificacionTarifario;

    descuentoAfp.value = Math.round(form.imponibleTarifario * TASA_AFP);
    descuentoSalud.value = Math.round(form.imponibleTarifario * TASA_SALUD);

    form.totalDescuentoTarifario = descuentoAfp.value + descuentoSalud.value;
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
            idTipoLabor: '', sueldoBaseTarifario: 0, gratificacionTarifario: 0, 
            movilicacionTarifario: 0, colacionTarifario: 0, totalDescuentoTarifario: 0 
        });
    }
    showModal.value = true;
};

const handleConfirm = async () => {
    modalLoading.value = true;
    try {
        if (isEdit.value) {
            await actualizarTarifario(selectedId.value, form);
        } else {
            await crearTarifario(form);
        }
        Swal.fire({ icon: 'success', text: 'Operación exitosa', confirmButtonColor: '#1E6181' });
        showModal.value = false;
        loadData();
    } catch (e) {
        Swal.fire('Error', 'Revisa los datos ingresados', 'error');
    } finally {
        modalLoading.value = false;
    }
};

const handleDelete = async (id) => {
    const result = await Swal.fire({
        title: '¿Eliminar tarifario?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#1E6181',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar'
    });

    if (result.isConfirmed) {
        try {
            await eliminarTarifario(id);
            loadData();
        } catch (e) { Swal.fire('Error', 'No se pudo eliminar', 'error'); }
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
            <template #actions="{ item }">
                <button class="btn btn-sm btn-light border text-warning mr-1" @click="openModal(item)">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-light border text-danger" @click="handleDelete(item.idTarifario)">
                    <i class="fas fa-trash"></i>
                </button>
            </template>
        </DataTableComponents>

        <ModalFormConfiguraciones 
            v-model="showModal" 
            :title="isEdit ? 'Editar Tarifario' : 'Nuevo Tarifario'"
            :loading="modalLoading"
            @confirm="handleConfirm"
        >
            <div class="row">
                <div class="col-12">
                    <table class="table table-sm table-borderless w-100" style="table-layout: fixed;">
                        <thead>
                            <tr>
                                <th style="width: 25%;"></th> 
                                <th style="width: 30%;"></th> 
                                <th style="width: 25%;"></th> 
                                <th style="width: 20%;"></th> 
                            </tr>
                            <tr class="border-bottom">
                                <th>
                                    Tipo Labor
                                </th>
                                <th colspan="3">
                                    <select 
                                        v-model="form.idTipoLabor" 
                                        class="form-control form-control-sm"
                                    >
                                        <option value="">Seleccionar...</option>
                                        <option 
                                            v-for="tipo in tiposLabor" 
                                            :key="tipo.idTipoLabor" 
                                            :value="tipo.idTipoLabor"
                                        >
                                            {{ tipo.tipoLabor }}
                                        </option>
                                    </select>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="align-middle small">Sueldo Base <span class="text-danger">*</span></td>
                                <td>
                                    <div class="input-group input-group-sm border rounded-lg">
                                        <div class="input-group-prepend">
                                            <span class="input-group-text bg-transparent border-0 text-muted">$</span>
                                        </div>
                                        <input type="number" v-model="form.sueldoBaseTarifario" class="form-control form-control-sm border-0 pl-1" placeholder="0">
                                    </div>
                                </td>
                                <td class="align-middle small text-muted">AFP (11.45%)</td>
                                <td class="align-middle text-right small font-italic text-danger">
                                    {{ formatCurrency(descuentoAfp) }}
                                </td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Gratificación (25%)</td>
                                <td>
                                    <div class="input-group input-group-sm">
                                        <div class="input-group-prepend">
                                            <span class="input-group-text bg-transparent border-0 text-muted">$</span>
                                        </div>
                                        <input type="number" :value="form.gratificacionTarifario" class="form-control form-control-sm bg-transparent border-0 pl-1" readonly>
                                    </div>
                                </td>
                                <td class="align-middle small text-muted">SALUD (7%)</td>
                                <td class="align-middle text-right small font-italic text-danger">
                                    {{ formatCurrency(descuentoSalud) }}
                                </td>
                            </tr>
                            <tr>
                                <td class="align-middle small">Movilización</td>
                                <td>
                                    <div class="input-group input-group-sm border rounded-lg">
                                        <div class="input-group-prepend">
                                            <span class="input-group-text bg-transparent border-0 text-muted">$</span>
                                        </div>
                                        <input type="number" v-model="form.movilicacionTarifario" class="form-control form-control-sm border-0 pl-1" placeholder="0">
                                    </div>
                                </td>
                                <td colspan="2"></td>
                            </tr>
                            <tr class="">
                                <td class="align-middle small">Colación</td>
                                <td>
                                    <div class="input-group input-group-sm border rounded-lg">
                                        <div class="input-group-prepend">
                                            <span class="input-group-text bg-transparent border-0 text-muted">$</span>
                                        </div>
                                        <input type="number" v-model="form.colacionTarifario" class="form-control form-control-sm border-0 pl-1" placeholder="0">
                                    </div>
                                </td>
                                <td colspan="2"></td>
                            </tr>
                        </tbody>
                        <tbody class="bg-light border-top">
                            <tr class="">
                                <td class="pt-2 small">Total Imponible</td>
                                <td class="text-right  font-weight-bold small">
                                    {{ formatCurrency(form.imponibleTarifario) }}
                                </td>
                                <td class="pt-2 text-danger small">Total Descuentos</td>
                                <td class="text-right text-danger font-weight-bold small">
                                    {{ formatCurrency(form.totalDescuentoTarifario) }}
                                </td>
                            </tr>
                            <tr>
                                <td class="">Total Haberes</td>
                                <td class="text-right font-weight-bold small">
                                    {{ formatCurrency(form.totalHaberesTarifario) }}
                                </td>
                                <td class="font-weight-bold text-oxxean-primary small">Líquido a Pago</td>
                                <td class="text-right font-weight-bold text-oxxean-primary small">
                                    {{ formatCurrency(form.totalLiquidacionPago) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </ModalFormConfiguraciones>
    </div>
</template>
<style scoped>
td {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

:deep(.modal-container) {
    max-width: 600px !important; 
}
</style>