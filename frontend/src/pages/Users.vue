<script lang="ts">
import axios from 'axios'
import { defineComponent } from 'vue'
import { mapStores } from 'pinia'
import { getUsers, createUser, updateUserRole, deleteUser } from '../services/user'
import type { CreateManagedUser, ManageUser, UserRole } from '../types'
import { useAuthStore } from '../stores/auth'

type NewUserForm = Omit<CreateManagedUser, 'ruolo'> & { ruolo: UserRole | '' }

function isUserRole(value: string): value is UserRole {
    return value === 'guardiano' ||
        value === 'tecnico' ||
        value === 'amministratore' ||
        value === 'veterinario'
}

export default defineComponent({
    data() {
        return {
            users: [] as ManageUser[],
            loading: true,
            errorMessage: '',

            newUser: {
                email: '',
                username: '',
                nome: '',
                cognome: '',
                telefono: '',
                password: '',
                ruolo: '',
            } as NewUserForm,
            creatingUser: false,
            createError: '',
            createSuccess: '',

            updatingEmail: '',
            roleUpdateError: '',

            deletingEmail: '',
            deleteError: '',
            deleteSuccess: '',
        }
    },
    computed: {
        ...mapStores(useAuthStore),
    },
    methods: {
        async loadUsers() {
            try {
                this.users = await getUsers()
                this.errorMessage = ''
            } catch (error) {
                this.errorMessage =
                    axios.isAxiosError(error) && error.response?.status === 403
                        ? 'Solo un amministratore può gestire gli utenti.'
                        : 'Impossibile caricare gli utenti.'
            } finally {
                this.loading = false
            }
        },
        async submitNewUser() {
            this.createError = ''
            this.createSuccess = ''
            const ruolo = this.newUser.ruolo
            if (!isUserRole(ruolo)) {
                this.createError = 'Seleziona un ruolo.'
                return
            }

            this.creatingUser = true

            try {
                await createUser({ ...this.newUser, ruolo })

                this.newUser = {
                    email: '',
                    username: '',
                    nome: '',
                    cognome: '',
                    telefono: '',
                    password: '',
                    ruolo: '',
                }

                try {
                    this.users = await getUsers()
                    this.createSuccess = 'Utente creato.'
                } catch {
                    this.createSuccess = 'Utente creato, ma non è stato possibile aggiornare la lista.'
                }
            } catch (error) {
                if (axios.isAxiosError(error) && error.response?.status === 409) {
                    this.createError = 'Email o username già in uso.'
                } else if (axios.isAxiosError(error) && error.response?.status === 403) {
                    this.createError = 'Solo un amministratore può creare un utente.'
                } else {
                    this.createError = "Impossibile creare l'utente."
                }
            } finally {
                this.creatingUser = false
            }
        },
        async changeUserRole(user: ManageUser, event: Event) {
            const select = event.target
            if (!(select instanceof HTMLSelectElement)) return

            const previousRole = user.ruolo
            const newRole = select.value
            if (!isUserRole(newRole) || newRole === previousRole) return

            this.roleUpdateError = ''
            this.updatingEmail = user.email

            try {
                await updateUserRole(user.email, newRole)
                user.ruolo = newRole
            } catch {
                select.value = previousRole
                this.roleUpdateError = 'Impossibile aggiornare il ruolo.'
            } finally {
                this.updatingEmail = ''
            }
        },
        async removeUser(user: ManageUser) {
            if (user.email === this.authStore.user?.email || this.deletingEmail) return
            if (!window.confirm(`Vuoi eliminare l’utente ${user.username}?`)) return

            this.deleteError = ''
            this.deleteSuccess = ''
            this.deletingEmail = user.email

            try {
                await deleteUser(user.email)
                this.users = this.users.filter((item) => item.email !== user.email)
                this.deleteSuccess = `Utente ${user.username} eliminato.`
            } catch (error) {
                if (axios.isAxiosError(error) && error.response?.status === 409) {
                    this.deleteError = 'Impossibile eliminare l’utente: è associato ad altre attività o dati.'
                } else {
                    this.deleteError = 'Impossibile eliminare l’utente.'
                }
            } finally {
                this.deletingEmail = ''
            }
        },
    },
    mounted() {
        this.loadUsers()
    },
})
</script>

<template>
  <main>
    <h1>Gestione utenti</h1>
    <details class="user-form-panel">
      <summary>Nuovo utente</summary>
      <form class="action-form" @submit.prevent="submitNewUser">
        <label>
          Email
          <input v-model="newUser.email" type="email" required />
        </label>

        <label>
          Username
          <input v-model="newUser.username" required />
        </label>

        <label>
          Nome
          <input v-model="newUser.nome" required />
        </label>

        <label>
          Cognome
          <input v-model="newUser.cognome" required />
        </label>

        <label>
          Telefono
          <input v-model="newUser.telefono" type="tel" />
        </label>

        <label>
          Password iniziale
          <input v-model="newUser.password" type="password" required />
        </label>

        <label>
          Ruolo
          <select v-model="newUser.ruolo" required>
            <option disabled value="">Seleziona un ruolo</option>
            <option value="guardiano">Guardiano</option>
            <option value="tecnico">Tecnico</option>
            <option value="amministratore">Amministratore</option>
            <option value="veterinario">Veterinario</option>
          </select>
        </label>

        <button class="action-button" type="submit" :disabled="creatingUser">
          {{ creatingUser ? 'Creazione...' : 'Crea utente' }}
        </button>

        <p v-if="createError" role="alert">{{ createError }}</p>
        <p v-if="createSuccess" role="status">{{ createSuccess }}</p>
      </form>
    </details>

    <p v-if="loading">Caricamento utenti...</p>
    <p v-else-if="errorMessage" role="alert">{{ errorMessage }}</p>
    
    <div v-else-if="users.length" class="table-scroll">
      <table class="users-table mobile-card-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Username</th>
            <th>Email</th>
            <th>Telefono</th>
            <th>Ruolo</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.email">
            <td>
              <span class="mobile-cell-label">Nome</span>
              {{ user.nome }} {{ user.cognome }}
            </td>
            <td>
              <span class="mobile-cell-label">Username</span>
              {{ user.username }}
            </td>
            <td>
              <span class="mobile-cell-label">Email</span>
              {{ user.email }}
            </td>
            <td>
              <span class="mobile-cell-label">Telefono</span>
              {{ user.telefono ?? '—' }}
            </td>
            <td>
                <span class="mobile-cell-label">Ruolo</span>
                <select
                    :value="user.ruolo"
                    :disabled="user.email === authStore.user?.email || updatingEmail === user.email"
                    :aria-label="`Ruolo di ${user.username}`"
                    @change="changeUserRole(user, $event)"
                >
                    <option value="guardiano">Guardiano</option>
                    <option value="tecnico">Tecnico</option>
                    <option value="amministratore">Amministratore</option>
                    <option value="veterinario">Veterinario</option>
                </select>
                <small v-if="user.email === authStore.user?.email">Il tuo ruolo non è modificabile</small>
            </td>
            <td class="mobile-card-table__actions">
                <span class="mobile-cell-label">Azioni</span>
                <button
                    class="action-button action-button--danger"
                    type="button"
                    :disabled="
                    user.email === authStore.user?.email ||
                    deletingEmail === user.email ||
                    updatingEmail === user.email
                    "
                    @click="removeUser(user)"
                >
                    {{ deletingEmail === user.email ? 'Eliminazione...' : 'Elimina' }}
                </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-else>Nessun utente trovato.</p>
    <p v-if="deleteError" role="alert">{{ deleteError }}</p>
    <p v-if="deleteSuccess" role="status">{{ deleteSuccess }}</p>
    <p v-if="roleUpdateError" role="alert">{{ roleUpdateError }}</p>
  </main>
</template>