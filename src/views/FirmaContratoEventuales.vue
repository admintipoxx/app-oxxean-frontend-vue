<script setup>
    import { ref, reactive } from 'vue';
    import { useRoute } from 'vue-router';
    import Swal from 'sweetalert2'; 

    const route = useRoute();

    const paramsUrl = {
    idNombrada: route.params.idNombrada,
    idEmpleado: route.params.idEmpleado,
    idContrato: route.params.idContrato
    };

    // MOCK: En producción esto vendría de una API
    const MOCK_DB = {
    rut: "12345678",
    codigo: "1Q2W3E4R", // 8 caracteres alfanuméricos
    nombre: "Juan Perez",
    cargo: "Amarrador Eventual"
    };

    const autenticado = ref(false);
    const form = reactive({ rut: "", codigo: "" });
    const firma = reactive({ acepta: null });
    const empleadoData = ref(null);

    const verificarIdentidad = () => {
    if (form.rut.replace(/\./g, '') === MOCK_DB.rut && form.codigo.toUpperCase() === MOCK_DB.codigo) {
        empleadoData.value = { ...MOCK_DB };
        autenticado.value = true;
    } else {
        Swal.fire({
        icon: 'error',
        title: 'Validación Fallida',
        text: 'RUT o Código Verificador incorrectos.',
        confirmButtonColor: '#004b93'
        });
    }
    };

    const confirmarAccion = () => {
    const titulo = firma.acepta ? '¿Confirmar Firma?' : '¿Rechazar Contrato?';
    const texto = firma.acepta 
        ? 'Al confirmar, se registrará su firma electrónica simple para este turno.' 
        : 'Se notificará que no acepta el turno asignado.';

    Swal.fire({
        title: titulo,
        text: texto,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: firma.acepta ? '#28a745' : '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, continuar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
        ejecutarEnvio();
        }
    });
    };

    const ejecutarEnvio = () => {
    Swal.fire({
        title: 'Procesando...',
        didOpen: () => { Swal.showLoading(); }
    });

    // Simulación de API
    setTimeout(() => {
        Swal.fire('¡Éxito!', 'Su respuesta ha sido registrada.', 'success');
    }, 1500);
    };
</script>

<template>
  <div class="portal-firma-wrapper bg-light min-vh-100">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-5">
          
          <div class="card shadow-lg border-0">
            <div class="card-header bg-white text-dark text-center py-4">
                <img src="/icons/Transparente1.png" width="200px" alt="">
                <p class="mb-0 opacity-75">Portal de Firma Electrónica</p>
            </div>

            <div class="card-body p-4">
              <div v-if="!autenticado" class="animate-in">
                <h5 class="text-center mb-4">Validación de Identidad</h5>
                
                <div class="form-group">
                  <label class="font-weight-bold">RUT Empleado</label>
                  <input v-model="form.rut" type="text" class="form-control form-control-sm" placeholder="12.345.678-9">
                </div>

                <div class="form-group">
                  <label class="font-weight-bold">Código Verificador (8 caracteres)</label>
                  <input 
                    v-model="form.codigo" 
                    type="text" 
                    class="form-control form-control-sm text-center font-weight-bold" 
                    placeholder="Ej: A1B2C3D4"
                    maxlength="8"
                  >
                  <small class="text-muted">Ingrese el código alfanumérico enviado a su WhatsApp.</small>
                </div>

                <button @click="verificarIdentidad" class="btn btn-primary btn-block btn-sm mt-4 shadow">
                  INGRESAR
                </button>
              </div>

              <div v-else class="animate-in">
                <div class="alert alert-info py-2">
                  <small>Bienvenido(a): <strong>{{ empleadoData.nombre }}</strong></small>
                </div>

                <div class="form-group">
                  <label class="font-weight-bold">Contrato de Trabajo - Nombrada #{{ paramsUrl.idNombrada }}</label>
                  <div class="border rounded bg-white p-3 mb-3 text-justify shadow-sm" style="height: 280px; overflow-y: auto; font-size: 0.9rem;">
                    <p>Por medio de la presente, confirmo mi participación en la jornada laboral correspondiente a la nombrada indicada en el encabezado...</p>
                    <p>Declaro haber recibido la información necesaria sobre los riesgos y medidas preventivas del cargo: <strong>{{ empleadoData.cargo }}</strong>.</p>
                  </div>
                </div>

                <div class="form-group">
                  <label class="font-weight-bold">¿Acepta los términos del contrato?</label>
                  <select v-model="firma.acepta" class="form-control form-control-sm border-primary">
                    <option :value="null" disabled>Seleccione una respuesta</option>
                    <option :value="true">SÍ, ACEPTO Y FIRMO</option>
                    <option :value="false">NO, RECHAZO EL CONTRATO</option>
                  </select>
                </div>

                <button @click="confirmarAccion" :disabled="firma.acepta === null" class="btn btn-block btn-sm mt-4 font-weight-bold shadow"
                  :class="firma.acepta ? 'btn-success' : 'btn-danger'"
                >
                  {{ firma.acepta ? 'FIRMAR AHORA' : 'ENVIAR RECHAZO' }}
                </button>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-3">
            <small class="text-muted">ID Contrato: {{ paramsUrl.idContrato }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.portal-firma-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  overflow-y: auto;
}
.bg-primary { background-color: #004b93 !important; }
.animate-in { animation: fadeInUp 0.5s ease-out; }
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>