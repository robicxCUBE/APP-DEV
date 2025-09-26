import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartSidebar({ isOpen, onClose }) {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      <div>
        <h2>Cart</h2>
        {cartItems.length === 0 && <p>Your cart is empty</p>}
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <span>{item.title} x {item.quantity}</span>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>
      {cartItems.length > 0 && (
        <div>
          <p>Total: ${total.toFixed(2)}</p>
          <button className="checkout" onClick={() => { alert("Checkout done!"); clearCart(); onClose(); }}>Checkout</button>
        </div>
      )}
    </div>
  );
}
