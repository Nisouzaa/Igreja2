import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isSameDay, isSameMonth, isToday, addMonths, subMonths,
  getDay, parseISO,
} from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useStore } from '@/context/store'
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri'
import { relativeDate, typeBadge, typeLabel } from '@/utils/helpers'

const DAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

function EventDot({ color }) {
  return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-0.5" style={{ backgroundColor: color }} />
}

export default function Calendar({ compact = false }) {
  const { events, selectedDate, setSelectedDate, showToast } = useStore()
  const [month, setMonth] = useState(new Date(2026, 4, 1))

  const monthStart = startOfMonth(month)
  const monthEnd   = endOfMonth(month)
  const days       = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Pad with empty slots for first week
  const startPad = getDay(monthStart)
  const padDays  = Array(startPad).fill(null)

  const getEventsForDay = (day) =>
    events.filter((e) => e.date === format(day, 'yyyy-MM-dd'))

  const selectedEvents = events.filter((e) => e.date === format(selectedDate, 'yyyy-MM-dd'))

  return (
    <div className={compact ? '' : 'flex gap-6 h-full'}>
      {/* Calendar grid */}
      <div className={`card p-5 ${compact ? '' : 'flex-1'}`}>
        {/* Month nav */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100 capitalize">
            {format(month, 'MMMM yyyy', { locale: ptBR })}
          </h2>
          <div className="flex gap-1">
            <button
              onClick={() => setMonth(subMonths(month, 1))}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-cream-100 dark:hover:bg-gray-800 hover:text-gray-700 transition-colors"
            >
              <RiArrowLeftSLine />
            </button>
            <button
              onClick={() => setMonth(new Date(2026, 4, 1))}
              className="px-2 h-7 text-xs rounded-lg text-gray-400 hover:bg-cream-100 dark:hover:bg-gray-800 hover:text-gray-700 transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={() => setMonth(addMonths(month, 1))}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-cream-100 dark:hover:bg-gray-800 hover:text-gray-700 transition-colors"
            >
              <RiArrowRightSLine />
            </button>
          </div>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 mb-2">
          {DAY_LABELS.map((d) => (
            <div key={d} className="text-center text-[10px] font-medium text-gray-400 uppercase tracking-wide py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-0.5">
          {padDays.map((_, i) => <div key={'p' + i} />)}
          {days.map((day) => {
            const dayEvents = getEventsForDay(day)
            const isSelected = isSameDay(day, selectedDate)
            const isDayToday = isToday(day)

            return (
              <motion.button
                key={day.toString()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDate(day)}
                className={`
                  cal-day p-1 gap-0.5
                  ${isDayToday ? 'today' : ''}
                  ${isSelected && !isDayToday ? 'selected' : ''}
                `}
              >
                <span className={compact ? 'text-[11px]' : 'text-xs'}>
                  {format(day, 'd')}
                </span>
                {dayEvents.length > 0 && (
                  <div className="flex gap-0.5 justify-center flex-wrap">
                    {dayEvents.slice(0, 3).map((e, i) => (
                      <EventDot key={i} color={isDayToday ? 'rgba(255,255,255,0.7)' : e.color} />
                    ))}
                  </div>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Selected day events — only in full calendar view */}
      {!compact && (
        <div className="w-72 flex flex-col gap-3">
          <div className="card p-4 flex-shrink-0">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1 capitalize">
              {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
            </h3>
            <p className="text-xs text-gray-400">{selectedEvents.length} evento(s)</p>
          </div>

          <div className="flex flex-col gap-2 overflow-y-auto">
            {selectedEvents.length === 0 && (
              <div className="card p-6 text-center">
                <p className="text-sm text-gray-400">Nenhum evento neste dia.</p>
                <p className="text-xs text-gray-300 mt-1">Clique em outro dia ou crie um evento.</p>
              </div>
            )}
            {selectedEvents.map((ev) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="card p-4 cursor-pointer hover:shadow-medium transition-shadow"
                onClick={() => showToast(`${ev.title} · ${ev.room}`)}
              >
                <div className="flex items-start gap-2.5">
                  <div className="event-accent h-full" style={{ backgroundColor: ev.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{ev.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{ev.time} – {ev.end}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{ev.room}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`badge ${typeBadge[ev.type] || 'badge-blue'}`}>{typeLabel[ev.type]}</span>
                      <span className="text-[10px] text-gray-400">{ev.confirmed} confirmados</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}