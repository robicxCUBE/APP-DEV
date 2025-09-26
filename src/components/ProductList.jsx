import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products, onProductClick }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onClick={onProductClick} />
      ))}
    </div>
  );
}
