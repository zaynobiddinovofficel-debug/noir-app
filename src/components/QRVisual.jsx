/*
  Renders a purely decorative QR-like grid that looks convincing.
  Uses a seeded noise function so it's deterministic (same input → same output).
*/

const COLS = 29   // must be odd for centre alignment

function seeded(col, row) {
  const v = Math.sin(col * 127.1 + row * 311.7 + 17.0) * 43758.5453123
  return v - Math.floor(v)
}

// Returns true if (col,row) is inside any of the 3 finder patterns
function inFinder(col, row) {
  const size = COLS
  const zones = [
    { ox: 0,        oy: 0 },
    { ox: size - 7, oy: 0 },
    { ox: 0,        oy: size - 7 },
  ]
  for (const { ox, oy } of zones) {
    const c = col - ox, r = row - oy
    if (c >= 0 && c < 7 && r >= 0 && r < 7) return true
  }
  return false
}

// Returns whether a finder-pattern cell should be dark
function finderDark(col, row) {
  const size = COLS
  const zones = [
    { ox: 0,        oy: 0 },
    { ox: size - 7, oy: 0 },
    { ox: 0,        oy: size - 7 },
  ]
  for (const { ox, oy } of zones) {
    const c = col - ox, r = row - oy
    if (c < 0 || c >= 7 || r < 0 || r >= 7) continue
    // outer ring
    if (c === 0 || c === 6 || r === 0 || r === 6) return true
    // inner square
    if (c >= 2 && c <= 4 && r >= 2 && r <= 4) return true
    // gap
    return false
  }
  return false
}

// Alignment pattern in bottom-right area
function inAlignment(col, row) {
  const cx = COLS - 9, cy = COLS - 9
  return Math.abs(col - cx) <= 2 && Math.abs(row - cy) <= 2
}

function alignDark(col, row) {
  const cx = COLS - 9, cy = COLS - 9
  const dc = Math.abs(col - cx), dr = Math.abs(row - cy)
  if (dc === 2 || dr === 2) return true
  if (dc === 0 && dr === 0) return true
  return false
}

const CELL = 7  // px per cell

export default function QRVisual() {
  const cells = []
  for (let r = 0; r < COLS; r++) {
    for (let c = 0; c < COLS; c++) {
      let dark
      if (inFinder(c, r)) {
        dark = finderDark(c, r)
      } else if (inAlignment(c, r)) {
        dark = alignDark(c, r)
      } else {
        dark = seeded(c, r) > 0.45
      }
      if (dark) cells.push({ c, r })
    }
  }

  const size = COLS * CELL

  return (
    <div className="qr-container inline-block" style={{ boxShadow: '0 0 0 2px rgba(0,0,0,0.1)' }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        {cells.map(({ c, r }) => (
          <rect
            key={`${c}-${r}`}
            x={c * CELL + 0.8}
            y={r * CELL + 0.8}
            width={CELL - 1.6}
            height={CELL - 1.6}
            rx="1.1"
            fill="#1a1308"
          />
        ))}
      </svg>

      {/* Centre logo cutout */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="w-9 h-9 rounded-[10px] flex items-center justify-center"
          style={{ background: '#F7F2E6' }}
        >
          <div
            className="w-7 h-7 rounded-[8px] flex items-center justify-center"
            style={{ background: 'linear-gradient(145deg, #D4930A, #9A6304)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12C5 7 12 5 12 12C12 5 19 7 19 12C19 17 12 20 12 20C12 20 5 17 5 12Z" fill="#F7F2E6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scan beam */}
      <div
        className="scan-beam absolute left-[10px] right-[10px] h-[2px] rounded-full pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(212,147,10,0.9) 40%, rgba(245,194,48,1) 50%, rgba(212,147,10,0.9) 60%, transparent 100%)',
          filter: 'blur(0.5px)',
          boxShadow: '0 0 8px 2px rgba(212,147,10,0.4)',
        }}
      />
    </div>
  )
}
