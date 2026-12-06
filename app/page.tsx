"use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Classic Cotton Shirt", category: "Fashion", price: 899, mrp: 1299, rating: 4.7, seller: "Style India", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
  { id: 2, name: "Wireless Headphones", category: "Electronics", price: 2499, mrp: 3999, rating: 4.5, seller: "Tech Bazaar", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 1799, mrp: 2999, rating: 4.6, seller: "Urban Steps", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 4, name: "Smart Watch", category: "Electronics", price: 3299, mrp: 4999, rating: 4.4, seller: "Gadget Hub", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
  { id: 5, name: "Premium Skincare Set", category: "Beauty", price: 1199, mrp: 1699, rating: 4.8, seller: "Glow Store", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600" },
  { id: 6, name: "Ceramic Dinner Set", category: "Home", price: 2199, mrp: 3499, rating: 4.3, seller: "Home Corner", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600" },
  { id: 7, name: "Fitness Dumbbell Set", category: "Sports", price: 1499, mrp: 2199, rating: 4.6, seller: "Fit India", image: "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=600" },
  { id: 8, name: "Indian Bestseller Books", category: "Books", price: 499, mrp: 799, rating: 4.9, seller: "Kitab Ghar", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600" },
];

const categories = ["All", "Fashion", "Electronics", "Beauty", "Home", "Sports", "Books"];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState<"store" | "seller" | "admin">("store");

  const filtered = useMemo(() => products.filter((product) =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = products.reduce((sum, product) => sum + (cart[product.id] || 0) * product.price, 0);

  const addToCart = (id: number) => setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  const removeFromCart = (id: number) => setCart((current) => {
    const next = { ...current };
    if ((next[id] || 0) <= 1) delete next[id]; else next[id] -= 1;
    return next;
  });

  return (
    <main>
      <div className="topbar">Free shipping across India on orders above ₹999</div>
      <header className="header">
        <button className="logo" onClick={() => setView("store")}>SP<span>-SHOPPING</span></button>
        <div className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products and brands" /></div>
        <nav>
          <button onClick={() => setView("seller")}>Sell on SP</button>
          <button onClick={() => setView("admin")}>Admin</button>
          <button className="cartButton" onClick={() => setCartOpen(true)}>🛒 <b>{cartCount}</b></button>
        </nav>
      </header>

      {view === "store" && <>
        <section className="hero">
          <div>
            <p className="eyebrow">INDIA'S NEW MARKETPLACE</p>
            <h1>Everything you love,<br/><span>all in one place.</span></h1>
            <p>Discover trusted sellers and great deals from across India.</p>
            <button onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}>Shop Now →</button>
          </div>
          <div className="heroCard"><strong>MEGA SALE</strong><b>UP TO 60% OFF</b><small>Limited-time deals</small></div>
        </section>

        <section className="categoryBar">
          {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
        </section>

        <section className="productsSection" id="products">
          <div className="sectionTitle"><div><p>CURATED FOR YOU</p><h2>{category === "All" ? "Popular Products" : category}</h2></div><span>{filtered.length} products</span></div>
          <div className="grid">
            {filtered.map((product) => (
              <article className="card" key={product.id}>
                <div className="imageWrap"><img src={product.image} alt={product.name}/><span>{Math.round((1 - product.price / product.mrp) * 100)}% OFF</span></div>
                <div className="cardBody">
                  <small>{product.category} · by {product.seller}</small>
                  <h3>{product.name}</h3>
                  <div className="rating">★ {product.rating} <span>(verified)</span></div>
                  <div className="price"><strong>₹{product.price.toLocaleString("en-IN")}</strong><del>₹{product.mrp.toLocaleString("en-IN")}</del></div>
                  <button onClick={() => addToCart(product.id)}>Add to Cart</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>}

      {view === "seller" && <section className="dashboard"><p className="eyebrow">SELLER PANEL</p><h1>Grow your business with SP-SHOPPING</h1><div className="stats"><div><span>Today's Sales</span><strong>₹24,500</strong></div><div><span>Orders</span><strong>18</strong></div><div><span>Commission</span><strong>10%</strong></div></div><button className="primary" onClick={() => setView("store")}>Back to Store</button></section>}
      {view === "admin" && <section className="dashboard"><p className="eyebrow">ADMIN PANEL</p><h1>Marketplace overview</h1><div className="stats"><div><span>Total Sellers</span><strong>124</strong></div><div><span>Products</span><strong>1,840</strong></div><div><span>Platform Revenue</span><strong>₹85,420</strong></div></div><button className="primary" onClick={() => setView("store")}>Back to Store</button></section>}

      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart" onClick={(e) => e.stopPropagation()}><div className="cartHead"><h2>Your Cart</h2><button onClick={() => setCartOpen(false)}>×</button></div>{cartCount === 0 ? <p className="empty">Your cart is empty</p> : <>{products.filter((p) => cart[p.id]).map((p) => <div className="cartItem" key={p.id}><img src={p.image} alt=""/><div><h4>{p.name}</h4><strong>₹{p.price.toLocaleString("en-IN")}</strong><div className="quantity"><button onClick={() => removeFromCart(p.id)}>−</button><span>{cart[p.id]}</span><button onClick={() => addToCart(p.id)}>+</button></div></div></div>)}<div className="checkout"><div><span>Subtotal</span><strong>₹{cartTotal.toLocaleString("en-IN")}</strong></div><button onClick={() => alert("Demo checkout: Razorpay/COD integration will be added.")}>Proceed to Checkout</button></div></>}</aside></div>}

      <footer><button className="logo" onClick={() => setView("store")}>SP<span>-SHOPPING</span></button><p>Made for India · Seller-first marketplace</p></footer>
    </main>
  );
}
