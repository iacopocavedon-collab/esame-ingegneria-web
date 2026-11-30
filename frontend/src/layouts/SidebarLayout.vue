<script setup lang="ts">
import AsideNav from '../components/AsideNav.vue'
</script>

<template>
  <div class="layout">
    <AsideNav />
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>
