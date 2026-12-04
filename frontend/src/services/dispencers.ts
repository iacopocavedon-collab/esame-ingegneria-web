import { http } from "./http"
import { type Dispencers, type DispencerSensor, type SingleDispencer } from "@/types"

interface DispencerDetailResponse {
    dispencerValue: SingleDispencer[]
    sensorsValue: DispencerSensor[]
}

export async function getDispencers(): Promise<Dispencers[]> {
    const { data } = await http.get<Dispencers[]>('/api/dispencers')
    return data
}

export async function getDispencerById(id: string): Promise<DispencerDetailResponse> {
    const { data } = await http.get<DispencerDetailResponse>(`/api/dispencers/${id}`)
    return data
}