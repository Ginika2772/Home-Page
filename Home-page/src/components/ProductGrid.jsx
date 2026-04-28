import ProductCard from './ProductCard';

// ✅ Grid only handles LAYOUT — it maps over products and renders cards
function ProductGrid({ products, onAddToCart, loading }) {

  // ✅ Show skeleton while data is loading — not a blank screen
  if (loading) {
    return (
      <div className="product-grid">
        {Array(8).fill(0).map((_, i) => (
          <div key={i} className="skeleton-card" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return <p className="no-results">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        // ✅ Always use a unique key when rendering lists
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;