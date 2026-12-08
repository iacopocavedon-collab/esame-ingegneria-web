<script lang="ts">
  import { type Enclosures } from '../types';
  import { getEnclosures as fetchEnclosures } from '@/services/enclosures.ts';
  import { defineComponent } from "vue"

  export default defineComponent({
      data() {
          return {
              enclosures: [] as Enclosures[]
          }
      }, methods: {
          async getEnclosures() {
              const data = await fetchEnclosures()
              this.enclosures = data
          }
      }, mounted() {
          this.getEnclosures()
      }
  })
</script>

<template>
  <div class="enclosures-page">
    <h1>Recinti</h1>
    <div class="treemap">
      <RouterLink
        v-for="enclosure in enclosures"
        :key="enclosure.codice"
        :to="'/enclosures/' + enclosure.codice"
        class="box"
        :class="enclosure.nome.toLowerCase()"
      >
        <div>{{ enclosure.nome }}</div>
      </RouterLink>
    </div>
  </div>
</template>
