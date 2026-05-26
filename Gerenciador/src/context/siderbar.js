import { motion } from 'framer-motion'
import { useStore } from '@/context/store'
import {
  RiDashboardLine, RiCalendarLine, RiBookOpenLine, RiStarLine,
  RiGroupLine, RiDoorOpenLine, RiHeartLine, RiIdCardLine,
  RiBellLine, RiSettingsLine, RiMoonLine, RiSunLine, RiFlashlightLine,
  RiMenuFoldLine, RiMenuUnfoldLine,
} from 'react-icons/ri'

const NAV = [
  {
    section: 'Principal',
    items: [
      { id: 'dashboard',     label: 'Dashboard',      icon: RiDashboardLine,  badge: null },
      { id: 'calendario',    label: 'Calendário',     icon: RiCalendarLine,   badge: 3 },
      { id: 'cultos',        label: 'Cultos',         icon: RiBookOpenLine,   badge: null },
      { id: 'eventos',       label: 'Eventos',        icon: RiStarLine,       badge: null },
    ],
  },
  {
    section: 'Gestão',
    items: [
      { id: 'voluntarios',    label: 'Voluntários',   icon: RiGroupLine,      badge: null },
      { id: 'salas',          label: 'Salas',         icon: RiDoorOpenLine,   badge: null },
      { id: 'aconselhamento', label: 'Aconselhamento',icon: RiHeartLine,      badge: 2 },
      { id: 'membros',        label: 'Membros',       icon: RiIdCardLine,     badge: null },
    ],
  },
]

export default function Sidebar({ collapsed, onToggle }) {
  const { currentPage, setPage, darkMode, toggleDark, showToast } = useStore()

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="flex-shrink-0 bg-white dark:bg-gray-900 border-r border-cream-200 dark:border-gray-800 flex flex-col h-full overflow-hidden z-20"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-cream-100 dark:border-gray-800">
        <div className="w-9 h-9 rounded-xl bg-serenity-400 flex items-center justify-center flex-shrink-0 shadow-soft">
          <RiFlashlightLine className="text-white text-lg" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-tight">Graça Viva</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Agenda</p>
          </motion.div>
        )}
        <button
          onClick={onToggle}
          className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-cream-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors flex-shrink-0"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <RiMenuUnfoldLine /> : <RiMenuFoldLine />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-5">
        {NAV.map(({ section, items }) => (
          <div key={section}>
            {!collapsed && (
              <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-600 font-medium px-3 mb-2">
                {section}
              </p>
            )}
            <div className="space-y-0.5">
              {items.map(({ id, label, icon: Icon, badge }) => (
                <button
                  key={id}
                  onClick={() => setPage(id)}
                  className={`nav-item w-full ${currentPage === id ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon className="text-lg flex-shrink-0" />
                  {!collapsed && <span className="flex-1 text-left">{label}</span>}
                  {!collapsed && badge && (
                    <span className="badge badge-blue text-[10px] px-1.5 py-0.5">{badge}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-cream-100 dark:border-gray-800 p-2 space-y-0.5">
        <button
          onClick={toggleDark}
          className={`nav-item w-full ${collapsed ? 'justify-center' : ''}`}
          title="Alternar tema"
        >
          {darkMode ? <RiSunLine className="text-lg" /> : <RiMoonLine className="text-lg" />}
          {!collapsed && <span>{darkMode ? 'Modo claro' : 'Modo escuro'}</span>}
        </button>
        <button
          onClick={() => showToast('Configurações em breve')}
          className={`nav-item w-full ${collapsed ? 'justify-center' : ''}`}
        >
          <RiSettingsLine className="text-lg" />
          {!collapsed && <span>Configurações</span>}
        </button>

        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center gap-2.5 px-3 py-2.5 mt-1 rounded-xl hover:bg-cream-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
            onClick={() => showToast('Perfil do administrador')}
          >
            <div className="avatar w-8 h-8 text-xs bg-serenity-50 text-serenity-800 dark:bg-serenity-900 dark:text-serenity-200">PS</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 dark:text-gray-100 truncate">Pastor Silva</p>
              <p className="text-[10px] text-gray-400 truncate">Administrador</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.aside>
  )
}