<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>

<template>
  <h1>Benvenuto in UniSafari</h1>
  <p>
    spiegazione progetto
  </p>
  <RouterLink :to="'/login'">
    <button type="button">ACCEDI</button>
  </RouterLink>
  
  <footer>
    <p>Esame Ingegneria dei Sistemi Web - Catellani Pietro - Iacopo Cavedon - 2026/2027</p>
  </footer>
</template>

<style scoped></style>
