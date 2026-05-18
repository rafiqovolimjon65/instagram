import { useState } from 'react'
import { Settings, Moon, Sun, Bookmark, Activity, QrCode, LogOut, X } from 'lucide-react'

export default function MoreMenu({ onClose, onLogout }) {
  const [darkMode, setDarkMode] = useState(true)

  const items = [
    { icon: Settings, label: 'Sozlamalar', action: null },
    { icon: Activity, label: 'Faoliyatingiz', action: null },
    { icon: Bookmark, label: 'Saqlangan', action: null },
    { icon: QrCode, label: 'QR kod', action: null },
    {
      icon: darkMode ? Sun : Moon,
      label: darkMode ? 'Yorug\' rejim' : 'Qorong\'u rejim',
      action: () => setDarkMode(d => !d),
      toggle: true,
      value: darkMode,
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-end lg:justify-start"
      onClick={onClose}
    >
      <div
        className="bg-[#262626] rounded-t-2xl lg:rounded-2xl w-full lg:w-64 lg:ml-3 lg:mb-16 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#363636]">
          <span className="text-white font-semibold">Ko'proq</span>
          <button onClick={onClose} className="text-[#737373]"><X size={18} /></button>
        </div>

        <div className="py-2">
          {items.map(({ icon: Icon, label, action, toggle, value }) => (
            <button
              key={label}
              onClick={action || undefined}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#363636] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-white" />
                <span className="text-white text-sm">{label}</span>
              </div>
              {toggle && (
                <div className={`w-10 h-6 rounded-full transition-colors relative ${value ? 'bg-[#0095f6]' : 'bg-[#363636]'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-5' : 'translate-x-1'}`} />
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="border-t border-[#363636]">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#363636] transition-colors"
          >
            <LogOut size={20} className="text-white" />
            <span className="text-white text-sm">Chiqish</span>
          </button>
        </div>
      </div>
    </div>
  )
}
