import { useState } from 'react'
import AboutUs from './components/AboutUs'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'
import './App.css'

function App() {
  const [page, setPage] = useState('landing')

  if (page === 'products') {
    return <ProductList onNavigate={setPage} />
  }

  if (page === 'cart') {
    return <CartItem onNavigate={setPage} />
  }

  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <h1 className="brand-title">Paradise Nursery</h1>
        <p className="brand-tagline">Where Green Meets Serenity</p>
        <button className="get-started-btn" onClick={() => setPage('products')}>
          Get Started
        </button>
      </div>
      <AboutUs />
    </div>
  )
}

export default App
