import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { router } from './router/index.ts'
import { http } from './services/http.ts'
import { useAuthStore } from './stores/auth.ts'

import axios from 'axios'
import App from './App.vue'
import './style.css'



const app = createApp(App)

const pinia = createPinia()
app.use(pinia)

http.interceptors.response.use(
    (response) => response,
    async (error) => {
        const isWrongCurrentPassword =
            axios.isAxiosError(error) &&
            error.config?.url?.endsWith('/api/user/me/security') &&
            error.response?.status === 401 &&
            error.response.data?.error === 'Password attuale non corretta'

        if(axios.isAxiosError(error) && error.response?.status === 401 && !error.config?.url?.endsWith('/api/auth/login') && !isWrongCurrentPassword) {
            const requestUrl = error.config?.url
            useAuthStore(pinia).clearSession()

            if (!requestUrl?.endsWith('/api/auth/me') && router.currentRoute.value.path !== '/login'){
                await router.replace('/login')
            }
        }
        
        return Promise.reject(error)
    }
)

app.use(router)

app.mount('#app')
