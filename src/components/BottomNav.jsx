import { IcoHome, IcoMenu, IcoQR, IcoCart, IcoProfile } from './Icons.jsx'

const NAV = [
  { id: 'home',    label: 'Home',    Icon: IcoHome },
  { id: 'menu',    label: 'Menu',    Icon: IcoMenu },
  { id: 'qr',      label: '',        Icon: IcoQR,  isQR: true },
  { id: 'cart',    label: 'Cart',    Icon: IcoCart },
  { id: 'profile', label: 'Profile', Icon: IcoProfile },
]

export default function BottomNav({ active, onNav, cartCount }) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 h-[66px] flex items-center justify-around px-2 z-50"
      style={{
        background: 'linear-gradient(to top, #080709 55%, rgba(8,7,9,0.92))',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {NAV.map(({ id, label, Icon, isQR }) => {
        const on = active === id

        if (isQR) {
          return (
            <button
              key={id}
              onClick={() => onNav(id)}
              className="flex flex-col items-center -mt-5"
            >
              <div
                className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center transition-all duration-300"
                style={on ? {
                  background: 'linear-gradient(145deg, #D4930A, #9A6304)',
                  boxShadow: '0 6px 22px rgba(212,147,10,0.45)',
                } : {
                  background: '#1E1D23',
                  border: '1px solid rgba(255,255,255,0.09)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.4)',
                }}
              >
                <IcoQR on={on} size={22} />
              </div>
              <span className="text-[9px] font-ui mt-[3px]" style={{ color: on ? '#D4930A' : '#4E4D5C' }}>
                QR
              </span>
            </button>
          )
        }

        return (
          <button
            key={id}
            onClick={() => onNav(id)}
            className="relative flex flex-col items-center gap-[3px] px-3 py-1"
          >
            <Icon on={on} />
            {on && <span className="nav-dot absolute" />}
            <span
              className="text-[9px] font-ui font-medium transition-colors duration-200"
              style={{ color: on ? '#D4930A' : '#4E4D5C' }}
            >
              {label}
            </span>

            {/* cart badge */}
            {id === 'cart' && cartCount > 0 && (
              <span
                className="absolute -top-0.5 right-1.5 w-[15px] h-[15px] rounded-full text-[8px] font-ui font-bold flex items-center justify-center pulse-ring"
                style={{ background: '#D4930A', color: '#080709' }}
              >
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
