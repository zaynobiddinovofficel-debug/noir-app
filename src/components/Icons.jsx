/* All icons are pure SVG, no external deps */

export function IcoHome({ on }) {
  const c = on ? '#D4930A' : '#4E4D5C'
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20a1 1 0 001 1h4M19 10V20a1 1 0 01-1 1h-4M9 21V15a1 1 0 011-1h4a1 1 0 011 1v6" />
    </svg>
  )
}

export function IcoMenu({ on }) {
  const c = on ? '#D4930A' : '#4E4D5C'
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  )
}

export function IcoQR({ on, size = 20 }) {
  const c = on ? '#D4930A' : '#4E4D5C'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* TL finder */}
      <rect x="2.5" y="2.5" width="8" height="8" rx="1.5" stroke={c} strokeWidth="1.7" fill="none" />
      <rect x="5" y="5" width="3" height="3" rx="0.5" fill={c} />
      {/* TR finder */}
      <rect x="13.5" y="2.5" width="8" height="8" rx="1.5" stroke={c} strokeWidth="1.7" fill="none" />
      <rect x="16" y="5" width="3" height="3" rx="0.5" fill={c} />
      {/* BL finder */}
      <rect x="2.5" y="13.5" width="8" height="8" rx="1.5" stroke={c} strokeWidth="1.7" fill="none" />
      <rect x="5" y="16" width="3" height="3" rx="0.5" fill={c} />
      {/* data dots */}
      <rect x="14" y="14" width="2.5" height="2.5" rx="0.4" fill={c} />
      <rect x="18" y="14" width="3.5" height="2.5" rx="0.4" fill={c} />
      <rect x="14" y="18" width="3.5" height="3.5" rx="0.4" fill={c} />
      <rect x="19.5" y="18" width="2" height="3.5" rx="0.4" fill={c} />
    </svg>
  )
}

export function IcoCart({ on }) {
  const c = on ? '#D4930A' : '#4E4D5C'
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

export function IcoProfile({ on }) {
  const c = on ? '#D4930A' : '#4E4D5C'
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.866 3.582-7 8-7s8 3.134 8 7" />
    </svg>
  )
}

export function IcoPlus({ checked }) {
  if (checked) {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#080709" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13l4 4L19 7" />
      </svg>
    )
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#080709" strokeWidth="2.8" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function IcoPin() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#D4930A">
      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  )
}

export function IcoInfo() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#4E4D5C" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8.5v.5m0 3v4" />
    </svg>
  )
}

export function IcoStar() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="#D4930A">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export function IcoWallet() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D4930A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2.5" />
      <path d="M16 14h.01M2 11h20M2 7l4-4h12l4 4" />
    </svg>
  )
}

export function IcoGift() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D4930A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="13" rx="2" />
      <path d="M12 8v13M3 13h18" />
      <path d="M8 8c-1.7 0-3-1.34-3-3S6.34 2 8 2c2 0 4 2 4 6M16 8c1.7 0 3-1.34 3-3S17.66 2 16 2c-2 0-4 2-4 6" />
    </svg>
  )
}

export function IcoChevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4E4D5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function IcoCheck() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#D4930A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}
