<script setup lang="ts"> //serve a esporre automaticamente le variabili a vue
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''

  try {
    await auth.login({
      email: email.value,
      password: password.value
    })

    await router.replace('/enclosures')
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      errorMessage.value = 'Email o password non corretti'
    } else {
      errorMessage.value = 'Impossibile effettuare il login'
    }
  }
}

onMounted(async () => {
  try {
    await auth.fetchMe()
    await router.replace('/enclosures')
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return // Nessuna sessione attiva: resta sul login
    }

    errorMessage.value = 'Impossibile verificare la sessione'
  }
})
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <h2>Login</h2>
      <form @submit.prevent="handleLogin">
        <ul>
          <li>
            <label for="email">Email:</label>
            <input v-model="email" type="email" id="email" name="email" required />
          </li>
          <li>
            <label for="password">Password:</label>
            <input v-model="password" type="password" id="password" name="password" required />
          </li>
          <li>
            <input type="submit" value="Invia" />
          </li>
        </ul>
        <p v-if="errorMessage">{{ errorMessage }}</p>
      </form>
    </section>
  </main>
</template>
