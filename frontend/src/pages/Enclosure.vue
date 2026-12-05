<script lang="ts">
    import { type EnclosureAnimal, type EnclosureMeal } from '../types';
    import { getEnclosureById as fetchEnclosureById } from '@/services/enclosures';
    import { defineComponent } from "vue"

    export default defineComponent({
      data() {
          return {
              animals: [] as EnclosureAnimal[],
              mealsProgram: [] as EnclosureMeal[]
          }
      }, methods: {
          async getEnclosures() {
              const data = await fetchEnclosureById(String(this.$route.params.idAnimale))
              this.animals = data.animals
              this.mealsProgram = data.meals_program
          }
      }, mounted() {
          this.getEnclosures()
      }
  })
</script>

<template>
  <main class="enclosure-page">
    <RouterLink to="/enclosures" class="back-link">← Torna ai recinti</RouterLink>

    <h1>Dettaglio recinto</h1>

    <div class="enclosure-grid">
      <section class="card">
        <h2>Animali</h2>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Specie</th>
              <th>Peso</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="animal in animals" :key="animal.codice">
              <td>{{ animal.nome_animale }}</td>
              <td>{{ animal.specie }}</td>
              <td>{{ animal.peso }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="card">
        <h2>Orario dei pasti</h2>
        <table>
          <thead>
            <tr>
              <th>Pasti</th>
              <th v-for="(meal, index) in mealsProgram" :key="`${meal.nome_pasto}-${index}`">
                {{ meal.nome_pasto }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Orari</th>
              <td v-for="(meal, index) in mealsProgram" :key="`${meal.nome_pasto}-${index}`">
                <input type="time" :value="meal.orario" :aria-label="`Orario ${meal.nome_pasto}`" />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  </main>
</template>