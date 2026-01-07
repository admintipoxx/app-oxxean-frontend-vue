<script setup>
import { ref } from 'vue';

const currentStep = ref(1);
const fileName = ref('');

const handleFile = (event) => {
    const file = event.target.files[0];
    fileName.value = file ? file.name : '';
};

const nextStep = () => {
    if (currentStep.value < 3) currentStep.value++;
};

const prevStep = () => {
    if (currentStep.value > 1) currentStep.value--;
};
</script>

<template>
<div class="container-fluid pt-2 p-2">
    <ul class="nav nav-pills custom-pills mb-3 justify-content-center">
        <li class="nav-item">
            <span class="nav-link" :class="{ 'active': currentStep === 1, 'completed': currentStep > 1 }">
                1. Información Personal
            </span>
        </li>
        <li class="nav-item">
            <span class="nav-link" :class="{ 'active': currentStep === 2, 'completed': currentStep > 2 }">
                2. Cargo y Contrato
            </span>
        </li>
        <li class="nav-item">
            <span class="nav-link" :class="{ 'active': currentStep === 3 }">
                3. Documentos
            </span>
        </li>
    </ul>

    <div class="bg-white shadow p-2 rounded-lg">
        <div class="d-flex align-items-center justify-content-center position-relative" style="min-height: 40px;">
            <router-link v-if="currentStep === 1" to="/recursos-humanos" class="btn btn-outline-secondary position-absolute btn-size-oxxean" style="left: 0;">
                <i class="fa-solid fa-circle-arrow-left mr-1"></i> Volver
            </router-link>
            <button v-else @click="prevStep" class="btn btn-outline-secondary position-absolute" style="left: 0;">
                <i class="fa-solid fa-arrow-left mr-1"></i> Anterior
            </button>
            <h5 class="text-oxxean-primary font-weight-bold mb-0">Nuevo Empleado</h5>
        </div>
        <hr class="mt-1">

        <div class="step-content">
            <div v-if="currentStep === 1" class="animate-fade-in">
                <div class="form-row">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Nombre <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Primer Apellido <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Segundo Apellido</label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo de Documento</label>
                        <select class="form-control form-control-sm">
                            <option value="">Seleccionar...</option>
                            <option value="1">Rut</option>
                            <option value="2">Otro</option>
                        </select>
                    </div>
                </div>

                <div class="form-row mt-2">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Numero de Documento <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Pais de Nacimiento <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Sexo <strong class="text-danger">*</strong></label>
                        <select class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option value="1">Masculino</option>
                            <option value="2">Femenino</option>
                        </select>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Estado Civil <strong class="text-danger">*</strong></label>
                        <select class="form-control form-control-sm" required>
                            <option value="">Seleccionar...</option>
                            <option value="1">Soltero/a</option>
                            <option value="2">Casado/a</option>
                        </select>
                    </div>
                </div>

                <div class="form-row mt-2">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fecha de Nacimiento <strong class="text-danger">*</strong></label>
                        <input type="date" class="form-control form-control-sm" required>
                    </div>
                    <div class="col-sm-6 col-lg-6">
                        <label class="small">Foto</label>
                        <div class="custom-file-upload d-flex align-items-center border rounded px-2 bg-light" style="height: 31px;">
                            <label for="file-upload" class="mb-0 text-primary cursor-pointer small font-weight-bold">
                                <i class="fas fa-cloud-upload-alt mr-1"></i> Seleccionar Archivo
                            </label>
                            <input id="file-upload" type="file" @change="handleFile" hidden />
                            <span class="small ml-2 text-muted text-truncate">{{ fileName || 'Sin archivo' }}</span>
                        </div>
                    </div>
                </div>

                <hr>
                <div class="form-row">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Teléfono Oficina</label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Teléfono Particular</label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Email Corporativo <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                        <div class="mt-1">
                            <input type="checkbox" id="createUser"> 
                            <label for="createUser" class="small text-muted mb-0 cursor-pointer"> Crear Usuario (Perfil Normal)</label>
                        </div>
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Email Personal</label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                </div>

                <hr>
                <div class="form-row">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Forma de Pago <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Periodo de Pago <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Anticipo de Remuneración <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                </div>

                <hr>
                <div class="form-row">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Banco <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Tipo de Cuenta <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Numero de Cuenta <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                </div>

                <div class="form-row mt-2">
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Código de Ficha <strong class="text-danger">*</strong></label>
                        <input type="text" class="form-control form-control-sm">
                    </div>
                    <div class="col-sm-6 col-lg-3">
                        <label class="small">Fecha Ingreso Compañía <strong class="text-danger">*</strong></label>
                        <input type="date" class="form-control form-control-sm">
                    </div>
                </div>
            </div>

            <div v-if="currentStep === 2" class="animate-fade-in py-5 text-center">
                <h5>Paso 2: Detalles del Cargo</h5>
                <p class="text-muted">Contenido del segundo panel aquí.</p>
            </div>

            <div v-if="currentStep === 3" class="animate-fade-in py-5 text-center">
                <h5>Paso 3: Carga de Documentos</h5>
                <p class="text-muted">Contenido del tercer panel aquí.</p>
            </div>
        </div>

        <hr>
        <div class="form-row mt-3">
            <div class="col-sm-9 col-lg-9">
                <span class="small">Los campos marcados con <strong class="text-danger">*</strong> son obligatorios.</span>
            </div>
            <div class="col-sm-3 col-lg-3 text-right">
                <button @click="nextStep" class="btn-oxxean-primary ">
                    <i class="fa-solid fa-circle-plus mr-2"></i> 
                    {{ currentStep === 3 ? 'Finalizar Registro' : 'Crear y Continuar' }}
                </button>
            </div>
        </div>
    </div>
</div>
</template>

<style scoped>
    .custom-pills .nav-link {
        background-color: #f0f2f5;
        color: #5a5a5a;
        border-radius: 50px;
        padding: 6px 20px;
        font-size: 0.85rem;
        font-weight: 600;
        margin: 0 5px;
        border: 1px solid transparent;
    }
    .custom-pills .nav-link.active {
        background-color: #004a99;
        color: white;
    }
    .custom-pills .nav-link.completed {
        background-color: #e8f5e9;
        color: #2e7d32;
        border: 1px solid #c8e6c9;
    }
    .cursor-pointer { cursor: pointer; }
    .text-right { text-align: right; }
</style>