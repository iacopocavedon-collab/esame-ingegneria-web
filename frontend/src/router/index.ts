import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Enclosure from '../pages/Enclosure.vue'
import Enclosures from '../pages/Enclosures.vue'
import Profile from '../pages/Profile.vue'
import Dispencer from '../pages/Dispencer.vue'
import Dispencers from '../pages/Dispencers.vue'
import Planning from '../pages/Planning.vue'
import SidebarLayout from '../layouts/SidebarLayout.vue'
import { useAuthStore } from '../stores/auth.ts'
import type { UserRole } from '../types.ts'
import Users from '../pages/Users.vue'
import axios from 'axios'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    requiresRole?: UserRole
    hideSidebar?: boolean
  }
}


export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home, meta: { hideSidebar: true } },
    { path: "/login", component: Login, meta: { hideSidebar: true } },
    { path: "/enclosures/:idAnimale", component: Enclosure, meta: { requiresAuth: true } },
    { path: "/dispencers/:idDispencer", component: Dispencer, meta: { requiresAuth: true } },
    {
      path: "/",
      component: SidebarLayout,
      meta: { requiresAuth: true },
      children: [
        { path: "enclosures", component: Enclosures },
        { path: "dispencers", component: Dispencers },
        { path: "planning", component: Planning },
        { path: "profile", component: Profile },
        { path: 'users', component: Users, meta: { requiresRole: 'amministratore' }}
      ],
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.user) {
    try {
      await auth.fetchMe()
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        auth.clearSession()
        return { path: '/login', query: { redirect: to.fullPath } }
      }
      throw error
    }
  }

  if (to.meta.requiresRole && auth.user?.ruolo !== to.meta.requiresRole) {
    return { path: '/enclosures' }
  }

  return true
})