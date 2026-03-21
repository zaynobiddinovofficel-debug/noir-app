import { useState } from 'react'
import { MENU, CATS, TABS } from '../data/data.js'
import FoodCard from '../components/FoodCard.jsx'
import { IcoPin, IcoInfo } from '../components/Icons.jsx'

export default function HomeScreen({ onAdd }) {
  const [tab,  setTab]  = useState('Yetkazib berish')
  const [cat,  setCat]  = useState('Barchasi')

  const items = cat === 'Barchasi' ? MENU : MENU.filter(i => i.cat === cat)

  return (
    <div className="flex flex-col h-full screen-enter">

      {/* ── STICKY HEADER ─────────────────────────────── */}
      <div
        className="shrink-0 px-4 pt-4 pb-3 z-10"
        style={{ background: 'linear-gradient(to bottom, #080709 82%, transparent)' }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-[14px]">
          <div className="flex items-center gap-[10px]">
            <div
              className="w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(145deg, #D4930A, #9A6304)', boxShadow: '0 3px 12px rgba(212,147,10,0.35)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12C5 7 12 5 12 12C12 5 19 7 19 12C19 17 12 20 12 20C12 20 5 17 5 12Z" fill="#080709" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-ui tracking-widest uppercase" style={{ color: '#6E6D7E' }}>
                Xush kelibsiz
              </p>
              <p className="text-[17px] font-display font-semibold leading-tight tracking-wide" style={{ color: '#EDECF2' }}>
                Rayhon milliy taomlari
              </p>
            </div>
          </div>
          <button
            className="w-8 h-8 rounded-[10px] flex items-center justify-center"
            style={{ background: '#1E1D23', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <IcoInfo />
          </button>
        </div>

        {/* Location card */}
        <div
          className="flex items-center gap-[10px] px-3 py-[10px] rounded-[14px] mb-[12px]"
          style={{ background: '#1E1D23', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <IcoPin />
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-ui font-medium truncate" style={{ color: '#C5C3D0' }}>
              Rayhon - Chorsu bozor yonida
            </p>
            <p className="text-[10px] font-ui truncate" style={{ color: '#6E6D7E' }}>
              Beruniy ko'chasi 14, Toshkent
            </p>
          </div>
          <span
            className="text-[9px] font-ui font-semibold px-[7px] py-[3px] rounded-full tracking-wide shrink-0"
            style={{ background: 'rgba(34,197,94,0.13)', color: '#4ADE80', border: '1px solid rgba(34,197,94,0.22)' }}
          >
            Open
          </span>
        </div>

        {/* Service tabs */}
        <div
          className="flex p-[3px] rounded-[13px] gap-[3px] mb-[12px]"
          style={{ background: '#141318', border: '1px solid rgba(255,255,255,0.055)' }}
        >
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-[8px] rounded-[10px] text-[11px] font-ui tracking-wide transition-all duration-200 ${tab === t ? 'seg-active' : ''}`}
              style={tab !== t ? { color: '#6E6D7E' } : {}}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Category pills */}
        <div className="flex gap-[6px] overflow-x-auto pb-[2px]" style={{ scrollbarWidth: 'none' }}>
          {CATS.map(c => {
            const on = cat === c
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="shrink-0 px-[12px] py-[6px] rounded-full text-[11px] font-ui font-medium tracking-wide transition-all duration-200"
                style={on ? {
                  background: 'linear-gradient(135deg, #D4930A, #9A6304)',
                  color: '#080709',
                  boxShadow: '0 2px 10px rgba(212,147,10,0.32)',
                } : {
                  background: '#1E1D23',
                  color: '#6E6D7E',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {c}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── SECTION LABEL ────────────────────────────── */}
      <div className="flex items-baseline justify-between px-4 mb-[10px] shrink-0">
        <div>
          <p className="text-[9px] font-ui tracking-widest uppercase" style={{ color: '#4E4D5C' }}>
            Bugungi tanlov
          </p>
          <p className="text-[18px] font-display font-semibold" style={{ color: '#EDECF2' }}>
            {cat === 'Barchasi' ? 'Barcha taomlar' : cat}
          </p>
        </div>
        <span className="text-[11px] font-ui" style={{ color: '#4E4D5C' }}>
          {items.length} items
        </span>
      </div>

      {/* ── SCROLLABLE FOOD LIST ──────────────────────── */}
      <div className="flex-1 scroll-area px-4">
        <div className="flex flex-col gap-[10px] pb-5">
          {items.map((item, i) => (
            <FoodCard key={item.id} item={item} onAdd={onAdd} delay={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
