export interface Enclosures{
    codice: number
    nome: string
    dimensione: number
}

export interface EnclosureAnimal {
    codice: number
    codice_animale: number | null
    nome_animale: string | null
    specie: string | null
    peso: number | null
}

export interface EnclosureMeal {
    codice: number 
    nome_pasto: string
    orario: string
}

export interface Dispencers{
    codice: number
    nome_distributore: string
    percentuale: number
    nome_recinto: string
}

export interface SingleDispencer{
    codice: number
    nome_distributore: string
    percentuale: number
    capacita: number
    alimento: string
    ultima_manutenzione: string
    tecnico_nome: string
    tecnico_cognome: string
}

export interface DispencerSensor{
    nome: string
    tipo: string
    sigla: string
    valore: number
    unita_misura: string
    stato: string
}

export interface CalendarEvent{
    codice: number
    titolo: string
    data_ora: string
    tipo: string
    recinto_codice: number | null
    distributore_codice: number | null
    nota_aggiuntiva: string | null
    nome_recinto: string | null
    nome_distributore: string | null 
    //null per via del left join, un evento può rigurdare un recinto e non un distributore e così via
}

export interface CalendarCell{
    dateStr: string
    dayNumber: number
    isCurrentMonth: boolean //per visualizzare in chiaro o più scuro i giorni del mese
    isToday: boolean //per visualizzare meglio la cella corrispondete a oggi
    events: CalendarEvent[] //lista degli eventi che cadono in quel giorno --> può essere vuota
}

export type UserRole = 'guardiano' | 'amministratore' | 'tecnico';

export interface AuthUser{
    email: string
    username: string
    ruolo: UserRole
}

export interface UserProfile {
    email: string
    username: string
    nome: string
    cognome: string
    telefono: string | null
    ruolo: string
}

export interface UserSecuritySettings {
    two_factor_attivo: boolean
}

export interface UserNotificationSettings {
    notif_recinti_email: boolean
    notif_recinti_sms: boolean
    notif_distributori_email: boolean
    notif_distributori_sms: boolean
}

export interface ManageUser{
    email: string
    username: string
    nome: string
    cognome: string
    telefono: string | null
    ruolo: string
}

export interface CreateManagedUser {
    email: string
    username: string
    nome: string
    cognome: string
    telefono: string | null
    ruolo: UserRole
    password: string
}