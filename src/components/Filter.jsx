import React from "react";

export default function Filter({
  categories,
  selectedCategory,
  onSelectCategory,
  sortOrder,
  onSortChange,
  priceRange,
  onPriceChange
}) {
  return (
    <div className="filters">
      {/* Category Chips */}
      <div className="chips">
        <div
          className={`chip ${selectedCategory === "" ? "active" : ""}`}
          onClick={() => onSelectCategory("")}
        >
          All
        </div>
        {categories.map(cat => (
          <div
            key={cat}
            className={`chip ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Sort */}
      <select value={sortOrder} onChange={e => onSortChange(e.target.value)}>
        <option value="">Sort By</option>
        <option value="asc">Price: Low → High</option>
        <option value="desc">Price: High → Low</option>
        <option value="rating">Rating</option>
      </select>

      {/* Price Range */}
      <input
        type="number"
        placeholder="Min"
        value={priceRange.min}
        onChange={e => onPriceChange({ ...priceRange, min: e.target.value })}
      />
      <input
        type="number"
        placeholder="Max"
        value={priceRange.max}
        onChange={e => onPriceChange({ ...priceRange, max: e.target.value })}
      />
    </div>
  );
}
