<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import AsideNav from './components/AsideNav.vue'

const route = useRoute()
</script>

<template>
  <div
    class="app-shell"
    :class="{
      'app-shell--login': route.path === '/login',
      'app-shell--home': route.path === '/'
    }"
  >
    <div
      class="layout app-layout"
      :class="{ 'app-layout--with-sidebar': !route.meta.hideSidebar }"
    >
      <AsideNav v-if="!route.meta.hideSidebar" />
      <main
        class="content"
        :class="{
          'content--login': route.path === '/login',
          'content--home': route.path === '/'
        }"
      >
        <RouterView />
      </main>
    </div>

    <footer
      :class="{
        'footer--login': route.path === '/login',
        'footer--with-sidebar': !route.meta.hideSidebar
      }"
    >
      <p>Esame Ingegneria dei Sistemi Web - Catellani Pietro - Iacopo Cavedon - 2026/2027</p>
    </footer>
  </div>
</template>

