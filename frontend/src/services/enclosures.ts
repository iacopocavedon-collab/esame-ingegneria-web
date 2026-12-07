import { http } from "./http"
import { type EnclosureAnimal, type EnclosureMeal, type Enclosures } from "@/types"

interface EnclosureDetailResponse{
    animals: EnclosureAnimal[]
    meals_program: EnclosureMeal[]
}

export async function getEnclosures(): Promise<Enclosures[]> {
    const { data } = await http.get<Enclosures[]>('/api/enclosures')
    return data
}

export async function getEnclosureById(id:string): Promise<EnclosureDetailResponse> {
    const { data } = await http.get<EnclosureDetailResponse>(`/api/enclosures/${id}`)
    return data
}

export async function addEnclosureMeal(payload: {
    nome: string
    orario: string 
    codice_recinto: number
}): Promise<void> {
    await http.post('/api/enclosures/meals', payload)
}

export async function updateEnclosureMeal(payload: {
    nome: string
    orario: string 
    codice: number
}): Promise<void> {
    await http.put('/api/enclosures/meals', payload)
}

export async function deleteEnclosureMeal(codice: number): Promise<void> {
    await http.delete('/api/enclosures/meals', { data: { codice } })
}

export async function addEnclosureAnimal(payload: {
    nome: string
    specie: string
    peso: number 
    recinto_codice: number
}): Promise<void> {
    await http.post('/api/enclosures/animals', payload)
}

export async function updateEnclosureAnimal(payload: {
    nome: string
    specie: string 
    codice: number
    peso: number
    recinto_codice: number
}): Promise<void> {
    await http.put('/api/enclosures/animals', payload)
}

export async function deleteEnclosureAnimal(codice: number): Promise<void> {
    await http.delete('/api/enclosures/animals', { data: { codice } })
}