<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
    data() {
        return {
            nomeUtente: 'Nome Utente'
        }
    }
})
</script>

<template>
    <aside class="sidebar">
        <div class="profile">
            <RouterLink to="/profile">
                {{ nomeUtente }}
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
        </nav>
    </aside>
</template>