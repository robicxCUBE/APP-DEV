import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product, onClick, onBuyNow }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      className="product-card"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        onClick={() => onClick(product)}
        style={{ cursor: 'pointer' }}
      />
      <h2>{product.title}</h2>
      <p style={{ fontSize: '14px', color: '#555', marginBottom: '8px' }}>
        {product.description.length > 60
          ? product.description.slice(0, 60) + "..."
          : product.description}
      </p>
      <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>${product.price}</p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          style={{
            flex: 1,
            padding: '8px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: '#2563eb',
            color: 'white',
            cursor: 'pointer'
          }}
          onClick={(e) => {
            e.stopPropagation(); // prevent modal opening
            addToCart(product);
          }}
        >
          Add to Cart
        </button>
        <button
          style={{
            flex: 1,
            padding: '8px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: '#10b981',
            color: 'white',
            cursor: 'pointer'
          }}
          onClick={(e) => {
            e.stopPropagation();
            onBuyNow(product); // trigger Buy Now
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
