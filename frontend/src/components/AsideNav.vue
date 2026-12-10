<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth';

export default defineComponent({
    data() {
        return {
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
                aria-controls="sidebar-navigation"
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
    </aside>
</template>