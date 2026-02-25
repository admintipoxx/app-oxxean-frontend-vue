import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/inicio',
    name: 'Inicio',
    component: () => import('../views/Inicio.vue'),
    meta: {requiresAuth: true, role: [1]} 
  },
  // Nombradas
  {
    path: '/crear-nombrada',
    name: 'CrearNombradas',
    component: () => import('../components/GestionPersonas/Nombradas/CrearNombradasView.vue'),
    meta: {requiresAuth: true, role: [1]}
  },
  {
    path: '/nombradas',
    name: 'Nombrada',
    component: () => import('../views/Nombradas.vue'),
    meta: {requiresAuth: true, role: [1]}
  },
  {
    path: '/nombradas/:idNombrada?',
    name: 'NombradaEmpleados',
    component: () => import('../views/Nombradas.vue')
  },
  {
    path: '/firmaNombrada/:idNombrada/:idEmpleado/:idContrato',
    name: 'FirmaNombrada',
    component: () => import('../views/FirmaContratoEventuales.vue'),
    meta: { hideLayout: true }
  },
  // Gestion de Personas
  {
    path: '/gestion-personas',
    name: 'GestionPersonas',
    component: () => import('../views/GestionPersonas.vue'),
    meta: {requiresAuth: true, roles: [1]}
  },
  {
    path: '/gestion-personas/nueva-ficha-empleado',
    name: 'NuevaFichaEmpleado',
    component: () => import('../components/GestionPersonas/EmpleadosEventuales/NuevaFichaEmpleado.vue'),
    meta: {requiresAuth: true, role: [1]}
  },
  {
    path: '/gestion-personas/actualizar-ficha-empleado/:idEmpleado',
    name: 'ActualizarFichaEmpleado',
    component: () => import('../components/GestionPersonas/EmpleadosEventuales/EditarFichaEmpleado.vue'),
    meta: { requiresAuth: true, role: [1]}
  },
  // Mantenedores Principales
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: () => import('../components/Configuraciones/Usuarios/UsuariosConfiguracion.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/roles',
    name: 'Roles',
    component: () => import('../components/Configuraciones/Roles/RolesConfiguracion.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  // Finanzas
  {
    path: '/bancos',
    name: 'Bancos',
    component: () => import('../components/Configuraciones/Bancos/BancoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-cuenta',
    name: 'TipoCuenta',
    component: () => import('../components/Configuraciones/Bancos/TipoCuentaView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-forma-pago',
    name: 'TipoFormaPago',
    component: () => import('../components/Configuraciones/Bancos/TipoFormaPagoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  // Prevision
  {
    path: '/tipo-regimen-previsional',
    name: 'TipoRegimenPrevisional',
    component: () => import('../components/Configuraciones/Prevision/TipoRegimenPrevisionalView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  }, 
  {
    path: '/tipo-fondo-cotizacion',
    name: 'TipoFondoCotizacion',
    component: () => import('../components/Configuraciones/Prevision/TipoFondoCotizacionView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  }, 
  {
    path: '/tipo-afc',
    name: 'TipoAfc',
    component: () => import('../components/Configuraciones/Prevision/TipoAfcView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  }, 
  {
    path: '/tipo-apv',
    name: 'TipoAPV',
    component: () => import('../components/Configuraciones/Prevision/TipoAPVView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  }, 
  {
    path: '/plan-previsional',
    name: 'PlanPrevisional',
    component: () => import('../components/Configuraciones/Prevision/PlanPrevisionalView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  // Organizacion
  {
    path: '/tipo-labor',
    name: 'TipoLabor',
    component: () => import('../components/Configuraciones/Organizacion/TipoLaborView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-recinto',
    name: 'TipoRecinto',
    component: () => import('../components/Configuraciones/Organizacion/TipoRecintoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-estado-sindicato',
    name: 'TipoEstadoSindicato',
    component: () => import('../components/Configuraciones/Organizacion/TipoEstadoSindicatoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-jornada',
    name: 'TipoJornada',
    component: () => import('../components/Configuraciones/Organizacion/TipoJornadaView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-contrato',
    name: 'TipoContrato',
    component: () => import('../components/Configuraciones/Organizacion/TipoContratoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-regimen-horario',
    name: 'TipoRegimenHorario',
    component: () => import('../components/Configuraciones/Organizacion/RegimenHorarioView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/locacion',
    name: 'Locacion',
    component: () => import('../components/Configuraciones/Organizacion/LocacionView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/clasificacion-ine',
    name: 'ClasificacionINE',
    component: () => import('../components/Configuraciones/Organizacion/ClasificacionINEView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/empresa',
    name: 'Empresa',
    component: () => import('../components/Configuraciones/Organizacion/EmpresaView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-periodo-pago',
    name: 'TipoPeriodoPago',
    component: () => import('../components/Configuraciones/Organizacion/TipoPeriodoPagoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tarifario',
    name: 'Tarifario',
    component: () => import('../components/Configuraciones/Organizacion/TarifarioView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  // Datos Empleados
  {
    path: '/tipo-documento',
    name: 'TipoDocumento',
    component: () => import('../components/Configuraciones/DatosEmpleados/TipoDocumentoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/estado-civil',
    name: 'EstadoCivil',
    component: () => import('../components/Configuraciones/DatosEmpleados/TipoEstadoCivilView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/tipo-sexo',
    name: 'TipoSexo',
    component: () => import('../components/Configuraciones/DatosEmpleados/TipoSexoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/estado-colaborador',
    name: 'EstadoColaborador',
    component: () => import('../components/Configuraciones/DatosEmpleados/TipoEstadoEmpleadoView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  // Otros
  {
    path: '/comuna',
    name: 'Comuna',
    component: () => import('../components/Configuraciones/Otros/ComunasView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/region',
    name: 'Region',
    component: () => import('../components/Configuraciones/Otros/RegionesView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },
  {
    path: '/pais',
    name: 'Pais',
    component: () => import('../components/Configuraciones/Otros/PaisesView.vue'),
    meta: { requiresAuth: true, rol: [1]}
  },

  {
    path: '/configuracion',
    name: 'Configuracion',
    component: () => import('../views/Configuraciones.vue'),
    meta: {requiresAuth: true, role: [1]}
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const rawRole = localStorage.getItem('idTipoRolUsuario')
  
  // Convertimos a número. Si es NaN o null, se queda en null.
  const userRole = rawRole ? Number(rawRole) : null

  // Protecciones básicas
  if (to.meta.requiresAuth && !token) return next({ name: 'login' })

  // Validación de Rol para el Administrador
  if (to.meta.role) {
    if (!to.meta.role.includes(userRole)) {
      alert(`Acceso denegado. Tu rol (${userRole}) no tiene permiso.`);
      return next({ name: 'login' })
    }
  }

  next()
})

export default router