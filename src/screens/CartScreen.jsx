export default function CartScreen({ cart }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  if (!cart.length) return (
    <div className="flex flex-col items-center justify-center h-full pb-16 px-6 screen-enter">
      <div
        className="w-[72px] h-[72px] rounded-[20px] flex items-center justify-center mb-5"
        style={{ background: '#1E1D23', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#353440" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
      </div>
      <p className="text-[20px] font-display font-semibold text-center mb-2" style={{ color: '#EDECF2' }}>Your cart is empty</p>
      <p className="text-[13px] font-ui text-center leading-relaxed" style={{ color: '#6E6D7E' }}>
        Browse our menu and add<br />something delicious
      </p>
    </div>
  )

  return (
    <div className="flex flex-col h-full screen-enter">
      <div className="px-4 pt-4 pb-2 shrink-0">
        <p className="text-[10px] font-ui tracking-widest uppercase mb-[2px]" style={{ color: '#6E6D7E' }}>Review</p>
        <h1 className="text-[22px] font-display font-bold" style={{ color: '#EDECF2' }}>Your Order</h1>
      </div>

      <div className="flex-1 scroll-area px-4">
        <div className="flex flex-col gap-[10px] pb-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center gap-3 p-3 rounded-[16px]"
              style={{ background: '#1E1D23', border: '1px solid rgba(255,255,255,0.055)' }}>
              <div className="w-[56px] h-[56px] rounded-[12px] overflow-hidden shrink-0">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-ui font-medium truncate" style={{ color: '#EDECF2' }}>{item.name}</p>
                <p className="text-[11px] font-ui mt-0.5" style={{ color: '#6E6D7E' }}>x{item.qty}</p>
              </div>
              <p className="text-[14px] font-ui font-bold shrink-0 gold-text">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="shrink-0 px-4 pb-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[13px] font-ui" style={{ color: '#9896A8' }}>Total</span>
          <span className="text-[22px] font-display font-bold gold-text">${total.toFixed(2)}</span>
        </div>
        <button
          className="w-full py-[14px] rounded-[16px] text-[14px] font-ui font-semibold tracking-wide"
          style={{
            background: 'linear-gradient(135deg, #D4930A, #9A6304)',
            color: '#080709',
            boxShadow: '0 4px 18px rgba(212,147,10,0.38)',
          }}
        >
          Checkout - ${total.toFixed(2)}
        </button>
      </div>
    </div>
  )
}
