<script lang="ts">
    import { http } from '../services/http';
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

    function toDateTimeLocal(value: string): string {
        const date = new Date(value);
        if (Number.isNaN(date.getTime()))
            return '';

        const pad = (part: number) => String(part).padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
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
                deletingEventCode: null as number | null,
                editingEventCode: null as number | null,
                submittingEvent: false,
                eventActionError: '',

                showForm: false, // verifica che il form sia attivo oppure disattivato
                enclosures: [] as Enclosures[],
                dispencers: [] as Dispencers[],
                optionsError: '',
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
            async fetchEvents(): Promise<boolean> {
                this.loading = true
                this.error = ''
                try{
                    const response = await http.get('/api/events')
                    this.events = response.data.calendar ?? []
                    return true
                } catch {
                    this.error = "Impossibile caricare gli eventi del calendario"
                    return false
                } finally {
                    this.loading = false
                }
            },
            prevMonth() {
                if(this.currentMonth === 0){
                    this.currentMonth = 11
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
                this.optionsError = ''
                try{
                    const [encRes, dispRes] = await Promise.all([ // promise all lancia le richieste HTTP in parallelo 
                        http.get('/api/enclosures'), // encRes prende la parte di questa richiesta
                        http.get('/api/dispencers') // dispRes prende la parte di questa richiesta
                    ]);
                    this.enclosures = encRes.data ?? []
                    this.dispencers = dispRes.data ?? []
                } catch {
                    this.optionsError = 'Impossibile caricare recinti e distributori.'
                }
            },
            toggleForm() {
                if (this.showForm) {
                    this.showForm = false
                    this.editingEventCode = null
                    this.resetEventForm()
                } else {
                    if (this.selectedDateKey < this.todayKey) return

                    this.showForm = true
                    this.editingEventCode = null
                    this.eventActionError = ''
                    this.resetEventForm()
                    this.newEvent.data_ora = `${this.selectedDateKey}T09:00`
                }
            },
            resetEventForm() {
                this.newEvent = {
                    titolo: '',
                    data_ora: '',
                    tipo: '',
                    recinto_codice: null,
                    distributore_codice: null,
                    nota_aggiuntiva: ''
                }
            },
            startEditingEvent(event: CalendarEvent) {
                this.editingEventCode = event.codice
                this.eventActionError = ''
                this.newEvent = {
                    titolo: event.titolo,
                    data_ora: toDateTimeLocal(event.data_ora),
                    tipo: event.tipo,
                    recinto_codice: event.recinto_codice,
                    distributore_codice: event.distributore_codice,
                    nota_aggiuntiva: event.nota_aggiuntiva ?? ''
                }
                this.showForm = true
            },
            async submitEvent() {
                if (this.submittingEvent || this.deletingEventCode !== null) return

                const editingCode = this.editingEventCode
                const requestedDate = new Date(this.newEvent.data_ora)
                if (
                    editingCode === null &&
                    (Number.isNaN(requestedDate.getTime()) || toDateKey(requestedDate) < this.todayKey)
                ) {
                    this.eventActionError = 'Inserisci una data valida non precedente a oggi.'
                    return
                }

                const editedDateKey = editingCode === null
                    ? null
                    : toDateKey(requestedDate)
                const payload = {
                    titolo: this.newEvent.titolo,
                    data_ora: this.newEvent.data_ora.replace('T', ' ') + ':00',
                    tipo: this.newEvent.tipo,
                    recinto_codice: this.newEvent.recinto_codice,
                    distributore_codice: this.newEvent.distributore_codice,
                    nota_aggiuntiva: this.newEvent.nota_aggiuntiva.trim() || null // stringa vuota --> null
                }

                this.eventActionError = ''
                this.submittingEvent = true
                try{
                    if (editingCode !== null) {
                        await http.put('/api/events', { codice: editingCode, ...payload })
                    } else {
                        await http.post('/api/events', payload)
                    }

                    this.showForm = false
                    this.editingEventCode = null
                    this.resetEventForm()

                    if (!(await this.fetchEvents())) {
                        this.eventActionError = editingCode !== null
                            ? 'Evento aggiornato, ma non è stato possibile aggiornare il calendario.'
                            : 'Evento creato, ma non è stato possibile aggiornare il calendario.'
                        return
                    }

                    if (editedDateKey !== null) {
                        this.selectedDateKey = editedDateKey
                        const [year, month] = editedDateKey.split('-').map(Number)
                        if (year && month) {
                            this.currentYear = year
                            this.currentMonth = month - 1
                        }
                    }
                } catch {
                    this.eventActionError = editingCode !== null
                        ? "Impossibile aggiornare l'evento."
                        : "Impossibile creare l'evento."
                } finally {
                    this.submittingEvent = false
                }
            },
            async deleteEvent(event: CalendarEvent) {
                if (this.deletingEventCode !== null) return
                if (!window.confirm(`Eliminare l'evento "${event.titolo}"?`)) return

                this.eventActionError = ''
                this.deletingEventCode = event.codice

                try {
                    await http.delete('/api/events', { data: { codice: event.codice } })
                    if (this.editingEventCode === event.codice) {
                        this.editingEventCode = null
                        this.showForm = false
                        this.resetEventForm()
                    }
                    this.events = this.events.filter((item) => item.codice !== event.codice)

                    if (!(await this.fetchEvents())) {
                        this.eventActionError =
                            'Evento eliminato, ma non è stato possibile aggiornare il calendario.'
                    }
                } catch {
                    this.eventActionError = "Impossibile eliminare l'evento."
                } finally {
                    this.deletingEventCode = null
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
        <h1>Programmazione</h1>
        <div class="calendar-card">
            <header class="calendar-header">
                <button type="button" class="nav-btn" @click="prevMonth" aria-label="Mese precedente">&lt</button>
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
                        <span
                            class="event-count"
                            :aria-label="`${cell.events.length} ${cell.events.length === 1 ? 'evento' : 'eventi'}`"
                        >
                            {{ cell.events.length }}
                        </span>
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
                    :disabled="submittingEvent || (!showForm && selectedDateKey < todayKey)"
                    :aria-label="
                        showForm
                            ? 'Chiudi form'
                            : selectedDateKey < todayKey
                                ? 'Non è possibile aggiungere eventi in date passate'
                                : 'Aggiungi evento'
                    "
                >
                    {{ showForm ? 'x' : '+' }}
                </button>
            </div>
            <p v-if="!showForm && selectedDateKey < todayKey" class="status-msg">
                Non è possibile aggiungere eventi in una data passata.
            </p>
            
            <form v-if="showForm" class="event-form" @submit.prevent="submitEvent">
                <h4>{{ editingEventCode !== null ? 'Modifica evento' : 'Nuovo evento' }}</h4>
                <p v-if="optionsError" class="status-msg error" role="alert">
                    {{ optionsError }}
                </p>

                <label>
                    Titolo
                    <input type="text" v-model="newEvent.titolo" required />
                </label>

                <label>
                    Data e Ora
                    <input
                        type="datetime-local"
                        v-model="newEvent.data_ora"
                        :min="editingEventCode === null ? todayKey + 'T00:00' : undefined"
                        required
                    />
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

                <div class="action-button-group">
                    <button
                        type="submit"
                        class="submit-btn action-button"
                        :disabled="submittingEvent || deletingEventCode !== null"
                    >
                        {{ editingEventCode !== null ? 'Aggiorna' : 'Salva' }}
                    </button>
                    <button
                        type="button"
                        class="action-button"
                        :disabled="submittingEvent"
                        @click="toggleForm"
                    >
                        Annulla
                    </button>
                </div>
            </form>

            <p v-if="eventActionError" class="status-msg error" role="alert">
                {{ eventActionError }}
            </p>

            <ul v-if="selectedDayEvents.length">
                <li v-for="ev in selectedDayEvents" :key="ev.codice" class="detail-item">
                    <span class="detail-time">{{ formatTime(ev.data_ora) }}</span>
                    <span class="detail-title">{{ ev.titolo }}</span>
                    <span v-if="ev.nome_recinto || ev.nome_distributore" class="detail-target">
                        ({{ ev.nome_recinto || ev.nome_distributore }})
                    </span>
                    <p v-if="ev.nota_aggiuntiva" class="detail-note">{{ ev.nota_aggiuntiva }}</p>
                    <div class="action-button-group detail-item__actions">
                        <button
                            class="action-button"
                            type="button"
                            @click="startEditingEvent(ev)"
                            :disabled="deletingEventCode !== null || submittingEvent"
                        >
                            Modifica
                        </button>
                        <button
                            class="action-button action-button--danger"
                            type="button"
                            @click="deleteEvent(ev)"
                            :disabled="deletingEventCode !== null || submittingEvent"
                        >
                            {{ deletingEventCode === ev.codice ? 'Eliminazione...' : 'Elimina' }}
                        </button>
                    </div>
                </li>
            </ul>
            <p v-else class="empty-msg">Nessun evento previsto per questo giorno.</p>
        </section>
    </div>
</template>
