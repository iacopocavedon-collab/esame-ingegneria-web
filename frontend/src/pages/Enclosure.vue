<script lang="ts">
    import { type EnclosureAnimal, type EnclosureMeal } from '../types';
    import { getEnclosures as fetchEnclosures, getEnclosureById as fetchEnclosureById, addEnclosureMeal, updateEnclosureMeal, deleteEnclosureMeal, addEnclosureAnimal, updateEnclosureAnimal, deleteEnclosureAnimal } from '../services/enclosures';
    import { defineComponent } from "vue"

    export default defineComponent({
      data() {
          return {
              animals: [] as EnclosureAnimal[],
              mealsProgram: [] as EnclosureMeal[],
              enclosureName: '',
              enclosureNameError: '',
              newMeal: {
                nome: '',
                orario: ''
              },
              savingMeal: false,
              mealError: '',
              mealSuccess: '',
              updatingMealCode: null as number | null,
              deletingMealCode: null as number | null,
              newAnimal: {
                nome: '',
                specie: '',
                peso: null as number | null
              },
              savingAnimal: false,
              animalError: '',
              animalSuccess: '',
              updatingAnimalCode: null as number | null,
              deletingAnimalCode: null as number | null
          }
      }, methods: {
          async getEnclosures() {
              const enclosureCode = Number(this.$route.params.idAnimale)
              this.enclosureNameError = ''
              const [data, enclosures] = await Promise.all([
                  fetchEnclosureById(String(enclosureCode)),
                  fetchEnclosures().catch(() => {
                      this.enclosureNameError = 'Impossibile caricare il nome del recinto.'
                      return []
                  })
              ])
              this.animals = data.animals
              this.mealsProgram = data.meals_program
              this.enclosureName = enclosures.find((enclosure) => enclosure.codice === enclosureCode)?.nome ?? ''
              if (!this.enclosureName && !this.enclosureNameError)
                  this.enclosureNameError = 'Nome del recinto non trovato.'
          },
          async addMeal() {
              const codiceRecinto = Number(this.$route.params.idAnimale)

              if(!Number.isInteger(codiceRecinto) || codiceRecinto <= 0) {
                this.mealError = 'Codice recinto non valido'
                return
              }

              this.mealError = ''
              this.mealSuccess = ''
              this.savingMeal = true

              try {
                await addEnclosureMeal({
                  nome: this.newMeal.nome.trim(),
                  orario: this.newMeal.orario,
                  codice_recinto: codiceRecinto
                })

                this.newMeal = { nome: '', orario: '' }
                this.mealSuccess = 'Pasto aggiunto.'

                try {
                  await this.getEnclosures()
                } catch {
                  this.mealError = 'Pasto aggiunto, ma non è stato possibile aggiornare la vista.'
                }
              } catch {
                this.mealError = 'Impossibile aggiungere il pasto.'
              } finally {
                this.savingMeal = false
              }
          },
          async updateMeal(meal: EnclosureMeal) {
            if (this.updatingMealCode !== null || this.deletingMealCode !== null)
              return

            const nome = meal.nome_pasto.trim()
            if (!nome || !meal.orario) {
              this.mealError = 'Inserisci nome e orario del pasto'
              return
            }

            this.mealError = ''
            this.mealSuccess = ''
            this.updatingMealCode= meal.codice

            try {
              await updateEnclosureMeal({ codice: meal.codice, nome, orario: meal.orario })
              this.mealSuccess = 'Pasto aggiornato'

              try {
                await this.getEnclosures()
              } catch {
                this.mealError = 'Pasto aggiornato, ma non è stato possibile aggiornare la vista.'
              }
            } catch {
              this.mealError = 'Impossibile aggiornare il pasto.'
            } finally {
              this.updatingMealCode = null
            }
          },
          async deleteMeal(meal: EnclosureMeal) {
            if (this.updatingMealCode !== null || this.deletingMealCode !== null) return
            if (!window.confirm(`Eliminare il pasto "${meal.nome_pasto}"?`)) return

            this.mealError = ''
            this.mealSuccess = ''
            this.deletingMealCode = meal.codice

            try {
                await deleteEnclosureMeal(meal.codice)
                this.mealSuccess = 'Pasto eliminato.'

                try {
                    await this.getEnclosures()
                } catch {
                    this.mealError = 'Pasto eliminato, ma non è stato possibile aggiornare la vista.'
                }
            } catch {
                this.mealError = 'Impossibile eliminare il pasto.'
            } finally {
                this.deletingMealCode = null
            }
          },
          async addAnimal() {
            const recintoCodice = Number(this.$route.params.idAnimale)
            const nome = this.newAnimal.nome.trim()
            const specie = this.newAnimal.specie.trim()
            const peso = this.newAnimal.peso

            this.animalError = ''
            this.animalSuccess = ''

            if (!Number.isInteger(recintoCodice) || recintoCodice <= 0) {
                this.animalError = 'Codice recinto non valido.'
                return
            }
            if (!nome || !specie || peso === null || !Number.isFinite(peso) || peso < 0) {
                this.animalError = 'Inserisci nome, specie e un peso valido.'
                return
            }

            this.savingAnimal = true
            try {
                await addEnclosureAnimal({ nome, specie, peso, recinto_codice: recintoCodice })
                this.newAnimal = { nome: '', specie: '', peso: null }
                this.animalSuccess = 'Animale aggiunto.'

                try {
                    await this.getEnclosures()
                } catch {
                    this.animalError = 'Animale aggiunto, ma non è stato possibile aggiornare la vista.'
                }
            } catch {
                this.animalError = 'Impossibile aggiungere l’animale.'
            } finally {
                this.savingAnimal = false
            }
          },
          async updateAnimal(animal: EnclosureAnimal) {
            if (
                this.savingAnimal ||
                this.updatingAnimalCode !== null ||
                this.deletingAnimalCode !== null
            ) return

            const codiceAnimale = animal.codice_animale
            const nome = animal.nome_animale?.trim()
            const specie = animal.specie?.trim()
            const peso = animal.peso

            if (
                codiceAnimale === null ||
                !nome ||
                !specie ||
                peso === null ||
                !Number.isFinite(peso) ||
                peso < 0
            ) {
                this.animalError = 'I dati dell’animale non sono completi o validi.'
                return
            }

            this.animalError = ''
            this.animalSuccess = ''
            this.updatingAnimalCode = codiceAnimale

            try {
                await updateEnclosureAnimal({
                    codice: codiceAnimale,
                    nome,
                    specie,
                    peso,
                    recinto_codice: animal.codice,
                })
                this.animalSuccess = 'Animale aggiornato.'

                try {
                    await this.getEnclosures()
                } catch {
                    this.animalError = 'Animale aggiornato, ma non è stato possibile aggiornare la vista.'
                }
            } catch {
                this.animalError = 'Impossibile aggiornare l’animale.'
            } finally {
                this.updatingAnimalCode = null
            }
          },
          async deleteAnimal(animal: EnclosureAnimal) {
            if (
                this.savingAnimal ||
                this.updatingAnimalCode !== null ||
                this.deletingAnimalCode !== null
            ) return

            const codiceAnimale = animal.codice_animale
            if (codiceAnimale === null) {
                this.animalError = 'Non è possibile eliminare questo animale: codice mancante.'
                return
            }

            const nome = animal.nome_animale ?? 'questo animale'
            if (!window.confirm(`Eliminare ${nome}?`)) return

            this.animalError = ''
            this.animalSuccess = ''
            this.deletingAnimalCode = codiceAnimale

            try {
                await deleteEnclosureAnimal(codiceAnimale)
                this.animalSuccess = 'Animale eliminato.'

                try {
                    await this.getEnclosures()
                } catch {
                    this.animalError = 'Animale eliminato, ma non è stato possibile aggiornare la vista.'
                }
            } catch {
                this.animalError = 'Impossibile eliminare l’animale.'
            } finally {
                this.deletingAnimalCode = null
            }
          }
      }, mounted() {
          this.getEnclosures()
      }
  })
</script>

<template>
  <div class="enclosure-page">
    <header class="enclosure-page__header">
      <h1>Recinto <span v-if="enclosureName"> {{ enclosureName }}</span></h1>
    </header>
    <p v-if="enclosureNameError" class="status-msg error" role="alert">{{ enclosureNameError }}</p>

    <div class="enclosure-grid">
      <section class="card">
        <h2>{{ enclosureName || 'Animali' }}</h2>
        <div class="table-scroll">
          <table class="animal-table mobile-card-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Specie</th>
                <th>Peso</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="animal in animals" :key="animal.codice_animale ?? animal.codice">
                <td>
                  <span class="mobile-cell-label">Nome</span>
                  <input v-model="animal.nome_animale" aria-label="Nome animale"
                    :disabled="animal.codice_animale === null || savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null" />
                </td>
                <td>
                  <span class="mobile-cell-label">Specie</span>
                  <input v-model="animal.specie" aria-label="Specie animale"
                    :disabled="animal.codice_animale === null || savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null" />
                </td>
                <td>
                  <span class="mobile-cell-label">Peso</span>
                  <input v-model.number="animal.peso" type="number" min="0" step="any" aria-label="Peso animale"
                    :disabled="animal.codice_animale === null || savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null" />
                </td>
                <td class="mobile-card-table__actions">
                  <span class="mobile-cell-label">Azioni</span>
                  <div class="action-button-group animal-actions">
                    <button class="action-button" type="button" @click="updateAnimal(animal)"
                      :disabled="animal.codice_animale === null || savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null">
                      {{ updatingAnimalCode === animal.codice_animale ? 'Salvataggio...' : 'Salva' }}
                    </button>
                    <button class="action-button action-button--danger" type="button" @click="deleteAnimal(animal)"
                      :disabled="animal.codice_animale === null || savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null">
                      {{ deletingAnimalCode === animal.codice_animale ? 'Eliminazione...' : 'Elimina' }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <form class="action-form" @submit.prevent="addAnimal">
          <label>
            Nome
            <input v-model="newAnimal.nome" required />
          </label>

          <label>
            Specie
            <input v-model="newAnimal.specie" required />
          </label>

          <label>
            Peso
            <input v-model.number="newAnimal.peso" type="number" min="0" step="any" required />
          </label>

          <button
            class="action-button"
            type="submit"
            :disabled="savingAnimal || updatingAnimalCode !== null || deletingAnimalCode !== null"
          >
            {{ savingAnimal ? 'Aggiunta...' : 'Aggiungi animale' }}
          </button>

          <p v-if="animalError" role="alert">{{ animalError }}</p>
          <p v-if="animalSuccess" role="status">{{ animalSuccess }}</p>
        </form>
      </section>

      <section class="card">
        <h2>Orario dei pasti</h2>
        <div class="table-scroll">
          <table class="meal-schedule">
            <thead>
              <tr>
                <th>Pasti</th>
                <th v-for="meal in mealsProgram" :key="meal.codice">
                  <input
                    v-model="meal.nome_pasto"
                    class="meal-name-input"
                    aria-label="Nome del pasto"
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Orari</th>
                <td v-for="meal in mealsProgram" :key="meal.codice">
                  <span class="mobile-cell-label">{{ meal.nome_pasto || 'Pasto' }}</span>
                  <input
                    v-model="meal.orario"
                    type="time"
                    class="meal-time-input"
                    :aria-label="`Orario ${meal.nome_pasto}`"
                  />
                  <div class="action-button-group">
                    <button
                      class="action-button"
                      type="button"
                      @click="updateMeal(meal)"
                      :disabled="updatingMealCode !== null || deletingMealCode !== null"
                    >
                      {{ updatingMealCode === meal.codice ? 'Salvataggio...' : 'Salva' }}
                    </button>
                    <button
                      class="action-button action-button--danger"
                      type="button"
                      @click="deleteMeal(meal)"
                      :disabled="updatingMealCode !== null || deletingMealCode !== null"
                    >
                      {{ deletingMealCode === meal.codice ? 'Eliminazione...' : 'Elimina' }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <form class="action-form" @submit.prevent="addMeal">
          <label>
            Nome del pasto
            <input v-model="newMeal.nome" required />
          </label>

          <label>
            Orario
            <input v-model="newMeal.orario" type="time" required />
          </label>

          <button class="action-button" type="submit" :disabled="savingMeal">
            {{ savingMeal ? 'Aggiunta...' : 'Aggiungi pasto' }}
          </button>

          <p v-if="mealError" role="alert">{{ mealError }}</p>
          <p v-if="mealSuccess" role="status">{{ mealSuccess }}</p>
        </form>
      </section>
    </div>
  </div>
</template>