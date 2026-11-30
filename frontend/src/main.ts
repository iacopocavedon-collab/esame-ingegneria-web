import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import Login from './pages/Login.vue'
import Enclosure from './pages/Enclosure.vue'
import Enclosures from './pages/Enclosures.vue'
import Profile from './pages/Profile.vue'
import Dispencer from './pages/Dispencer.vue'
import Dispencers from './pages/Dispencers.vue'
import Planning from './pages/Planning.vue'
import SidebarLayout from './layouts/SidebarLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home },
    { path: "/login", component: Login },
    { path: "/enclosures/:idAnimale", component: Enclosure },
    { path: "/dispencers/:idDispencer", component: Dispencer },
    {
      path: "/",
      component: SidebarLayout,
      children: [
        { path: "enclosures", component: Enclosures },
        { path: "dispencers", component: Dispencers },
        { path: "planning", component: Planning },
        { path: "profile", component: Profile },
      ],
    },
  ],
})


const app = createApp(App)

app.use(router)

app.mount('#app')
