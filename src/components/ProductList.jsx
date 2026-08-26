import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../redux/CartSlice'
import { plantCategories } from '../data/plantsData'
import Navbar from './Navbar'

function ProductList({ onNavigate }) {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  const isInCart = (name) => cartItems.some((item) => item.name === name)

  return (
    <div className="product-list-page">
      <Navbar onNavigate={onNavigate} />
      <h1 className="page-title">Our Plants</h1>

      {plantCategories.map((category) => (
        <section key={category.category} className="category-section">
          <h2>{category.category}</h2>
          <div className="plant-grid">
            {category.plants.map((plant) => (
              <div className="plant-card" key={plant.name}>
                <img src={plant.image} alt={plant.name} className="plant-thumb" />
                <h3>{plant.name}</h3>
                <p className="plant-price">${plant.price.toFixed(2)}</p>
                <button
                  className="add-to-cart-btn"
                  disabled={isInCart(plant.name)}
                  onClick={() => dispatch(addItem(plant))}
                >
                  {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default ProductList
