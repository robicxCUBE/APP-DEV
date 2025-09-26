import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails({ product, onClose, isBuyNow }) {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  const handlePurchase = () => {
    addToCart({ ...product, quantity });
    onClose(); // close modal
    alert(`Added ${quantity} x ${product.title} to cart!`);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close" onClick={onClose}>X</button>
        <img src={product.thumbnail} alt={product.title} />
        <div className="details">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p style={{ fontWeight: 'bold', marginTop: '8px' }}>${product.price}</p>

          {isBuyNow && (
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <label>
                Quantity:
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{ width: '60px', marginLeft: '6px', padding: '4px' }}
                />
              </label>
              <p>Total: <strong>${(product.price * quantity).toFixed(2)}</strong></p>
            </div>
          )}

          <button
            className="add-to-cart"
            onClick={handlePurchase}
            style={{ marginTop: '16px' }}
          >
            {isBuyNow ? "Confirm Purchase" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
