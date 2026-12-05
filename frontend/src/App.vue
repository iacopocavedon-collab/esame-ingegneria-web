<script setup lang="ts">
import { RouterView } from 'vue-router';
import AsideNav from './components/AsideNav.vue'

</script>

<template>
  <div class="layout app-layout">
    <AsideNav />
    <main class="content">
      <RouterView />
    </main>
  </div>
  
  <footer>
    <p>Esame Ingegneria dei Sistemi Web - Catellani Pietro - Iacopo Cavedon - 2026/2027</p>
  </footer>
</template>

