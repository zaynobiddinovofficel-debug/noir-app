import { USER } from '../data/data.js'
import { IcoChevron } from '../components/Icons.jsx'

const ROWS = [
  { icon: '📋', label: 'Buyurtmalar tarixi' },
  { icon: '📍', label: 'Manzillar' },
  { icon: '💳', label: "To'lov usullari" },
  { icon: '🔔', label: 'Bildirishnomalar' },
  { icon: '🌍', label: 'Til va hudud' },
  { icon: '💬', label: 'Yordam' },
  { icon: '🔐', label: 'Maxfiylik' },
]

export default function ProfileScreen() {
  const { name, level, since, wallet, bonus } = USER
  return (
    <div className="flex flex-col h-full scroll-area screen-enter">
      <div className="px-4 pt-4 pb-5 flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-ui tracking-widest uppercase mb-[2px]" style={{ color: '#6E6D7E' }}>Profil</p>
          <h1 className="text-[22px] font-display font-bold" style={{ color: '#EDECF2' }}>Shaxsiy kabinet</h1>
        </div>

        {/* Avatar row */}
        <div className="flex items-center gap-4 p-4 rounded-[18px]"
          style={{ background: '#1E1D23', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-[22px] font-display font-bold shrink-0"
            style={{ background: 'linear-gradient(135deg, #D4930A, #9A6304)', color: '#080709' }}>
            {name[0]}
          </div>
          <div className="flex-1">
            <p className="text-[15px] font-ui font-semibold" style={{ color: '#EDECF2' }}>{name}</p>
            <p className="text-[11px] font-ui" style={{ color: '#6E6D7E' }}>{level}</p>
            <p className="text-[10px] font-ui mt-[1px]" style={{ color: '#4E4D5C' }}>{since}</p>
          </div>
          <button className="w-8 h-8 rounded-[10px] flex items-center justify-center"
            style={{ background: '#252430', border: '1px solid rgba(255,255,255,0.07)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6E6D7E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4z" />
            </svg>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { l: 'Hamyon', v: `$${wallet.toFixed(2)}`, gold: false },
            { l: 'Bonus ball', v: `${bonus}`, gold: true },
          ].map(({ l, v, gold }) => (
            <div key={l} className="rounded-[16px] p-3.5 text-center"
              style={gold
                ? { background: 'rgba(212,147,10,0.1)', border: '1px solid rgba(212,147,10,0.2)' }
                : { background: '#1E1D23', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className={`text-[22px] font-ui font-bold ${gold ? 'gold-text' : ''}`} style={gold ? {} : { color: '#EDECF2' }}>{v}</p>
              <p className="text-[10px] font-ui tracking-wider uppercase mt-[3px]" style={{ color: gold ? 'rgba(212,147,10,0.5)' : '#4E4D5C' }}>{l}</p>
            </div>
          ))}
        </div>

        {/* Settings list */}
        <div className="rounded-[18px] overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.055)' }}>
          {ROWS.map((r, i) => (
            <button key={r.label}
              className="w-full flex items-center gap-3 px-4 py-[13px] text-left"
              style={{
                background: '#1E1D23',
                borderBottom: i < ROWS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}>
              <span className="text-[15px]">{r.icon}</span>
              <span className="flex-1 text-[13px] font-ui font-medium" style={{ color: '#C5C3D0' }}>{r.label}</span>
              <IcoChevron />
            </button>
          ))}
        </div>

        <div className="h-2" />
      </div>
    </div>
  )
}
