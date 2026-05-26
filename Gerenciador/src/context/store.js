import { create } from 'zustand'
import { addDays, format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns'
import { ptBR } from 'date-fns/locale'

/* ─── Seed data ─── */
const today = new Date(2026, 4, 25) // 25 May 2026

const EVENTS_SEED = [
  { id: 1,  title: 'Culto Dominical Matutino',  type: 'culto',        date: '2026-05-25', time: '09:00', end: '11:00', room: 'Sala Principal',  leader: 'Pastor Silva',   confirmed: 142, capacity: 300, color: '#7BA7C4', recurring: 'weekly' },
  { id: 2,  title: 'Escola Bíblica',             type: 'formacao',     date: '2026-05-25', time: '10:30', end: '12:00', room: 'Salas 1–4',       leader: 'Diácono Paulo',  confirmed: 56,  capacity: 120, color: '#C9A84C', recurring: 'weekly' },
  { id: 3,  title: 'Culto Dominical Noturno',    type: 'culto',        date: '2026-05-25', time: '19:00', end: '21:00', room: 'Sala Principal',  leader: 'Pastor André',   confirmed: 98,  capacity: 300, color: '#7BA7C4', recurring: 'weekly' },
  { id: 4,  title: 'Reunião de Jovens',          type: 'jovens',       date: '2026-05-27', time: '19:30', end: '21:30', room: 'Auditório',       leader: 'Líder Bruna',    confirmed: 38,  capacity: 150, color: '#6BAA8B', recurring: 'weekly' },
  { id: 5,  title: 'Culto de Oração',            type: 'culto',        date: '2026-05-28', time: '19:00', end: '20:30', room: 'Sala Principal',  leader: 'Pastor Silva',   confirmed: 67,  capacity: 300, color: '#A07CC4', recurring: 'weekly' },
  { id: 6,  title: 'Ensaio do Louvor',           type: 'louvor',       date: '2026-05-30', time: '15:00', end: '17:00', room: 'Sala 2',          leader: 'Maria Alves',    confirmed: 12,  capacity: 30,  color: '#C9A84C', recurring: null },
  { id: 7,  title: 'Culto Dominical Matutino',   type: 'culto',        date: '2026-06-01', time: '09:00', end: '11:00', room: 'Sala Principal',  leader: 'Pastor Silva',   confirmed: 0,   capacity: 300, color: '#7BA7C4', recurring: 'weekly' },
  { id: 8,  title: 'Encontro de Casais',         type: 'especial',     date: '2026-06-07', time: '09:00', end: '18:00', room: 'Auditório',       leader: 'Pastor Silva',   confirmed: 24,  capacity: 80,  color: '#E07070', recurring: null },
  { id: 9,  title: 'Retiro de Jovens',           type: 'retiro',       date: '2026-06-14', time: '08:00', end: '20:00', room: 'Sítio da Igreja', leader: 'Líder Bruna',    confirmed: 18,  capacity: 50,  color: '#6BAA8B', recurring: null },
  { id: 10, title: 'Conferência de Líderes',     type: 'especial',     date: '2026-06-21', time: '08:00', end: '18:00', room: 'Auditório',       leader: 'Pastor André',   confirmed: 48,  capacity: 150, color: '#C9A84C', recurring: null },
]

const VOLUNTEERS_SEED = [
  { id: 1, name: 'Maria Alves',    role: 'Louvor',     event: 'Culto Dominical Matutino', date: '2026-05-25', status: 'confirmed', avatar: 'MA', color: '#7BA7C4' },
  { id: 2, name: 'João Carlos',    role: 'Recepção',   event: 'Culto Dominical Matutino', date: '2026-05-25', status: 'confirmed', avatar: 'JC', color: '#C9A84C' },
  { id: 3, name: 'Lúcia Santos',   role: 'Mídia',      event: 'Culto Dominical Matutino', date: '2026-05-25', status: 'pending',   avatar: 'LS', color: '#6BAA8B' },
  { id: 4, name: 'Rafael P.',      role: 'Segurança',  event: 'Culto Dominical Matutino', date: '2026-05-25', status: 'confirmed', avatar: 'RP', color: '#A07CC4' },
  { id: 5, name: 'Fernanda Costa', role: 'Infantil',   event: 'Escola Bíblica',           date: '2026-05-25', status: 'confirmed', avatar: 'FC', color: '#E07070' },
  { id: 6, name: 'Bruno Lima',     role: 'Louvor',     event: 'Culto de Oração',          date: '2026-05-28', status: 'pending',   avatar: 'BL', color: '#7BA7C4' },
  { id: 7, name: 'Carla Mendes',   role: 'Recepção',   event: 'Culto de Oração',          date: '2026-05-28', status: 'confirmed', avatar: 'CM', color: '#C9A84C' },
]

const COUNSELING_SEED = [
  { id: 1, name: 'Pedro Costa',    date: '2026-05-26', time: '14:00', pastor: 'Pastor Silva',  status: 'pending',   subject: 'Orientação familiar', avatar: 'PC', color: '#7BA7C4' },
  { id: 2, name: 'Ana Lima',       date: '2026-05-27', time: '10:00', pastor: 'Pastor André',  status: 'pending',   subject: 'Aconselhamento pessoal', avatar: 'AL', color: '#C9A84C' },
  { id: 3, name: 'Roberto Moura',  date: '2026-05-29', time: '15:30', pastor: 'Pastor Silva',  status: 'confirmed', subject: 'Orientação vocacional', avatar: 'RM', color: '#6BAA8B' },
  { id: 4, name: 'Juliana Freitas',date: '2026-06-02', time: '09:00', pastor: 'Pastor André',  status: 'confirmed', subject: 'Questões conjugais', avatar: 'JF', color: '#A07CC4' },
]

const MEMBERS_SEED = [
  { id: 1,  name: 'Carlos Ferreira',  since: '2018', cell: 'Célula Norte', status: 'active',   role: 'Diácono',  avatar: 'CF', color: '#7BA7C4' },
  { id: 2,  name: 'Sandra Oliveira',  since: '2020', cell: 'Célula Sul',   status: 'active',   role: 'Membro',   avatar: 'SO', color: '#C9A84C' },
  { id: 3,  name: 'Marcos Lima',      since: '2026', cell: 'Célula Leste', status: 'new',      role: 'Membro',   avatar: 'ML', color: '#6BAA8B' },
  { id: 4,  name: 'Patrícia Souza',   since: '2019', cell: 'Célula Norte', status: 'active',   role: 'Líder',    avatar: 'PS', color: '#A07CC4' },
  { id: 5,  name: 'Eduardo Rocha',    since: '2021', cell: 'Célula Sul',   status: 'active',   role: 'Membro',   avatar: 'ER', color: '#E07070' },
  { id: 6,  name: 'Beatriz Nunes',    since: '2017', cell: 'Célula Oeste', status: 'active',   role: 'Diáconisa', avatar: 'BN', color: '#C9A84C' },
  { id: 7,  name: 'Thiago Almeida',   since: '2022', cell: 'Célula Leste', status: 'inactive', role: 'Membro',   avatar: 'TA', color: '#888' },
]

const ROOMS_SEED = [
  { id: 1, name: 'Sala Principal', capacity: 300, type: 'Auditório',    status: 'occupied', occupiedUntil: '12:00', color: '#7BA7C4' },
  { id: 2, name: 'Sala 2',        capacity: 30,  type: 'Reuniões',     status: 'available', occupiedUntil: null,     color: '#6BAA8B' },
  { id: 3, name: 'Auditório',     capacity: 150, type: 'Eventos',      status: 'reserved',  occupiedUntil: '19:00',  color: '#C9A84C' },
  { id: 4, name: 'Sala de Oração',capacity: 20,  type: 'Oração',       status: 'available', occupiedUntil: null,     color: '#A07CC4' },
  { id: 5, name: 'Sala Infantil', capacity: 40,  type: 'Escola Bíblica', status: 'occupied', occupiedUntil: '11:30', color: '#E07070' },
  { id: 6, name: 'Sala de Mídia', capacity: 8,   type: 'Produção',     status: 'available', occupiedUntil: null,     color: '#C9A84C' },
]

/* ─── Store ─── */
export const useStore = create((set, get) => ({
  // UI state
  currentPage: 'dashboard',
  darkMode: false,
  selectedDate: today,
  calendarMonth: today,
  toast: null,
  modalOpen: null, // 'new-event' | 'new-counseling' | null

  // Data
  events: EVENTS_SEED,
  volunteers: VOLUNTEERS_SEED,
  counseling: COUNSELING_SEED,
  members: MEMBERS_SEED,
  rooms: ROOMS_SEED,

  // Actions — UI
  setPage: (page) => set({ currentPage: page }),
  toggleDark: () => set((s) => ({ darkMode: !s.darkMode })),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setCalendarMonth: (date) => set({ calendarMonth: date }),
  openModal: (name) => set({ modalOpen: name }),
  closeModal: () => set({ modalOpen: null }),

  showToast: (msg, type = 'success') => {
    set({ toast: { msg, type, id: Date.now() } })
    setTimeout(() => set({ toast: null }), 2800)
  },

  // Actions — Data
  addEvent: (ev) => set((s) => ({ events: [...s.events, { ...ev, id: Date.now(), confirmed: 0 }] })),
  confirmPresence: (eventId) =>
    set((s) => ({
      events: s.events.map((e) => e.id === eventId ? { ...e, confirmed: e.confirmed + 1 } : e),
    })),

  addCounseling: (c) => set((s) => ({ counseling: [...s.counseling, { ...c, id: Date.now(), status: 'pending' }] })),
  updateCounselingStatus: (id, status) =>
    set((s) => ({ counseling: s.counseling.map((c) => c.id === id ? { ...c, status } : c) })),

  updateVolunteerStatus: (id, status) =>
    set((s) => ({ volunteers: s.volunteers.map((v) => v.id === id ? { ...v, status } : v) })),

  // Computed helpers
  getEventsByDate: (date) => get().events.filter((e) => e.date === format(date, 'yyyy-MM-dd')),
  getUpcomingEvents: (n = 5) => {
    const todayStr = format(today, 'yyyy-MM-dd')
    return get().events
      .filter((e) => e.date >= todayStr)
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
      .slice(0, n)
  },
  getDatesWithEvents: () => {
    const dates = new Set(get().events.map((e) => e.date))
    return dates
  },
}))