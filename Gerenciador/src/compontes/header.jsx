import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useStore } from '@/context/store'
import { RiAddLine, RiSearchLine, RiBellLine } from 'react-icons/ri'

const PAGE_TITLES = {
  dashboard:      'Dashboard',
  calendario:     'Calendário',
  cultos:         'Agenda de Cultos',
  eventos:        'Eventos Especiais',
  voluntarios:    'Escala de Voluntários',
  salas:          'Controle de Salas',
  aconselhamento: 'Aconselhamento',
  membros:        'Área de Membros',
}

const PAGE_ACTIONS = {
  cultos:         { label: 'Novo Culto',         modal: 'new-event' },
  eventos:        { label: 'Novo Evento',         modal: 'new-event' },
  voluntarios:    { label: 'Escalar Voluntário',  modal: 'new-event' },
  salas:          { label: 'Reservar Sala',       modal: 'new-event' },
  aconselhamento: { label: 'Agendar',             modal: 'new-counseling' },
}

const today = new Date(2026, 4, 25)

export default function Header() {
  const { currentPage, openModal, showToast } = useStore()
  const title = PAGE_TITLES[currentPage] || 'Dashboard'
  const action = PAGE_ACTIONS[currentPage]
  const dateStr = format(today, "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR })

  return (
    <header className="flex items-center gap-4 px-6 py-4 bg-white dark:bg-gray-900 border-b border-cream-200 dark:border-gray-800 h-16 flex-shrink-0">
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100 truncate">{title}</h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 capitalize">{dateStr}</p>
      </div>

      <button
        onClick={() => showToast('Busca em desenvolvimento')}
        className="btn btn-secondary gap-2 hidden sm:inline-flex"
      >
        <RiSearchLine />
        <span className="text-gray-400">Buscar...</span>
        <span className="text-[10px] text-gray-300 bg-cream-100 dark:bg-gray-800 rounded px-1.5 py-0.5 hidden md:inline">⌘K</span>
      </button>

      <button
        onClick={() => showToast('Você tem 3 notificações')}
        className="btn btn-ghost relative p-2"
        aria-label="Notificações"
      >
        <RiBellLine className="text-lg" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-serenity-400 rounded-full" />
      </button>

      <button
        onClick={() => openModal(action?.modal || 'new-event')}
        className="btn btn-primary"
      >
        <RiAddLine className="text-base" />
        <span className="hidden sm:inline">{action?.label || 'Novo Evento'}</span>
      </button>
    </header>
  )
}