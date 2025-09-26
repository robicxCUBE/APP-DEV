import React, { useState, useEffect } from "react";
import ProductList from "../components/ProductList";
import ProductDetails from "../components/ProductDetails";
import Filter from "../components/Filter";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [buyNowProduct, setBuyNowProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8; // 4 cols x 2 rows

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        const uniqueCategories = [...new Set(data.products.map(p => p.category))];
        setCategories(uniqueCategories);
      });
  }, []);

  const filtered = products
    .filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCategory ? p.category === selectedCategory : true) &&
      (priceRange.min ? p.price >= priceRange.min : true) &&
      (priceRange.max ? p.price <= priceRange.max : true)
    )
    .sort((a, b) => {
      if (sortOrder === "asc") return a.price - b.price;
      if (sortOrder === "desc") return b.price - a.price;
      if (sortOrder === "rating") return b.rating - a.rating;
      return 0;
    });

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / productsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleBuyNow = (product) => {
    setBuyNowProduct(product);
    setSelected(product);
  };

  return (
    <div style={{ padding: '16px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* SEARCH BAR */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* FILTERS */}
      <Filter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        priceRange={priceRange}
        onPriceChange={setPriceRange}
      />

      {/* PRODUCT GRID */}
      <ProductList
        products={currentProducts}
        onProductClick={setSelected}
        onBuyNow={handleBuyNow}
      />

      {/* PAGINATION */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
        {pageNumbers.map(num => (
          <button
            key={num}
            style={{
              padding: '6px 12px',
              border: '1px solid #2563eb',
              borderRadius: '4px',
              backgroundColor: currentPage === num ? '#2563eb' : 'white',
              color: currentPage === num ? 'white' : '#2563eb',
              cursor: 'pointer'
            }}
            onClick={() => setCurrentPage(num)}
          >
            {num}
          </button>
        ))}
      </div>

      {/* PRODUCT DETAILS MODAL */}
      {selected && (
        <ProductDetails
          product={selected}
          onClose={() => {
            setSelected(null);
            setBuyNowProduct(null);
          }}
          isBuyNow={!!buyNowProduct}
        />
      )}
    </div>
  );
}
