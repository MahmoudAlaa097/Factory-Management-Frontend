import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    layout?: 'app' | 'auth'
    requiresAuth?: boolean
    adminOnly?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    // ─── Auth ───────────────────────────────────────────────
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Auth/LoginView.vue'),
      meta: { title: 'Login', layout: 'auth' },
    },

    // ─── App ────────────────────────────────────────────────
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('@/views/Dashboard/DashboardView.vue'),
      meta: { title: 'Dashboard', layout: 'app', requiresAuth: true },
    },
    {
      path: '/maintenance-entry',
      name: 'MaintenanceEntry',
      component: () => import('@/views/Entry/MaintenanceEntryView.vue'),
      meta: { title: 'Maintenance Entry', layout: 'app', requiresAuth: true },
    },
    {
      path: '/machines',
      name: 'Machines',
      component: () => import('@/views/Machines/MachinesView.vue'),
      meta: { title: 'Machines', layout: 'app', requiresAuth: true },
    },
    {
      path: '/machines/:id',
      name: 'MachineDetail',
      component: () => import('@/views/Machines/MachineDetailView.vue'),
      meta: { title: 'Machine Detail', layout: 'app', requiresAuth: true },
    },
    {
      path: '/faults',
      name: 'Faults',
      component: () => import('@/views/Faults/FaultsView.vue'),
      meta: { title: 'Faults', layout: 'app', requiresAuth: true },
    },
    {
      path: '/technicians',
      name: 'Technicians',
      component: () => import('@/views/Technicians/TechniciansView.vue'),
      meta: { title: 'Technicians', layout: 'app', requiresAuth: true },
    },
    {
      path: '/inventory',
      name: 'Inventory',
      component: () => import('@/views/Inventory/InventoryView.vue'),
      meta: { title: 'Inventory', layout: 'app', requiresAuth: true },
    },
    {
      path: '/analysis',
      name: 'Analysis',
      component: () => import('@/views/Analysis/AnalysisView.vue'),
      meta: { title: 'Analysis', layout: 'app', requiresAuth: true },
    },
    {
      path: '/reports',
      name: 'Reports',
      component: () => import('@/views/Reports/ReportsView.vue'),
      meta: { title: 'Reports', layout: 'app', requiresAuth: true },
    },
    {
      path: '/notifications',
      name: 'Notifications',
      component: () => import('@/views/Notifications/NotificationsView.vue'),
      meta: { title: 'Notifications', layout: 'app', requiresAuth: true },
    },

    // ─── Admin only ─────────────────────────────────────────
    {
      path: '/audit-logs',
      name: 'AuditLogs',
      component: () => import('@/views/AuditLogs/AuditLogsView.vue'),
      meta: { title: 'Audit Logs', layout: 'app', requiresAuth: true, adminOnly: true },
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/Settings/SettingsView.vue'),
      meta: { title: 'Settings', layout: 'app', requiresAuth: true, adminOnly: true },
    },

    // ─── Errors ─────────────────────────────────────────────
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      component: () => import('@/views/Errors/FourZeroFour.vue'),
      meta: { title: '404' },
    },
  ],
})

// ─── Guards ───────────────────────────────────────────────────────────────────
router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()

  // Set page title
  document.title = to.meta.title
    ? `${to.meta.title} | FMS`
    : 'Factory Management System'

  // Authenticated user trying to access login → redirect to dashboard
  if (to.name === 'Login' && auth.isAuthenticated) {
    return next({ name: 'Dashboard' })
  }

  // Unauthenticated user trying to access protected route → redirect to login
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'Login' })
  }

  // Non-admin trying to access admin-only route → redirect to dashboard
  if (to.meta.adminOnly && !auth.isAdmin) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router
