export interface Enclosures{
    codice: number
    nome: string
    dimensione: number
}

export interface EnclosureAnimal {
    codice: number
    nome_animale: string 
    specie: string 
    peso: number
}

export interface EnclosureMeal {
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