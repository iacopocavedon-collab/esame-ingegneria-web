import type { UserProfile, UserSecuritySettings, UserNotificationSettings } from "@/types";
import { http } from "./http"

export async function getMyProfile(): Promise<UserProfile> {
    const { data } = await http.get<UserProfile>('/api/user/me')
    return data
}

export async function updateMyProfile(profile: Pick<UserProfile, 'nome' | 'cognome' | 'telefono'>): Promise<void> {
    await http.put('/api/user/me', profile)
}

export async function getMySecurity(): Promise<UserSecuritySettings> {
    const { data } = await http.get<UserSecuritySettings>('/api/user/me/security')
    return data
}

export async function updateMySecurity(two_factor_attivo: boolean): Promise<void> {
    await http.put('/api/user/me/security', { two_factor_attivo })
}

export async function getMyNotifications(): Promise<UserNotificationSettings> {
    const { data } = await http.get<UserNotificationSettings>('/api/user/me/notifications')
    return data
}

export async function updateMyNotifications(settings: UserNotificationSettings): Promise<void> {
    await http.put('/api/user/me/notifications', settings)
}

export async function updateMyPassword( oldPassword: string, newPassword: string): Promise<void> {
    await http.put('/api/user/me/security', { oldPassword, newPassword })
}