import { format, parseISO, isToday, isTomorrow, isThisWeek } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import clsx from 'clsx'

export { clsx }

export const cn = (...args) => clsx(...args)

export const fmtDate = (dateStr, pattern = "d 'de' MMMM") =>
  format(parseISO(dateStr), pattern, { locale: ptBR })

export const fmtDateFull = (dateStr) =>
  format(parseISO(dateStr), "EEEE, d 'de' MMMM", { locale: ptBR })

export const relativeDate = (dateStr) => {
  const d = parseISO(dateStr)
  if (isToday(d))    return 'Hoje'
  if (isTomorrow(d)) return 'Amanhã'
  if (isThisWeek(d)) return format(d, 'EEEE', { locale: ptBR })
  return fmtDate(dateStr)
}

export const typeLabel = {
  culto:    'Culto',
  formacao: 'Formação',
  jovens:   'Jovens',
  louvor:   'Louvor',
  especial: 'Especial',
  retiro:   'Retiro',
}

export const typeBadge = {
  culto:    'badge-blue',
  formacao: 'badge-gold',
  jovens:   'badge-green',
  louvor:   'badge-gold',
  especial: 'badge-red',
  retiro:   'badge-green',
}

export const statusLabel = {
  confirmed: 'Confirmado',
  pending:   'Pendente',
  cancelled: 'Cancelado',
}

export const statusBadge = {
  confirmed: 'badge-green',
  pending:   'badge-gold',
  cancelled: 'badge-red',
}

export const roomStatus = {
  available: { label: 'Disponível', color: 'text-sage-600',     dot: 'bg-sage-400'     },
  occupied:  { label: 'Em uso',     color: 'text-red-500',      dot: 'bg-red-400'      },
  reserved:  { label: 'Reservado',  color: 'text-gold-600',     dot: 'bg-gold-400'     },
}

export const getInitials = (name) =>
  name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

export const avatarBg = (color) => ({
  backgroundColor: color + '20',
  color,
})

export const pct = (n, total) => total ? Math.round((n / total) * 100) : 0