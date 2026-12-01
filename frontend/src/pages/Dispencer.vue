<script lang="ts">
    import axios from 'axios';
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
            getDispencer() {
                axios.get("/api/dispencers/" + this.$route.params.idDispencer)
                .then(response => {
                    this.dispencer = response.data.dispencerValue[0] ?? null;
                    this.sensors = response.data.sensorsValue ?? [];
                })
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
            getProgressColor(percentuale: number): string {
                if (percentuale > 80) return '#6aa84f';
                if (percentuale >= 50) return '#E2BD59';
                if (percentuale >= 30) return '#e69138';
                return '#e05252';
            }
        },
        mounted() {
            this.getDispencer()
        }
    })
</script>

<template>
    <div class="dispencer-page" v-if="dispencer">
        <RouterLink to="/dispencers" class="back-link">
            ← Torna all'elenco distributori
        </RouterLink>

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
                            :style="{
                                width: Math.min(100, Math.max(0, dispencer.percentuale)) + '%',
                                backgroundColor: getProgressColor(dispencer.percentuale)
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
            <table>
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
                        <td><strong>{{ sensor.nome }}</strong></td>
                        <td>{{ sensor.tipo }} ({{ sensor.sigla }})</td>
                        <td>{{ sensor.valore }} {{ sensor.unita_misura }}</td>
                        <td>{{ sensor.stato }}</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</template>

<style scoped>
.dispencer-page {
    padding: 20px;
}

.back-link {
    display: inline-block;
    margin-bottom: 12px;
}

.top-cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.card {
    border: 1px solid #ccc;
    border-radius: 12px;
    padding: 16px;
}

.stock-card {
    display: flex;
    gap: 16px;
    align-items: center;
}

.dispencer-img {
    width: 100px;
    height: 100px;
    object-fit: contain;
}

.stock-info {
    flex: 1;
}

.progress-bar {
    position: relative;
    height: 28px;
    border: 1px solid #ccc;
    border-radius: 6px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
}

.progress-fill {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    background-color: #ddd;
}

.progress-text {
    position: relative;
    z-index: 1;
}

.stock-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.stock-details span,
.maintenance-item span {
    display: block;
    font-size: 0.85rem;
}

.maintenance-item {
    margin-bottom: 12px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th,
td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}
</style>