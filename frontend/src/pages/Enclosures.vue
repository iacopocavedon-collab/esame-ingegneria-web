<script lang="ts">
  import AsideNav from '../components/AsideNav.vue';
  import { type Enclosures } from '../types';
  import axios from 'axios';
  import { defineComponent } from "vue"

  export default defineComponent({
      data() {
          return {
              enclosures: [] as Enclosures[]
          }
      }, methods: {
          getEnclosures() {
              axios.get("/api/enclosures")
              .then(response => this.enclosures = response.data)
          }
      }, mounted() {
          this.getEnclosures()
      }
  })
</script>

<template>
  <div class="layout">
    <AsideNav />
    <router-view />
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

<style scoped>
.treemap {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: 2fr 1fr 1fr;
  grid-template-areas:
    "elefanti giraffe    giraffe"
    "elefanti scimmie    zebre"
    "elefanti scimmie    tartarughe";
  gap: 12px;
  height: 500px;
}

.box {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  color: white;
}

.elefanti {
  grid-area: elefanti;
  background-color: #263214;
}

.giraffe {
  grid-area: giraffe;
  background-color: #A65E18;
}

.scimmie {
  grid-area: scimmie;
  background-color: #52602D;
}

.zebre {
  grid-area: zebre;
  background-color: #2D381C;
}

.tartarughe {
  grid-area: tartarughe;
  background-color: #E2BD59;
  color: #263214;
}
</style>