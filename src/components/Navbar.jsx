import { useSelector } from 'react-redux'

function Navbar({ onNavigate }) {
  const totalQuantity = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  return (
    <nav className="navbar">
      <button className="nav-brand" onClick={() => onNavigate('landing')}>
        🌱 Paradise Nursery
      </button>
      <ul className="nav-links">
        <li>
          <button onClick={() => onNavigate('landing')}>Home</button>
        </li>
        <li>
          <button onClick={() => onNavigate('products')}>Plants</button>
        </li>
        <li>
          <button className="cart-link" onClick={() => onNavigate('cart')}>
            🛒 Cart
            <span className="cart-badge">{totalQuantity}</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
