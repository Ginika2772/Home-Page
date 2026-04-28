import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import './App.css';

// ✅ COMPANY PATTERN: Keep API logic in one place
// If the URL ever changes, you update it in ONE spot
const API_URL = 'https://fakestoreapi.com/products';

function App() {
  // ✅ useState: each piece of state has ONE job
  const [products, setProducts] = useState([]);      // raw data from API
  const [filtered, setFiltered] = useState([]);      // what's shown after search/filter
  const [loading, setLoading] = useState(true);      // are we waiting for API?
  const [error, setError] = useState(null);          // did something go wrong?
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [cart, setCart] = useState([]);

  // ✅ useEffect: fetch data when the component first loads (empty [] = run once)
  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Re-run filtering whenever search or category changes
  useEffect(() => {
    applyFilters();
  }, [search, category, products]);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError(null);                       // clear any old errors
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch');   // ✅ always check res.ok
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError('Could not load products. Please try again.');
    } finally {
      setLoading(false);                    // ✅ always runs, success OR fail
    }
  }

  function applyFilters() {
    let result = [...products];             // ✅ never mutate original state directly

    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    if (search.trim()) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(result);
  }

  function handleAddToCart(product) {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        // ✅ update qty without mutating — map returns a NEW array
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  // Get unique categories from product data
  const categories = ['all', ...new Set(products.map(p => p.category))];
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <div className="hero">
        <h1>Everything you need, delivered.</h1>
        <p>Explore top products across all categories.</p>
      </div>

      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="category-pills">
          {categories.map(cat => (
            <button
              key={cat}
              className={`pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <p className="results-meta">{filtered.length} products found</p>

      <ProductGrid
        products={filtered}
        onAddToCart={handleAddToCart}
        loading={loading}
      />
    </div>
  );
}

export default App;