<script lang="ts">
    import { type Dispencers } from '../types';
    import axios from 'axios';
    import { defineComponent } from "vue"

    // Mappa esplicita necessaria perché nome_recinto è completo (es. "Savana degli Elefanti")
    // e il file per gli elefanti ha nome singolare/senza 's'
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
                dispencers: [] as Dispencers[]
            }
        }, methods: {
            getDispencers() {
                axios.get("/api/dispencers")
                .then(response => {
                    this.dispencers = response.data.filter(
                        (d: Dispencers) => d.nome_distributore.toLowerCase().includes('cibo')
                    )
                })
            },
            getDispencerImage(nomeRecinto?: string): string {
                if (!nomeRecinto) return '';
                const key = nomeRecinto.toLowerCase();
                const match = DISPENCER_IMAGES.find(([animal]) => key.includes(animal));
                return match ? match[1] : '';
            },
            getProgressColor(percentuale: number): string {
                if (percentuale > 80) return '#6aa84f';
                if (percentuale >= 50) return '#E2BD59';
                if (percentuale >= 30) return '#e69138';
                return '#e05252';
            }
        }, mounted() {
            this.getDispencers()
        }
    })
</script>

<template>
    <div class="dispencers">
        <RouterLink
            v-for="dispencer in dispencers"
            :key="dispencer.codice"
            :to="'/dispencers/' + dispencer.codice"
            class="box"
            :class="dispencer.nome_distributore.toLowerCase()"
        >
            <div class="dispencer-title">{{ dispencer.nome_recinto }}</div>
            <img
                class="dispencer-img"
                :src="getDispencerImage(dispencer.nome_recinto)"
                :alt="dispencer.nome_distributore"
            />
            <div class="progress-bar">
                <div
                    class="progress-fill"
                    :style="{
                        width: Math.min(100, Math.max(0, dispencer.percentuale)) + '%',
                        backgroundColor: getProgressColor(dispencer.percentuale)
                    }"
                ></div>
                <span class="progress-text">
                    {{ dispencer.nome_distributore.split(' - ')[0] }}: {{ dispencer.percentuale }}%
                </span>
            </div>
        </RouterLink>
    </div>
</template>

<style scoped>
.dispencers {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
    padding: 20px;
}

.box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    background-color: #ffffff;
    border: 1.5px solid #52602D;
    border-radius: 16px;
    padding: 18px 16px;
    text-decoration: none;
    color: #263214;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.box:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.dispencer-title {
    font-weight: bold;
    font-size: 1rem;
    text-align: center;
    color: #263214;
}

.dispencer-img {
    width: 96px;
    height: 96px;
    object-fit: contain;
}

.progress-bar {
    position: relative;
    width: 100%;
    height: 32px;
    background-color: #e4dcc3;
    border: 1px solid #c5bca2;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

.progress-fill {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    background-color: #E2BD59;
    transition: width 0.3s ease;
}

.progress-text {
    position: relative;
    z-index: 1;
    font-weight: bold;
    font-size: 0.8rem;
    color: #263214;
    padding: 0 8px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
</style>