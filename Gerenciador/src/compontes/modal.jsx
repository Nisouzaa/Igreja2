import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '@/context/store'
import { RiCloseLine } from 'react-icons/ri'
import { useState } from 'react'
import { format } from 'date-fns'

const today = new Date(2026, 4, 25)

function NewEventModal({ onClose }) {
  const { addEvent, showToast } = useStore()
  const [form, setForm] = useState({
    title: '', type: 'culto', date: format(today, 'yyyy-MM-dd'),
    time: '09:00', end: '11:00', room: 'Sala Principal', leader: 'Pastor Silva', capacity: 300,
  })

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.title.trim()) { showToast('Informe o nome do evento', 'error'); return }
    addEvent({ ...form, color: '#7BA7C4' })
    showToast('Evento criado com sucesso!')
    onClose()
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Novo Evento</h2>
        <button onClick={onClose} className="btn btn-ghost p-1.5"><RiCloseLine className="text-lg" /></button>
      </div>

      <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-1">
        <div>
          <label className="label">Tipo de evento</label>
          <select className="select" value={form.type} onChange={(e) => set('type', e.target.value)}>
            <option value="culto">Culto</option>
            <option value="formacao">Formação / Escola Bíblica</option>
            <option value="jovens">Jovens</option>
            <option value="louvor">Louvor / Ensaio</option>
            <option value="especial">Evento Especial</option>
            <option value="retiro">Retiro</option>
          </select>
        </div>
        <div>
          <label className="label">Nome do evento</label>
          <input className="input" placeholder="Ex: Culto Dominical" value={form.title} onChange={(e) => set('title', e.target.value)} />
        </div>
        <div>
          <label className="label">Data</label>
          <input type="date" className="input" value={form.date} onChange={(e) => set('date', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Início</label>
            <input type="time" className="input" value={form.time} onChange={(e) => set('time', e.target.value)} />
          </div>
          <div>
            <label className="label">Término</label>
            <input type="time" className="input" value={form.end} onChange={(e) => set('end', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label">Local / Sala</label>
          <select className="select" value={form.room} onChange={(e) => set('room', e.target.value)}>
            <option>Sala Principal</option>
            <option>Sala 2</option>
            <option>Auditório</option>
            <option>Sala de Oração</option>
            <option>Sala Infantil</option>
            <option>Sítio da Igreja</option>
          </select>
        </div>
        <div>
          <label className="label">Responsável</label>
          <select className="select" value={form.leader} onChange={(e) => set('leader', e.target.value)}>
            <option>Pastor Silva</option>
            <option>Pastor André</option>
            <option>Diácono Paulo</option>
            <option>Líder Bruna</option>
            <option>Maria Alves</option>
          </select>
        </div>
        <div>
          <label className="label">Capacidade</label>
          <input type="number" className="input" value={form.capacity} onChange={(e) => set('capacity', Number(e.target.value))} />
        </div>
      </div>

      <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-cream-100 dark:border-gray-800">
        <button className="btn btn-secondary" onClick={onClose}>Cancelar</button>
        <button className="btn btn-primary" onClick={handleSave}>Salvar evento</button>
      </div>
    </>
  )
}

function NewCounselingModal({ onClose }) {
  const { addCounseling, showToast } = useStore()
  const [form, setForm] = useState({
    name: '', date: format(today, 'yyyy-MM-dd'), time: '09:00',
    pastor: 'Pastor Silva', subject: '', avatar: '??', color: '#7BA7C4',
  })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.name.trim()) { showToast('Informe o nome do solicitante', 'error'); return }
    const initials = form.name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()
    addCounseling({ ...form, avatar: initials })
    showToast('Aconselhamento agendado!')
    onClose()
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Agendar Aconselhamento</h2>
        <button onClick={onClose} className="btn btn-ghost p-1.5"><RiCloseLine className="text-lg" /></button>
      </div>
      <div className="space-y-4">
        <div>
          <label className="label">Nome do solicitante</label>
          <input className="input" placeholder="Nome completo" value={form.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div>
          <label className="label">Assunto</label>
          <input className="input" placeholder="Ex: Orientação familiar" value={form.subject} onChange={(e) => set('subject', e.target.value)} />
        </div>
        <div>
          <label className="label">Data</label>
          <input type="date" className="input" value={form.date} onChange={(e) => set('date', e.target.value)} />
        </div>
        <div>
          <label className="label">Horário</label>
          <input type="time" className="input" value={form.time} onChange={(e) => set('time', e.target.value)} />
        </div>
        <div>
          <label className="label">Pastor responsável</label>
          <select className="select" value={form.pastor} onChange={(e) => set('pastor', e.target.value)}>
            <option>Pastor Silva</option>
            <option>Pastor André</option>
          </select>
        </div>
      </div>
      <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-cream-100 dark:border-gray-800">
        <button className="btn btn-secondary" onClick={onClose}>Cancelar</button>
        <button className="btn btn-primary" onClick={handleSave}>Agendar</button>
      </div>
    </>
  )
}

export default function Modal() {
  const { modalOpen, closeModal } = useStore()

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-medium border border-cream-200 dark:border-gray-800 p-6 w-full max-w-md"
          >
            {modalOpen === 'new-event' && <NewEventModal onClose={closeModal} />}
            {modalOpen === 'new-counseling' && <NewCounselingModal onClose={closeModal} />}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}