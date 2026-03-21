import { useState } from 'react'
import './App.css'
import HomeScreen from './screens/HomeScreen.jsx'
import CartScreen from './screens/CartScreen.jsx'
import QRScreen from './screens/QRScreen.jsx'
import ProfileScreen from './screens/ProfileScreen.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const [active, setActive] = useState('home')
  const [cart, setCart] = useState([])

  function handleAdd(item) {
    setCart(prev => {
      const idx = prev.findIndex(i => i.id === item.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        return next
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  function renderScreen() {
    switch (active) {
      case 'home':
      case 'menu':
        return <HomeScreen onAdd={handleAdd} />
      case 'qr':
        return <QRScreen />
      case 'cart':
        return <CartScreen cart={cart} />
      case 'profile':
        return <ProfileScreen />
      default:
        return <HomeScreen onAdd={handleAdd} />
    }
  }

  return (
    <div className="app-frame">
      <div className="app-glow" />
      <div className="app-glow-2" />

      <div className="app-body">
        {renderScreen()}
      </div>

      <BottomNav active={active} onNav={setActive} cartCount={cartCount} />
    </div>
  )
}
