<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth';

export default defineComponent({
    data() {
        return {
            logoutError: '',
            loggingOut: false
        }
    },
    setup() {
        const auth = useAuthStore()
        return { auth }
    },
    methods: {
        async logout() {
            if (this.loggingOut) return

            this.loggingOut = true
            this.logoutError = ''

            try {
                await this.auth.logout()
            } catch {
                this.logoutError = 'Logout non completato dal server; sessione locale chiusa.'
            } finally {
                this.loggingOut = false
                await this.$router.replace('/login')
            }
        }
    }
})
</script>

<template>
    <aside class="sidebar">
        <div class="profile">
            <RouterLink to="/profile">
                {{ auth.user?.username ?? 'Utente' }}
            </RouterLink>
        </div>
        <nav>
            <RouterLink to="/enclosures">
                Recinti
            </RouterLink>
            <RouterLink to="/dispencers">
                Distributori
            </RouterLink>
            <RouterLink to="/planning">
                Programmazione
            </RouterLink>
            <RouterLink v-if="auth.user?.ruolo === 'amministratore'" to="/users">
                Gestione utenti
            </RouterLink>
        </nav>
        <div class="sidebar-actions">
            <p v-if="logoutError" class="logout-error" role="alert">{{ logoutError }}</p>
            <button
                v-if="auth.user"
                type="button"
                class="logout-btn"
                :disabled="loggingOut"
                @click="logout"
            >
                {{ loggingOut ? 'Uscita...' : 'Logout' }}
            </button>
        </div>
    </aside>
</template>