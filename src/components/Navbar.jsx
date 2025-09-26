import React from "react";

export default function Navbar({ currentPage, onPageChange, onCartToggle, cartCount }) {
  return (
    <nav className="navbar">
      <h1>React Shop</h1>
      <div className="nav-buttons">
        <button className={currentPage === "home" ? "active" : ""} onClick={() => onPageChange("home")}>Home</button>
        <button className={currentPage === "products" ? "active" : ""} onClick={() => onPageChange("products")}>Products</button>
        <button className={currentPage === "about" ? "active" : ""} onClick={() => onPageChange("about")}>About</button>
        <button className={currentPage === "contact" ? "active" : ""} onClick={() => onPageChange("contact")}>Contact</button>
        <button onClick={onCartToggle} style={{ position: 'relative' }}>
          Cart {cartCount > 0 && <span>{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
