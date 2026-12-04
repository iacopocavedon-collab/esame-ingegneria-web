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
import axios from 'axios'
import './style.css'


export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home },
    { path: "/login", component: Login },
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
      ],
    },
  ],
})

router.beforeEach(async (to) =>{
    if(!to.meta.requiresAuth)
        return true

    const auth = useAuthStore();
    if( auth.user )
      return true

    try{
      await auth.fetchMe()
      return true
    } catch (error) {
      if(axios.isAxiosError(error) && error.response?.status === 401){
        auth.clearSession()
        return { path: '/login', query: { redirect: to.fullPath } }
      }
      throw error
    }
})