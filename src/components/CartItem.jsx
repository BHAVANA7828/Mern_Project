import { useCart } from '../context/CartContext'
import './CartItem.css'

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value)
    updateQuantity(item.id, newQuantity)
  }

  const incrementQuantity = () => {
    updateQuantity(item.id, item.quantity + 1)
  }

  const decrementQuantity = () => {
    updateQuantity(item.id, item.quantity - 1)
  }

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p className="cart-item-category">{item.category}</p>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>
      
      <div className="cart-item-quantity">
        <button onClick={decrementQuantity} className="quantity-btn">-</button>
        <input
          type="number"
          value={item.quantity}
          onChange={handleQuantityChange}
          min="1"
          className="quantity-input"
        />
        <button onClick={incrementQuantity} className="quantity-btn">+</button>
      </div>
      
      <div className="cart-item-total">
        <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      
      <button
        onClick={() => removeFromCart(item.id)}
        className="remove-btn"
        title="Remove from cart"
      >
        ✕
      </button>
    </div>
  )
}

export default CartItem