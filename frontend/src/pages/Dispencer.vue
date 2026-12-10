<script lang="ts">
    import { getDispencerById as fetchDispencerById } from "@/services/dispencers";
    import { defineComponent } from "vue"
    import { type SingleDispencer, type DispencerSensor } from '../types';

    const DISPENCER_IMAGES: Array<[string, string]> = [
        ['elefanti', '/dipencer_elefante.png'],
        ['giraffe', '/dispencer_giraffe.png'],
        ['scimmie', '/dispencer_scimmie.png'],
        ['tartarughe', '/dispencer_tartarughe.png'],
        ['zebre', '/dispencer_zebre.png'],
    ];

    export default defineComponent({
        data() {
            return {
                dispencer: null as SingleDispencer | null,
                sensors: [] as DispencerSensor[],
            }
        },
        methods: {
            async getDispencer() {
                const data = await fetchDispencerById(String(this.$route.params.idDispencer))
                this.dispencer = data.dispencerValue[0] ?? null
                this.sensors = data.sensorsValue ?? []
            },
            getDispencerImage(nome?: string): string {
                if (!nome) return '';
                const key = nome.toLowerCase();
                const match = DISPENCER_IMAGES.find(([animal]) => key.includes(animal));
                return match ? match[1] : '';
            },
            formatDate(dateStr?: string): string {
                if (!dateStr) return '-';
                return new Date(dateStr).toLocaleString('it-IT', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                });
            },
            getCurrentQuantity(dispencer: SingleDispencer): number {
                return Math.round((dispencer.capacita * dispencer.percentuale) / 100);
            },
            getProgressClass(percentuale: number): string {
                if (percentuale > 75) return 'progress-high';
                if (percentuale >= 30) return 'progress-medium';
                return 'progress-low';
            },
        },
        mounted() {
            this.getDispencer()
        }
    })
</script>

<template>
    <div class="dispencer-page" v-if="dispencer">
        <h1>{{ dispencer.nome_distributore }}</h1>

        <div class="top-cards">
            <section class="card stock-card">
                <img
                    class="dispencer-img"
                    :src="getDispencerImage(dispencer.nome_distributore)"
                    :alt="dispencer.nome_distributore"
                />
                <div class="stock-info">
                    <h2>Livello Scorta Cibo</h2>
                    <div class="progress-bar">
                        <div
                            class="progress-fill"
                            :class="getProgressClass(dispencer.percentuale)"
                            :style="{
                                width: Math.min(100, Math.max(0, dispencer.percentuale)) + '%'
                            }"
                        ></div>
                        <span class="progress-text">
                            {{ dispencer.alimento }}: {{ dispencer.percentuale }}%
                        </span>
                    </div>
                    <div class="stock-details">
                        <div>
                            <span>QUANTITÀ ATTUALE</span>
                            <strong>{{ getCurrentQuantity(dispencer) }} kg / {{ dispencer.capacita }} kg</strong>
                        </div>
                        <div>
                            <span>TIPO ALIMENTO</span>
                            <strong>{{ dispencer.alimento }}</strong>
                        </div>
                    </div>
                </div>
            </section>

            <section class="card maintenance-card">
                <h2>Stato Manutenzione</h2>
                <div class="maintenance-item">
                    <span>Ultima manutenzione ordinaria:</span>
                    <strong>{{ formatDate(dispencer.ultima_manutenzione) }}</strong>
                </div>
                <div class="maintenance-item">
                    <span>Tecnico responsabile:</span>
                    <strong>{{ dispencer.tecnico_nome }} {{ dispencer.tecnico_cognome }}</strong>
                </div>
            </section>
        </div>

        <section class="card sensors-card">
            <h2>Sensori e Diagnostica Hardware</h2>
            <div class="table-scroll">
                <table class="sensor-table mobile-card-table">
                    <thead>
                        <tr>
                            <th>Sensore</th>
                            <th>Tipo / Codice</th>
                            <th>Valore Rilevato</th>
                            <th>Stato</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="sensor in sensors" :key="sensor.sigla">
                            <td>
                                <span class="mobile-cell-label">Sensore</span>
                                <strong>{{ sensor.nome }}</strong>
                            </td>
                            <td>
                                <span class="mobile-cell-label">Tipo / Codice</span>
                                {{ sensor.tipo }} ({{ sensor.sigla }})
                            </td>
                            <td>
                                <span class="mobile-cell-label">Valore rilevato</span>
                                {{ sensor.valore }} {{ sensor.unita_misura }}
                            </td>
                            <td>
                                <span class="mobile-cell-label">Stato</span>
                                {{ sensor.stato }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>
