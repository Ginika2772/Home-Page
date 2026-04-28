
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">Shoply</div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About Us</a>
        <a href="#">Sign Up</a>
      </div>
      {/* ✅ cartCount comes from the parent (App.jsx) via props */}
      <div className="nav-cart">Cart ({cartCount})</div>
    </nav>
  );
}

export default Navbar;