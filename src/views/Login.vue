<script setup>
  import { reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { login } from '../api/usersApi';
  import { useUsuarioStore } from '@/stores/usuarioStore';

  const router = useRouter();
  const usuarioStore = useUsuarioStore();
  const loading = ref(false);
  const errorMessage = ref('');

  const form = reactive({
    nombreUsuario: '',
    passwordUsuario: ''
  });

  const handleLogin = async () => {
    loading.value = true;
    errorMessage.value = '';
    try {
      const data = await login(form.nombreUsuario, form.passwordUsuario);
      
      if (data.access_token && data.user) {
        usuarioStore.setUsuarioSesion(data.user, data.access_token);
        localStorage.setItem('idTipoRolUsuario', String(data.user.rol.idTipoRolUsuario));

        await router.push('/inicio');
      } else {
        errorMessage.value = 'Respuesta de servidor incompleta.';
      }
    } catch (error) {
      errorMessage.value = error.message;
    } finally {
      loading.value = false;
    }
  };
</script>

<template>
  <div class="login-wrapper">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-10 col-lg-8 card shadow-lg overflow-hidden border-0 p-0 rounded-lg">
          <div class="row no-gutters">
            
            <div class="col-md-6 p-5 bg-white">
              <div class="mb-4 text-center">
                <img src="/public/icons/1.png" alt="" width="130px">
                <h3 class="font-weight-bold">Bienvenido</h3>
              </div>
              
              <form @submit.prevent="handleLogin">
                <div class="form-group mb-3">
                  <label class="small font-weight-bold">Usuario</label>
                  <input v-model="form.nombreUsuario" type="text" class="form-control form-control-lg border-light bg-light" placeholder="Ej: admin123" required>
                </div>
                
                <div class="form-group mb-4">
                  <label class="small font-weight-bold">Contraseña</label>
                  <input v-model="form.passwordUsuario" type="password" class="form-control form-control-lg border-light bg-light" placeholder="••••••••" required>
                </div>

                <div v-if="errorMessage" class="alert alert-danger py-2 small border-0 mb-3">
                  {{ errorMessage }}
                </div>

                <button :disabled="loading" type="submit" class=" btn-oxxean-login btn-block btn-lg shadow-sm">
                  {{ loading ? 'Validando...' : 'Acceder' }}
                </button>
              </form>
            </div>

            <div class="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-primary text-white p-5 info-column">
              <div class="text-center">
                <h2 class="mb-3 font-weight-bold text-white">PUERTO OXXEAN</h2>
                <p class="mb-4">Conectamos el Sur Austral de Chile.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-wrapper {
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.2)), 
              url('/public/images/login-img.png');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.info-column {
  background: linear-gradient(135deg, #1D1C4D 0%, #1E6181 100%);
  position: relative;
}


.card {
  border-radius: 1rem !important;
}

.form-control {
  font-size: 0.95rem;
  border-radius: 0.5rem;
}
</style>