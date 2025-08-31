import React from 'react';
import { useCart } from '../../context/CartContext';

const Cart = () => {
  const cartContext = useContext(CartContext);
  const { cart, removeFromCart } = cartContext;

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      
      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.product.id} className="cart-item">
              <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                <p className="cart-item-quantity">Quantity: {item.quantity}</p>
                <button 
                  className="remove-item"
                  onClick={() => removeFromCart(item.product.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          
          <div className="cart-total">
            <h3>Total: ${cart.total.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
