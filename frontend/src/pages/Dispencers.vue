<script lang="ts">
    import { type Dispencers } from '../types';
    import { getDispencers as fetchDispencers } from '@/services/dispencers';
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
        }, 
        methods: {
            async getDispencers() {
                const data = await fetchDispencers()
                this.dispencers = data.filter( (d) => d.nome_distributore.toLowerCase().includes('cibo'))
            },
            getDispencerImage(nomeRecinto?: string): string {
                if (!nomeRecinto) return '';
                const key = nomeRecinto.toLowerCase();
                const match = DISPENCER_IMAGES.find(([animal]) => key.includes(animal));
                return match ? match[1] : '';
            },
            getProgressClass(percentuale: number): string {
                if (percentuale > 75) return 'progress-high';
                if (percentuale >= 30) return 'progress-medium';
                return 'progress-low';
            },
        }, mounted() {
            this.getDispencers()
        }
    })
</script>

<template>
    <div class="dispencers-page">
        <h1>Distributori</h1>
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
                        :class="getProgressClass(dispencer.percentuale)"
                        :style="{
                            width: Math.min(100, Math.max(0, dispencer.percentuale)) + '%'
                        }"
                    ></div>
                    <span class="progress-text">
                        {{ dispencer.nome_distributore.split(' - ')[0] }}: {{ dispencer.percentuale }}%
                    </span>
                </div>
            </RouterLink>
        </div>
    </div>
</template>
