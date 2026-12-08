<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth';

export default defineComponent({
    data() {
        return {
            logoutError: '',
            loggingOut: false,
            menuOpen: false
        }
    },
    setup() {
        const auth = useAuthStore()
        return { auth }
    },
    methods: {
        closeMenu() {
            this.menuOpen = false
        },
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
        <div class="sidebar-header">
            <div class="profile">
                <RouterLink to="/profile" @click="closeMenu">
                    {{ auth.user?.username ?? 'Utente' }}
                </RouterLink>
            </div>
            <button
                type="button"
                class="sidebar-menu-toggle"
                aria-controls="sidebar-navigation sidebar-actions"
                :aria-expanded="menuOpen"
                :aria-label="menuOpen ? 'Chiudi il menu di navigazione' : 'Apri il menu di navigazione'"
                @click="menuOpen = !menuOpen"
            >
                <span aria-hidden="true">{{ menuOpen ? '×' : '☰' }}</span>
                {{ menuOpen ? 'Chiudi' : 'Menu' }}
            </button>
        </div>
        <nav id="sidebar-navigation" :class="{ 'is-collapsed': !menuOpen }">
            <RouterLink to="/enclosures" @click="closeMenu">
                Recinti
            </RouterLink>
            <RouterLink to="/dispencers" @click="closeMenu">
                Distributori
            </RouterLink>
            <RouterLink to="/planning" @click="closeMenu">
                Programmazione
            </RouterLink>
            <RouterLink v-if="auth.user?.ruolo === 'amministratore'" to="/users" @click="closeMenu">
                Gestione utenti
            </RouterLink>
        </nav>
        <div id="sidebar-actions" class="sidebar-actions" :class="{ 'is-collapsed': !menuOpen }">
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