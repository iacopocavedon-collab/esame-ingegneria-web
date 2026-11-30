import { createApp } from 'vue'
import App from './App.vue'

import { createRouter, createWebHistory } from 'vue-router'
import Login from './pages/Login.vue'
import Enclosure from './pages/Enclosure.vue'
import Enclosures from './pages/Enclosures.vue'
import Profile from './pages/Profile.vue'
import Dispencer from './pages/Dispencer.vue'
import Dispencers from './pages/Dispencers.vue'
import Planning from './pages/Planning.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/login", component: Login }, 
    {path: "/enclosures", component: Enclosures},
    {path: "/enclosures/:idAnimale", component: Enclosure},
    {path: "/dispencers/", component: Dispencers},
    {path: "/dispencers/:idDispencer", component: Dispencer},
    {path: "/planning", component: Planning},
    {path: "/profile", component: Profile},
  ],
})


const app = createApp(App)

app.use(router)

app.mount('#app')
