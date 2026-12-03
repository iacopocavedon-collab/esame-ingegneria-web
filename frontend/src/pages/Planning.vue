<script lang="ts">
    import axios from 'axios';
    import { type CalendarEvent, type CalendarCell, type Enclosures, type Dispencers } from '../types';
    import { defineComponent } from "vue"

    const WEEK_DAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];

    function toDateKey(date: Date):
    string{
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0'); // pads aggiunge 0 ai numeri a singola cifra
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    export default defineComponent({
        data() {
            const now = new Date();
            return{
                weekDays: WEEK_DAYS,
                currentYear: now.getFullYear(),
                currentMonth: now.getMonth(),
                todayKey: toDateKey(now), // per evidenziare la data odierna
                selectedDateKey: toDateKey(now), // data cliccata dull'utente
                events: [] as CalendarEvent[],
                loading: false, // per caricamento
                error: '' as string, // in caso di errore

                showForm: false, // verifica che il form sia attivo oppure disattivato
                enclosures: [] as Enclosures[],
                dispencers: [] as Dispencers[],
                newEvent: {
                    titolo: '',
                    data_ora: '',
                    tipo: '',
                    recinto_codice: null as number | null,
                    distributore_codice: null as number | null,
                    nota_aggiuntiva: '',
                }
            };
        },
        computed: {
            monthLabel(): string {
                const label = new Intl.DateTimeFormat('it-IT', { // api nativa dei browser per formattare date in italiano
                    month: 'long', year: 'numeric'
                }).format(new Date(this.currentYear, this.currentMonth, 1));
                return label.charAt(0).toUpperCase() + label.slice(1); // perchè restituisce novembre invece che Novembre
            },
            eventsByDate(): Record<string, CalendarEvent[]> {
                const map: Record<string, CalendarEvent[]> = {}; // dizionario key string con la data e il contenuto è un array di eventi
                for (const ev of this.events){
                    const parsed = new Date(ev.data_ora) // conversione stringa data in un Date
                    if(Number.isNaN(parsed.getTime()))
                        continue // serve per non far crashare la pagine controllando che la data sia valida, se no continua

                    const key = toDateKey(parsed); // toglie l'ora

                    if(!map[key])
                        map[key] = [] // se non esiste già lo inizializzo

                    map[key].push(ev) // aggiungo l'evento alla lista
                }
                return map
            },
            calendarCells(): CalendarCell[] {
                const firstOfMonth = new Date(this.currentYear, this.currentMonth, 1)
                const startOffset = (firstOfMonth.getDay() + 6) % 7 // serve a impostare Lunedì a 0, pk getDay da Domenica 0. Facendo +6 %7 porto i numeri indietro di uno e domenica a 6
                const cells: CalendarCell[] = [];

                for(let i = 0; i < 42; i++){
                    const cellDate = new Date(this.currentYear, this.currentMonth, 1 - startOffset + i) // serve a generare tutta la griglia compresi i giorni prima e dopo il mese
                    const dateStr = toDateKey(cellDate)
                    cells.push({
                        dateStr,
                        dayNumber: cellDate.getDate(),
                        isCurrentMonth:
                            cellDate.getMonth() === this.currentMonth &&
                            cellDate.getFullYear() === this.currentYear,
                            isToday: dateStr === this.todayKey,
                            events: this.eventsByDate[dateStr] ?? []
                    })
                }

                return cells
            },
            selectedDayEvents(): CalendarEvent[] {
                return this.eventsByDate[this.selectedDateKey] ?? []; // ?? se il valore di sinistra è null o undefined usa il valore di destra
            },
            selectedDayFormatted(): string {
                const [y, m, d] = this.selectedDateKey.split('-').map(Number)

                if (!y || !m || !d) 
                    return this.selectedDateKey
                
                    return new Intl.DateTimeFormat('it-IT', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                }).format(new Date(y, m - 1, d));
            },
        },
        methods: {
            async fetchEvents() {
                this.loading = true
                this.error = ''
                try{
                    const response = await axios.get('/api/events')
                    this.events = response.data.calendar ?? []
                } catch {
                    this.error = "Impossibile caricare gli eventi del calendario"
                } finally {
                    this.loading = false
                }
            },
            pervMonth() {
                if(this.currentMonth === 0){
                    this.currentMonth = 1
                    this.currentYear -= 1
                } else {
                    this.currentMonth -= 1
                }
            },
            nextMonth() {
                if(this.currentMonth === 11){
                    this.currentMonth = 0
                    this.currentYear += 1
                } else {
                    this.currentMonth += 1
                }
            },
            selectDay(cell: CalendarCell){
                this.selectedDateKey = cell.dateStr
                if(!cell.isCurrentMonth){
                    const [y, m] = cell.dateStr.split('-').map(Number)
                    if(y && m) {
                        this.currentYear = y
                        this.currentMonth = m - 1
                    }
                }
            },
            formatTime(dateStr: string): string{
                const d = new Date(dateStr)
                if(Number.isNaN(d.getTime())) 
                    return ''

                return d.toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'})
            },
            async fetchFormOptions(){
                try{
                    const [encRes, dispRes] = await Promise.all([ // promise all lancia le richieste HTTP in parallelo 
                        axios.get('/api/enclosures'), // encRes prende la parte di questa richiesta
                        axios.get('/api/dispencers') // dispRes prende la parte di questa richiesta
                    ]);
                    this.enclosures = encRes.data ?? []
                    this.dispencers = dispRes.data ?? []
                } catch {
                    // gestione errore
                }
            },
            toggleForm() {
                this.showForm = !this.showForm
                if(this.showForm) {
                    this.newEvent.data_ora = `${this.selectedDateKey}T09:00`
                }
            },
            async submitEvent() {
                const payload = {
                    titolo: this.newEvent.titolo,
                    data_ora: this.newEvent.data_ora.replace('T', ' ') + ':00',
                    tipo: this.newEvent.tipo,
                    recinto_codice: this.newEvent.recinto_codice,
                    distributore_codice: this.newEvent.distributore_codice,
                    nota_aggiuntiva: this.newEvent.nota_aggiuntiva.trim() || null // stringa vuota --> null
                }

                try{
                    //await axios.post('/api/events', payload)
                    //await this.fecthEvents()
                    console.log('Payload pronto per CreateEvent: ', payload)

                    this.showForm = false
                    this.newEvent = {
                        titolo: '',
                        data_ora: '',
                        tipo: '',
                        recinto_codice: null,
                        distributore_codice: null,
                        nota_aggiuntiva: ''
                    } 
                } catch {
                    this.error = "Errore nella crezione dell'evento"
                }
            }
        },
        mounted() {
            this.fetchEvents();
            this.fetchFormOptions();
        }
        
    })
</script>

<template>
    <div class="planning-page">
        <div class="calendar-card">
            <header class="calendar-header">
                <button type="button" class="nav-btn" @click="pervMonth" aria-label="Mese precedente">&lt</button>
                <h2 class="month-title">{{ monthLabel }}</h2>
                <button type="button" class="nav-btn" @click="nextMonth" aria-label="Mese successivo">&gt</button>
            </header>

            <div class="weekdays-row">
                <div v-for="day in weekDays" :key="day" class="weekday-label">{{ day }}</div>
            </div>

            <div class="calendar-grid">
                <button 
                    v-for="cell in calendarCells" 
                    :key="cell.dateStr" 
                    type="button" 
                    class="day-cell" 
                    :class="{
                        'outside-month': !cell.isCurrentMonth,
                        'is-today': cell.isToday,
                        'is-selected': cell.dateStr === selectedDateKey
                    }"
                    @click="selectDay(cell)"
                >
                    <span class="day-number">{{ cell.dayNumber }}</span>

                    <div v-if="cell.events.length" class="events-list">
                        <span
                            v-for="ev in cell.events"
                            :key="ev.codice"
                            class="event-pill"
                            :title="`${formatTime(ev.data_ora)} - ${ev.titolo}`"
                        >{{ ev.titolo }}</span>
                    </div>
                </button>
            </div>

            <p v-if="loading" class="status-msg">Caricamento eventi...</p>
            <p v-else-if="error" class="status-msg error">{{ error }}</p>
        </div>

        <section class="day-details">
            <div class="details-header">
                <h3>Eventi di {{ selectedDayFormatted }}</h3>
                <button
                    type="button"
                    class="add-btn"
                    @click="toggleForm"
                    :aria-label="showForm ? 'Chiudi form' : 'Aggiungi evento'"
                >
                    {{ showForm ? 'x' : '+' }}
                </button>
            </div>
            
            <form v-if="showForm" class="event-form" @submit.prevent="submitEvent">
                <label>
                    Titolo
                    <input type="text" v-model="newEvent.titolo" required />
                </label>

                <label>
                    Data e Ora
                    <input type="datetime-local" v-model="newEvent.data_ora" required />
                </label>

                <label>
                    Tipo
                    <select v-model="newEvent.tipo" required>
                        <option disabled value="">Seleziona un tipo</option>
                        <option value="Pasto">Pasto</option>
                        <option value="Visita">Visita</option>
                        <option value="Manutenzione">Manutenzione</option>
                    </select>
                </label>

                <label>
                    Recinto
                    <select v-model="newEvent.recinto_codice">
                        <option :value="null">Nessuno</option>
                        <option v-for="r in enclosures" :key="r.codice" :value="r.codice">{{ r.nome }}</option>
                    </select>
                </label>

                <label>
                    Distributore
                    <select v-model="newEvent.distributore_codice">
                        <option :value="null">Nessuno</option>
                        <option v-for="d in dispencers" :key="d.codice" :value="d.codice">{{ d.nome_distributore }}</option>
                    </select>
                </label>

                <label>
                    Note Aggiuntive
                    <textarea v-model="newEvent.nota_aggiuntiva" rows="2"></textarea>
                </label>

                <button type="submit" class="submit-btn">Salva</button>
            </form>

            <ul v-if="selectedDayEvents.length">
                <li v-for="ev in selectedDayEvents" :key="ev.codice" class="detail-item">
                    <span class="detail-time">{{ formatTime(ev.data_ora) }}</span>
                    <span class="detail-title">{{ ev.titolo }}</span>
                    <span v-if="ev.nome_recinto || ev.nome_distributore" class="detail-target">
                        ({{ ev.nome_recinto || ev.nome_distributore }})
                    </span>
                    <p v-if="ev.note" class="detail-note">{{ ev.note }}</p>
                </li>
            </ul>
            <p v-else class="empty-msg">Nessun evento previsto per questo giorno.</p>
        </section>

    </div>
</template>

<style scoped>
.planning-page {
    padding: 24px;
    max-width: 1200px;
    margin: 0 auto;
    color: #2c2c2c;
    display: flex;
    align-items: flex-start;
    gap: 24px;
}

.calendar-card {
    flex: 1;
    min-width: 0;
    background: #ffffff;
    border: 1.5px solid #8a9a5b;
    border-radius: 16px;
    padding: 20px 24px 24px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
}

.calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
}

.month-title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 700;
    color: #24291e;
}

.nav-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid #8a9a5b;
    background: #f6f4dd;
    color: #24291e;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.nav-btn:hover {
    background: #ebe7c0;
}

.weekdays-row,
.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
}

.weekdays-row {
    margin-bottom: 10px;
}

.weekday-label {
    text-align: center;
    font-size: 0.85rem;
    font-weight: 700;
    color: #4f5d2f;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #aeb88f;
}

.day-cell {
    background: #fcf8df;
    border: 1px solid #e6e0be;
    border-radius: 8px;
    min-height: 76px;
    padding: 6px 8px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    text-align: left;
    cursor: pointer;
    overflow: hidden;
}

.day-cell:hover {
    border-color: #8a9a5b;
}

.day-cell.outside-month {
    background: #ffffff;
    border-color: #efefef;
}

.day-cell.outside-month .day-number {
    color: #c2c2c2;
}

.day-cell.is-selected {
    border: 2px solid #a85d27;
    padding: 5px 7px;
}

.day-number {
    font-size: 0.9rem;
    font-weight: 600;
    color: #2f3328;
    margin-bottom: 4px;
}

.events-list {
    display: flex;
    flex-direction: column;
    gap: 3px;
    width: 100%;
}

.event-pill {
    display: block;
    background: #ebd074;
    color: #2b2410;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 6px;
    border-radius: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.status-msg {
    margin: 12px 0 0;
    font-size: 0.85rem;
    color: #666;
}

.status-msg.error {
    color: #b83b3b;
}

.day-details {
    width: 320px;
    flex-shrink: 0;
    background: #ffffff;
    border: 1.5px solid #8a9a5b;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
}

@media (max-width: 900px) {
    .planning-page {
        flex-direction: column;
    }

    .calendar-card,
    .day-details {
        width: 100%;
    }
}

.day-details h3 {
    margin: 0 0 12px;
    font-size: 1rem;
    color: #24291e;
    text-transform: capitalize;
}

.day-details ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.detail-item {
    padding: 10px 12px;
    background: #fcf8df;
    border: 1px solid #e6e0be;
    border-radius: 8px;
    font-size: 0.9rem;
}

.detail-time {
    font-weight: 700;
    margin-right: 8px;
    color: #a85d27;
}

.detail-title {
    font-weight: 600;
}

.detail-target {
    margin-left: 6px;
    color: #4f5d2f;
    font-size: 0.85rem;
}

.detail-note {
    margin: 4px 0 0;
    font-size: 0.82rem;
    color: #555;
}

.empty-msg {
    margin: 0;
    font-size: 0.88rem;
    color: #777;
}

.details-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
}

.details-header h3 {
    margin: 0;
}

.add-btn {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1px solid #8a9a5b;
    background: #f6f4dd;
    color: #24291e;
    font-size: 1.15rem;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.add-btn:hover {
    background: #ebe7c0;
}

.event-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px;
    margin-bottom: 14px;
    background: #fcf8df;
    border: 1px solid #e6e0be;
    border-radius: 10px;
}

.event-form label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 0.82rem;
    font-weight: 600;
    color: #24291e;
}

.event-form input,
.event-form select,
.event-form textarea {
    padding: 6px 8px;
    border: 1px solid #aeb88f;
    border-radius: 6px;
    font-size: 0.85rem;
    font-family: inherit;
    background: #ffffff;
}

.submit-btn {
    margin-top: 4px;
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    background: #8a9a5b;
    color: #ffffff;
    font-weight: 700;
    cursor: pointer;
}

.submit-btn:hover {
    background: #738249;
}
</style>