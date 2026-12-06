<script setup lang="ts">
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { getMyProfile, updateMyProfile, getMySecurity, updateMySecurity, getMyNotifications, updateMyNotifications, updateMyPassword } from '@/services/user'
import { type UserSecuritySettings, type UserProfile, type UserNotificationSettings } from '@/types'

const profile = ref<UserProfile | null>(null)
const errorMessage = ref('')
const saveError = ref('')
const saveSuccess = ref('')
const saving = ref(false)

const securitySettings = ref<UserSecuritySettings | null>(null)
const securityError = ref('')
const savingSecurity = ref(false)

const notifications = ref<UserNotificationSettings | null>(null)
const notificationsError = ref('')
const notificationsSaveError = ref('')
const notificationsSuccess = ref('')
const savingNotifications = ref(false)

const oldPassword = ref('')
const newPassword = ref('')
const passwordError = ref('')
const passwordSuccess = ref('')
const savingPassword = ref(false)
const activeTab = ref<'information' | 'security' | 'notifications'>('information')

onMounted(async () => {
    try {
        profile.value = await getMyProfile()
    } catch {
        errorMessage.value = 'Impossibile caricare il profilo.'
    }

    try {
        securitySettings.value = await getMySecurity()
    } catch {
        securityError.value = 'Impossibile caricare le impostazioni di sicurezza.'
    }

    try {
        notifications.value = await getMyNotifications()
    } catch {
        notificationsError.value = 'Impossibile caricare le preferenze di notifica.'
    }
})

async function saveProfile() {
    if(!profile.value) 
        return

    saveError.value = ''
    saveSuccess.value = ''
    saving.value = true

    try {
        await updateMyProfile({
            nome: profile.value.nome,
            cognome: profile.value.cognome,
            telefono: profile.value.telefono
        })
        saveSuccess.value = 'Profilo aggiornato.'
    } catch {
        saveError.value = 'Impossibile aggiornare il profilo.'
    } finally {
        saving.value = false
    }
}

async function toggleTwoFactor(){
    if(!securitySettings.value || savingSecurity.value)
        return

    const nextValue = !securitySettings.value.two_factor_attivo
    savingSecurity.value = true
    securityError.value = ''

    try {
        await updateMySecurity(nextValue)
        securitySettings.value.two_factor_attivo = nextValue
    } catch {
        securityError.value = "Impossibile aggiornare le impostazioni di sicurezza."
    } finally {
        savingSecurity.value = false
    }
}

async function saveNotifications() {
    if(!notifications.value || savingNotifications.value)
        return

    notificationsSaveError.value = ''
    notificationsSuccess.value = ''
    savingNotifications.value = true

    try {
        await updateMyNotifications({ ...notifications.value })
        notificationsSuccess.value = 'Preferenze aggiornate.'
    } catch {
        notificationsSaveError.value = 'Impossibile aggiornare le preferenze di notifica.'
    } finally {
        savingNotifications.value = false
    }
}

async function changePassword() {
    passwordError.value = ''
    passwordSuccess.value = ''
    savingPassword.value = true

    try {
        await updateMyPassword(oldPassword.value, newPassword.value)
        oldPassword.value = ''
        newPassword.value = ''
        passwordSuccess.value = 'Password aggiornata.'
    } catch (error) {
        if ( axios.isAxiosError(error) && error.response?.status === 401 && error.response.data?.error === 'Password attuale non corretta' ) {
            passwordError.value = 'La password attuale non è corretta.'
        } else {
            passwordError.value = 'Impossibile aggiornare la password.'
        }
    } finally {
        savingPassword.value = false
    }
}
</script>

<template>
    <main class="profile-page">
        <h1>Profilo</h1>
        <div class="profile-tabs" role="group" aria-label="Sezioni del profilo">
            <button
                id="tab-information"
                class="profile-tab"
                :class="{ 'is-active': activeTab === 'information' }"
                type="button"
                :aria-pressed="activeTab === 'information'"
                @click="activeTab = 'information'"
            >
                Informazioni
            </button>
            <button
                id="tab-security"
                class="profile-tab"
                :class="{ 'is-active': activeTab === 'security' }"
                type="button"
                :aria-pressed="activeTab === 'security'"
                @click="activeTab = 'security'"
            >
                Sicurezza
            </button>
            <button
                id="tab-notifications"
                class="profile-tab"
                :class="{ 'is-active': activeTab === 'notifications' }"
                type="button"
                :aria-pressed="activeTab === 'notifications'"
                @click="activeTab = 'notifications'"
            >
                Preferenze notifiche
            </button>
        </div>

        <section class="profile-panel">
            <p v-if="errorMessage" class="profile-error" role="alert">{{ errorMessage }}</p>
            <p v-else-if="!profile" class="profile-loading">Caricamento profilo...</p>

            <template v-else>
                <div
                    v-if="activeTab === 'information'"
                    id="panel-information"
                    class="profile-tab-panel"
                >
                    <h2>Informazioni</h2>
                    <form class="profile-form" @submit.prevent="saveProfile">
                        <label class="profile-field" for="profile-name">
                            <span>Nome</span>
                            <input id="profile-name" v-model="profile.nome" required />
                        </label>

                        <label class="profile-field" for="profile-surname">
                            <span>Cognome</span>
                            <input id="profile-surname" v-model="profile.cognome" required />
                        </label>

                        <label class="profile-field" for="profile-phone">
                            <span>Telefono</span>
                            <input id="profile-phone" v-model="profile.telefono" type="tel" />
                        </label>

                        <button class="profile-action" type="submit" :disabled="saving">
                            {{ saving ? 'Salvataggio...' : 'Salva modifiche' }}
                        </button>
                        <p v-if="saveError" class="profile-error" role="alert">{{ saveError }}</p>
                        <p v-if="saveSuccess" class="profile-success" role="status">{{ saveSuccess }}</p>
                    </form>

                    <dl class="profile-details">
                        <div>
                            <dt>Username</dt>
                            <dd>{{ profile.username }}</dd>
                        </div>
                        <div>
                            <dt>Email</dt>
                            <dd>{{ profile.email }}</dd>
                        </div>
                        <div>
                            <dt>Ruolo</dt>
                            <dd>{{ profile.ruolo }}</dd>
                        </div>
                    </dl>
                </div>

                <div
                    v-else-if="activeTab === 'security'"
                    id="panel-security"
                    class="profile-tab-panel"
                >
                    <h2>Sicurezza</h2>
                    <p v-if="securityError" class="profile-error" role="alert">{{ securityError }}</p>
                    <label v-if="securitySettings" class="profile-switch">
                        <span>Autenticazione a due fattori</span>
                        <span class="profile-switch-control">
                            <input
                                class="profile-switch-input"
                                type="checkbox"
                                :checked="securitySettings.two_factor_attivo"
                                :disabled="savingSecurity"
                                @change="toggleTwoFactor"
                            />
                            <span class="profile-switch-track" aria-hidden="true"></span>
                        </span>
                        <span class="profile-switch-status">
                            {{ savingSecurity ? 'Aggiornamento...' : securitySettings.two_factor_attivo ? 'Attiva' : 'Disattivata' }}
                        </span>
                    </label>
                    <p v-else-if="!securityError" class="profile-loading">
                        Caricamento impostazioni di sicurezza...
                    </p>

                    <div class="profile-password">
                        <h3>Cambia password</h3>
                        <form class="profile-form" @submit.prevent="changePassword">
                            <label class="profile-field" for="old-password">
                                <span>Password attuale</span>
                                <input
                                    id="old-password"
                                    v-model="oldPassword"
                                    type="password"
                                    autocomplete="current-password"
                                    required
                                />
                            </label>
                            <label class="profile-field" for="new-password">
                                <span>Nuova password</span>
                                <input
                                    id="new-password"
                                    v-model="newPassword"
                                    type="password"
                                    autocomplete="new-password"
                                    required
                                />
                            </label>
                            <button class="profile-action" type="submit" :disabled="savingPassword">
                                {{ savingPassword ? 'Aggiornamento...' : 'Aggiorna password' }}
                            </button>
                            <p v-if="passwordError" class="profile-error" role="alert">{{ passwordError }}</p>
                            <p v-if="passwordSuccess" class="profile-success" role="status">{{ passwordSuccess }}</p>
                        </form>
                    </div>
                </div>

                <div
                    v-else
                    id="panel-notifications"
                    class="profile-tab-panel"
                >
                    <h2>Preferenze notifiche</h2>
                    <p v-if="notificationsError" class="profile-error" role="alert">
                        {{ notificationsError }}
                    </p>
                    <p v-else-if="!notifications" class="profile-loading">
                        Caricamento preferenze...
                    </p>
                    <form v-else class="profile-form" @submit.prevent="saveNotifications">
                        <label class="profile-switch">
                            <span>Email sui recinti</span>
                            <span class="profile-switch-control">
                                <input
                                    v-model="notifications.notif_recinti_email"
                                    class="profile-switch-input"
                                    type="checkbox"
                                />
                                <span class="profile-switch-track" aria-hidden="true"></span>
                            </span>
                        </label>

                        <label class="profile-switch">
                            <span>SMS sui recinti</span>
                            <span class="profile-switch-control">
                                <input
                                    v-model="notifications.notif_recinti_sms"
                                    class="profile-switch-input"
                                    type="checkbox"
                                />
                                <span class="profile-switch-track" aria-hidden="true"></span>
                            </span>
                        </label>

                        <label class="profile-switch">
                            <span>Email sui distributori</span>
                            <span class="profile-switch-control">
                                <input
                                    v-model="notifications.notif_distributori_email"
                                    class="profile-switch-input"
                                    type="checkbox"
                                />
                                <span class="profile-switch-track" aria-hidden="true"></span>
                            </span>
                        </label>

                        <label class="profile-switch">
                            <span>SMS sui distributori</span>
                            <span class="profile-switch-control">
                                <input
                                    v-model="notifications.notif_distributori_sms"
                                    class="profile-switch-input"
                                    type="checkbox"
                                />
                                <span class="profile-switch-track" aria-hidden="true"></span>
                            </span>
                        </label>

                        <button class="profile-action" type="submit" :disabled="savingNotifications">
                            {{ savingNotifications ? 'Salvataggio...' : 'Salva preferenze' }}
                        </button>
                        <p v-if="notificationsSaveError" class="profile-error" role="alert">
                            {{ notificationsSaveError }}
                        </p>
                        <p v-if="notificationsSuccess" class="profile-success" role="status">
                            {{ notificationsSuccess }}
                        </p>
                    </form>
                </div>
            </template>
        </section>
    </main>
</template>

<style scoped>
.profile-page {
    width: 100%;
    max-width: 860px;
    margin: 0 auto;
    padding: 28px 20px;
}

.profile-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: flex-end;
}

.profile-tabs .profile-tab {
    min-height: 44px;
    padding: 9px 18px;
    border: 2px solid var(--color-dark);
    border-bottom: 0;
    border-radius: 12px 12px 0 0;
    background: rgba(40, 54, 24, 0.08);
    color: var(--color-dark);
    box-shadow: none;
}

.profile-tabs .profile-tab:hover {
    background: rgba(188, 108, 37, 0.18);
}

.profile-tabs .profile-tab.is-active,
.profile-tabs .profile-tab.is-active:hover {
    position: relative;
    z-index: 1;
    margin-bottom: -2px;
    border-bottom: 2px solid var(--color-light);
    background: var(--color-light);
    color: var(--color-dark);
}

.profile-panel {
    min-height: 360px;
    padding: 28px;
    border: 2px solid var(--color-dark);
    border-radius: 0 16px 16px 16px;
    background: var(--color-light);
    box-shadow: var(--shadow-card);
}

.profile-tab-panel h2 {
    margin-bottom: 22px;
    text-align: left;
}

.profile-form {
    display: grid;
    gap: 16px;
    max-width: 620px;
}

.profile-field {
    display: grid;
    gap: 6px;
    font-weight: 600;
}

.profile-action {
    justify-self: start;
}

.profile-details {
    display: grid;
    gap: 12px;
    margin-top: 24px;
}

.profile-details dt {
    font-size: 0.85rem;
    opacity: 0.75;
}

.profile-details dd {
    font-weight: 600;
    overflow-wrap: anywhere;
}

.profile-password {
    margin-top: 32px;
    padding-top: 24px;
    border-top: 1px solid var(--border-soft);
}

.profile-password h3 {
    margin-bottom: 16px;
    text-align: left;
}

.profile-switch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 52px;
    padding: 10px 0;
    border-bottom: 1px solid var(--border-soft);
    cursor: pointer;
}

.profile-switch-control {
    position: relative;
    flex: 0 0 48px;
    width: 48px;
    height: 28px;
}

.profile-switch-input {
    position: absolute;
    z-index: 1;
    inset: 0;
    width: 48px;
    height: 28px;
    min-height: 0;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: transparent;
    box-shadow: none;
    opacity: 0;
    cursor: pointer;
}

.profile-switch-input:focus {
    border: 0;
    box-shadow: none;
}

.profile-switch-track {
    position: absolute;
    inset: 0;
    display: block;
    border-radius: 999px;
    background: rgba(40, 54, 24, 0.35);
    transition: background-color 0.2s ease;
    pointer-events: none;
}

.profile-switch-track::before {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #fff;
    content: '';
    transition: transform 0.2s ease;
}

.profile-switch-input:checked + .profile-switch-track {
    background: var(--color-accent);
}

.profile-switch-input:checked + .profile-switch-track::before {
    transform: translateX(20px);
}

.profile-switch-input:focus-visible + .profile-switch-track {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
}

.profile-switch-input:disabled {
    cursor: wait;
}

.profile-switch-input:disabled + .profile-switch-track {
    opacity: 0.65;
}

.profile-switch-status {
    min-width: 82px;
    color: rgba(40, 54, 24, 0.75);
    font-size: 0.9rem;
    text-align: right;
}

.profile-error {
    margin-top: 10px;
    color: #a12622;
    font-weight: 600;
}

.profile-success,
.profile-loading {
    margin-top: 10px;
}

@media (max-width: 560px) {
    .profile-page {
        padding: 20px 12px;
    }

    .profile-tabs {
        gap: 4px;
    }

    .profile-tabs .profile-tab {
        flex: 1 1 auto;
        padding: 8px 10px;
        font-size: 0.9rem;
    }

    .profile-panel {
        min-height: 320px;
        padding: 20px 16px;
    }

    .profile-switch-status {
        display: none;
    }
}
</style>