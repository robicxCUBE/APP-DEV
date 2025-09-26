import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { CartProvider } from "./context/CartContext";
import CartSidebar from "./components/CartSidebar";

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <Navbar onCartToggle={() => setCartOpen(true)} />
      <Home />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}

export default App;
