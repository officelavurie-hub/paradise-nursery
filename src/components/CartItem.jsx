import { useDispatch, useSelector } from 'react-redux'
import { removeItem, updateQuantity } from '../redux/CartSlice'
import Navbar from './Navbar'

function CartItem({ onNavigate }) {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    alert('Checkout functionality coming soon!')
  }

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
    } else {
      dispatch(removeItem(item.name))
    }
  }

  return (
    <div className="cart-page">
      <Navbar onNavigate={onNavigate} />
      <h1 className="page-title">Your Cart</h1>

      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} className="cart-item-thumb" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
                <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                <div className="quantity-controls">
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
              </div>
              <button className="delete-btn" onClick={() => dispatch(removeItem(item.name))}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-summary">
        <h2>Total: ${totalAmount.toFixed(2)}</h2>
        <div className="cart-actions">
          <button className="continue-btn" onClick={() => onNavigate('products')}>
            Continue Shopping
          </button>
          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={items.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
