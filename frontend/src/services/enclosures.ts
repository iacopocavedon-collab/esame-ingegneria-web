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