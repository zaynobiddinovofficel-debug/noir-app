import QRVisual from '../components/QRVisual.jsx'
import { USER } from '../data/data.js'
import { IcoWallet, IcoGift, IcoCheck } from '../components/Icons.jsx'

const PERKS = [
  'Priority table reservations',
  'Exclusive seasonal menus',
  'Birthday surprise dessert',
  'Free delivery on all orders',
]

export default function QRScreen() {
  const { name, code, wallet, bonus, level, since, nextAt } = USER
  const pct = Math.min((bonus / nextAt) * 100, 100)

  return (
    <div className="flex flex-col h-full scroll-area screen-enter">
      <div className="px-4 pt-4 pb-5 flex flex-col gap-4">

        {/* ── HEADER ───────────────────────────────── */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-ui tracking-widest uppercase mb-[3px]" style={{ color: '#6E6D7E' }}>
              Sodiqlik kartasi
            </p>
            <h1 className="text-[24px] font-display font-bold leading-tight" style={{ color: '#EDECF2' }}>
              Bonuslarim
            </h1>
          </div>
          <div
            className="flex items-center gap-[6px] px-[10px] py-[5px] rounded-[10px]"
            style={{
              background: 'rgba(212,147,10,0.12)',
              border: '1px solid rgba(212,147,10,0.28)',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#D4930A">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-[11px] font-ui font-semibold gold-text">Gold</span>
          </div>
        </div>

        {/* ── MEMBER CARD ──────────────────────────── */}
        <div
          className="relative rounded-[22px] p-5 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #1C1807 0%, #201C0E 60%, #181508 100%)',
            border: '1px solid rgba(212,147,10,0.22)',
            boxShadow: '0 8px 32px rgba(212,147,10,0.1), inset 0 1px 0 rgba(245,194,48,0.12)',
          }}
        >
          {/* decorative glow blobs */}
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(212,147,10,0.18), transparent 70%)' }} />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(212,147,10,0.1), transparent 70%)' }} />

          <div className="relative z-10 flex items-start justify-between mb-[18px]">
            <div>
              <p className="text-[9px] font-ui tracking-[0.25em] uppercase mb-[3px]" style={{ color: 'rgba(212,147,10,0.55)' }}>
                Member
              </p>
              <p className="text-[16px] font-ui font-semibold" style={{ color: '#F5E8C0' }}>
                {name}
              </p>
              <p className="text-[10px] font-ui mt-[2px]" style={{ color: 'rgba(212,147,10,0.45)' }}>
                {since}
              </p>
            </div>
            <div
              className="w-10 h-10 rounded-[12px] flex items-center justify-center"
              style={{ background: 'rgba(212,147,10,0.18)', border: '1px solid rgba(212,147,10,0.3)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M5 12C5 7 12 5 12 12C12 5 19 7 19 12C19 17 12 20 12 20C12 20 5 17 5 12Z" fill="#D4930A" />
              </svg>
            </div>
          </div>

          <p
            className="relative z-10 text-[21px] font-mono font-medium tracking-[0.18em] mb-[4px]"
            style={{ color: '#F5E8C0' }}
          >
            {code}
          </p>
          <p className="relative z-10 text-[9px] font-ui tracking-widest uppercase" style={{ color: 'rgba(212,147,10,0.45)' }}>
            {level}
          </p>
        </div>

        {/* ── QR BLOCK ─────────────────────────────── */}
        <div
          className="rounded-[22px] p-4 flex flex-col items-center"
          style={{ background: '#141318', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-[10px] font-ui tracking-widest uppercase mb-4" style={{ color: '#4E4D5C' }}>
            QR orqali buyurtma bering
          </p>
          <div style={{ boxShadow: '0 8px 28px rgba(0,0,0,0.55)' }}>
            <QRVisual />
          </div>
          <p className="text-[11px] font-ui text-center mt-4 leading-relaxed" style={{ color: '#6E6D7E' }}>
            Ofitsiantga ko'rsating yoki<br />terminalda skaner qiling
          </p>
        </div>

        {/* ── WALLET + BONUS TILES ─────────────────── */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bonus-tile">
            <div className="flex items-center gap-2 mb-2">
              <IcoWallet />
              <span className="text-[9px] font-ui tracking-widest uppercase" style={{ color: '#6E6D7E' }}>Hamyon</span>
            </div>
            <p className="text-[22px] font-ui font-bold leading-none" style={{ color: '#EDECF2' }}>
              ${wallet.toFixed(2)}
            </p>
            <p className="text-[10px] font-ui mt-[4px]" style={{ color: '#4E4D5C' }}>
              Available
            </p>
          </div>
          <div className="bonus-tile-gold">
            <div className="flex items-center gap-2 mb-2">
              <IcoGift />
            <span className="text-[9px] font-ui tracking-widest uppercase" style={{ color: 'rgba(212,147,10,0.6)' }}>Bonus</span>
            </div>
            <p className="text-[22px] font-ui font-bold leading-none gold-text">
              {bonus}
            </p>
            <p className="text-[10px] font-ui mt-[4px]" style={{ color: 'rgba(212,147,10,0.45)' }}>
              Points
            </p>
          </div>
        </div>

        {/* ── PROGRESS ─────────────────────────────── */}
        <div
          className="rounded-[18px] p-4"
          style={{ background: '#141318', border: '1px solid rgba(255,255,255,0.055)' }}
        >
          <div className="flex items-center justify-between mb-[10px]">
            <span className="text-[12px] font-ui font-medium" style={{ color: '#C5C3D0' }}>
              Keyingi sovga
            </span>
            <span className="text-[11px] font-ui" style={{ color: '#6E6D7E' }}>
              {bonus} / {nextAt} pts
            </span>
          </div>
          <div className="h-[7px] rounded-full overflow-hidden" style={{ background: '#252430' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, #9A6304, #D4930A, #F5C230)',
                boxShadow: '0 0 8px rgba(212,147,10,0.5)',
              }}
            />
          </div>
          <p className="text-[10px] font-ui mt-[6px]" style={{ color: '#4E4D5C' }}>
            Yana {nextAt - bonus} ball to'plang va sovga oling
          </p>
        </div>

        {/* ── PERKS ────────────────────────────────── */}
        <div
          className="rounded-[18px] p-4"
          style={{ background: '#141318', border: '1px solid rgba(255,255,255,0.055)' }}
        >
          <p className="text-[12px] font-ui font-semibold mb-[12px]" style={{ color: '#EDECF2' }}>
            Oltin mehmon imtiyozlari
          </p>
          <div className="flex flex-col gap-[10px]">
            {PERKS.map((p, i) => (
              <div key={i} className="flex items-center gap-[10px]">
                <div
                  className="w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(212,147,10,0.14)', border: '1px solid rgba(212,147,10,0.28)' }}
                >
                  <IcoCheck />
                </div>
                <span className="text-[12px] font-ui" style={{ color: '#9896A8' }}>{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* bottom spacer so content clears the nav */}
        <div className="h-2" />
      </div>
    </div>
  )
}
