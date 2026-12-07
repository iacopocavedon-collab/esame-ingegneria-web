<script lang="ts">
import axios from 'axios'
import { defineComponent } from 'vue'
import { getMyProfile, updateMyProfile, getMySecurity, updateMySecurity, getMyNotifications, updateMyNotifications, updateMyPassword } from '../services/user'
import type { UserSecuritySettings, UserProfile, UserNotificationSettings } from '../types'

export default defineComponent({
    data() {
        return {
            profile: null as UserProfile | null,
            errorMessage: '',
            saveError: '',
            saveSuccess: '',
            saving: false,

            securitySettings: null as UserSecuritySettings | null,
            securityError: '',
            savingSecurity: false,

            notifications: null as UserNotificationSettings | null,
            notificationsError: '',
            notificationsSaveError: '',
            notificationsSuccess: '',
            savingNotifications: false,

            oldPassword: '',
            newPassword: '',
            passwordError: '',
            passwordSuccess: '',
            savingPassword: false,
            activeTab: 'information' as 'information' | 'security' | 'notifications',
        }
    },
    methods: {
        async saveProfile() {
            if (!this.profile) return

            this.saveError = ''
            this.saveSuccess = ''
            this.saving = true

            try {
                await updateMyProfile({
                    nome: this.profile.nome,
                    cognome: this.profile.cognome,
                    telefono: this.profile.telefono,
                })
                this.saveSuccess = 'Profilo aggiornato.'
            } catch {
                this.saveError = 'Impossibile aggiornare il profilo.'
            } finally {
                this.saving = false
            }
        },
        async toggleTwoFactor() {
            if (!this.securitySettings || this.savingSecurity) return

            const nextValue = !this.securitySettings.two_factor_attivo
            this.savingSecurity = true
            this.securityError = ''

            try {
                await updateMySecurity(nextValue)
                this.securitySettings.two_factor_attivo = nextValue
            } catch {
                this.securityError = 'Impossibile aggiornare le impostazioni di sicurezza.'
            } finally {
                this.savingSecurity = false
            }
        },
        async saveNotifications() {
            if (!this.notifications || this.savingNotifications) return

            this.notificationsSaveError = ''
            this.notificationsSuccess = ''
            this.savingNotifications = true

            try {
                await updateMyNotifications({ ...this.notifications })
                this.notificationsSuccess = 'Preferenze aggiornate.'
            } catch {
                this.notificationsSaveError = 'Impossibile aggiornare le preferenze di notifica.'
            } finally {
                this.savingNotifications = false
            }
        },
        async changePassword() {
            this.passwordError = ''
            this.passwordSuccess = ''
            this.savingPassword = true

            try {
                await updateMyPassword(this.oldPassword, this.newPassword)
                this.oldPassword = ''
                this.newPassword = ''
                this.passwordSuccess = 'Password aggiornata.'
            } catch (error) {
                if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 401 &&
                    error.response.data?.error === 'Password attuale non corretta'
                ) {
                    this.passwordError = 'La password attuale non è corretta.'
                } else {
                    this.passwordError = 'Impossibile aggiornare la password.'
                }
            } finally {
                this.savingPassword = false
            }
        },
    },
    async mounted() {
        try {
            this.profile = await getMyProfile()
        } catch {
            this.errorMessage = 'Impossibile caricare il profilo.'
        }

        try {
            this.securitySettings = await getMySecurity()
        } catch {
            this.securityError = 'Impossibile caricare le impostazioni di sicurezza.'
        }

        try {
            this.notifications = await getMyNotifications()
        } catch {
            this.notificationsError = 'Impossibile caricare le preferenze di notifica.'
        }
    },
})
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

                        <button class="profile-action action-button" type="submit" :disabled="saving">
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
                            <button class="profile-action action-button" type="submit" :disabled="savingPassword">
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

                        <button class="profile-action action-button" type="submit" :disabled="savingNotifications">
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
