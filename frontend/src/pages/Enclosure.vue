<script lang="ts">
    import { type EnclosureAnimal, type EnclosureMeal } from '../types';
    import axios from 'axios';
    import { defineComponent } from "vue"

    export default defineComponent({
      data() {
          return {
              animals: [] as EnclosureAnimal[],
              mealsProgram: [] as EnclosureMeal[]
          }
      }, methods: {
          getEnclosures() {
              axios.get("/api/enclosures/" + this.$route.params.idAnimale)
              .then(response => {
                  this.animals = response.data.animals
                  this.mealsProgram = response.data.meals_program
              })
          }
      }, mounted() {
          this.getEnclosures()
      }
  })
</script>

<template>
  <div>
    <RouterLink to="/enclosures">← Torna ai recinti</RouterLink>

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
        <tr v-for="animal in animals">
          <td>{{ animal.nome_animale }}</td>
          <td>{{ animal.specie }}</td>
          <td>{{ animal.peso }}</td>
        </tr>
      </tbody>
    </table>

    <h2>Orario dei pasti</h2>
    <table>
      <tbody>
        <tr>
          <th>Pasti</th>
          <td v-for="meal in mealsProgram">
            {{ meal.nome_pasto }}
          </td>
        </tr>
        <tr>
          <th>Orario</th>
          <td v-for="meal in mealsProgram">
            <input type="time" id="orario" :value="meal.orario" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>