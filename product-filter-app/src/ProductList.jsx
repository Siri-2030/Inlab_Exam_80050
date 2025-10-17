import { useState } from 'react';

const products = [
  { name: 'Notebook', price: 120, category: 'Stationery' },
  { name: 'Pen', price: 20, category: 'Stationery' },
  { name: 'Backpack', price: 850, category: 'Bags' },
  { name: 'Laptop', price: 55000, category: 'Electronics' },
  { name: 'Mouse', price: 1200, category: 'Electronics' },
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(p => p.category === selectedCategory);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Product List</h2>

      <select
        value={selectedCategory}
        onChange={e => setSelectedCategory(e.target.value)}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <ul style={{ marginTop: '1rem' }}>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            {product.name} – ₹{product.price} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
}