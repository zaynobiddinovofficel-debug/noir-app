import { useState } from 'react'
import { IcoPlus, IcoStar } from './Icons.jsx'

export default function FoodCard({ item, onAdd, delay = 0 }) {
  const [state, setState] = useState('idle') // idle | pop | done

  function handleAdd() {
    if (state !== 'idle') return
    setState('pop')
    onAdd(item)
    setTimeout(() => setState('done'), 280)
    setTimeout(() => setState('idle'), 1300)
  }

  const btnStyle = state === 'done'
    ? { background: 'linear-gradient(135deg, #22C55E, #16A34A)', boxShadow: '0 3px 14px rgba(34,197,94,0.4)' }
    : { background: 'linear-gradient(135deg, #D4930A, #9A6304)', boxShadow: '0 3px 14px rgba(212,147,10,0.38)' }

  return (
    <div
      className={`item-reveal card-lift s${Math.min(delay + 1, 9)} flex items-center gap-3 p-3 rounded-[18px] cursor-pointer`}
      style={{
        background: 'linear-gradient(135deg, #1E1D23 0%, #1A191F 100%)',
        border: '1px solid rgba(255,255,255,0.055)',
        boxShadow: '0 2px 14px rgba(0,0,0,0.38)',
      }}
    >
      {/* Thumbnail */}
      <div className="relative shrink-0 w-[70px] h-[70px] rounded-[14px] overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.92) contrast(1.05)' }}
        />
        <div
          className="absolute inset-0 rounded-[14px]"
          style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.08), rgba(0,0,0,0.28))' }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 py-0.5">
        {item.tag && (
          <span className={`${item.tagStyle} text-[9px] font-ui font-semibold px-[7px] py-[2px] rounded-[6px] tracking-wide inline-block mb-[4px]`}>
            {item.tag}
          </span>
        )}
        <div className="text-[14px] font-ui font-semibold leading-snug truncate" style={{ color: '#EDECF2' }}>
          {item.name}
        </div>
        <div className="text-[11px] font-ui leading-snug mt-[2px] truncate" style={{ color: '#6E6D7E' }}>
          {item.desc}
        </div>
        <div className="flex items-center gap-[6px] mt-[5px]">
          <IcoStar />
          <span className="text-[10px] font-ui" style={{ color: '#9896A8' }}>4.8</span>
          <span className="text-[10px]" style={{ color: '#353440' }}>·</span>
          <span className="text-[10px] font-ui" style={{ color: '#9896A8' }}>{item.kcal} kcal</span>
        </div>
      </div>

      {/* Price + Add */}
      <div className="flex flex-col items-end gap-[7px] shrink-0">
        <span className="text-[15px] font-ui font-bold gold-text">
          ${item.price.toFixed(2)}
        </span>
        <button
          onClick={handleAdd}
          className={`plus-btn w-[32px] h-[32px] rounded-[10px] flex items-center justify-center ${state === 'pop' ? 'pop' : ''}`}
          style={btnStyle}
          aria-label={`Add ${item.name}`}
        >
          <IcoPlus checked={state === 'done'} />
        </button>
      </div>
    </div>
  )
}
