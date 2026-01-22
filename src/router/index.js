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
    meta: {requiresAuth: true, role: [1]} // Solo Admin (ID 1)
  },
  {
    path: '/nombradas',
    name: 'Nombradas',
    component: () => import('../views/Nombradas.vue'),
    meta: {requiresAuth: true, role: [1]}
  },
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