import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import { featuredProducts, products } from "./data/products";
import { addToCart, changeQuantity, countItems, removeFromCart, totalPrice } from "./domain/cart";
import { formatPrice, orderMessage, productQuestion, whatsAppLink } from "./domain/order";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [shopCategory, setShopCategory] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");

  const addProduct = (product) => {
    setCart((current) => addToCart(current, product));
    setCartOpen(true);
  };

  const openWhatsApp = (message) =>
    window.open(whatsAppLink(message), "_blank", "noopener,noreferrer");

  const askOnWhatsApp = (product) => openWhatsApp(productQuestion(product));

  const itemCount = countItems(cart);

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {activePage === "home" ? (
          <Home
            featuredProducts={featuredProducts}
            products={products}
            onShopNow={(category = "all") => {
              setShopCategory(category);
              setActivePage("shop");
            }}
            onAskAboutProduct={() => askOnWhatsApp()}
            onAddToCart={addProduct}
          />
        ) : activePage === "shop" ? (
          <Shop
            products={products}
            initialCategory={shopCategory}
            onAskAboutProduct={askOnWhatsApp}
            onAddToCart={addProduct}
          />
        ) : (
          <About
            onShopNow={() => {
              setShopCategory("all");
              setActivePage("shop");
            }}
            onAskAboutProduct={() => askOnWhatsApp()}
          />
        )}
      </main>

      <Footer onNavigate={setActivePage} />

      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-head">
          <h3>Your order bag</h3>
          <button type="button" onClick={() => setCartOpen(false)}>
            Close
          </button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <p className="cart-empty">Your bag is empty. Add a few styles and order on WhatsApp.</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-meta">
                  <strong>{item.name}</strong>
                  <span>{formatPrice(item.price)}</span>
                  <div className="qty-controls">
                    <button type="button" onClick={() => setCart((current) => changeQuantity(current, item.id, -1))}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => setCart((current) => changeQuantity(current, item.id, 1))}>
                      +
                    </button>
                    <button type="button" className="remove-btn" onClick={() => setCart((current) => removeFromCart(current, item.id))}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-foot">
          <label htmlFor="customerName">Your name (optional)</label>
          <input
            id="customerName"
            type="text"
            placeholder="Name for WhatsApp order"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
          />

          <div className="cart-total">
            <span>Total</span>
            <strong>{formatPrice(totalPrice(cart))}</strong>
          </div>

          <button
            type="button"
            className="checkout-btn"
            onClick={() => openWhatsApp(orderMessage(cart, customerName))}
            disabled={!cart.length}
          >
            Place order on WhatsApp
          </button>
        </div>
      </aside>

      <div className={`drawer-backdrop ${cartOpen ? "show" : ""}`} onClick={() => setCartOpen(false)} />

      <WhatsAppButton totalItems={itemCount} />
    </div>
  );
}

export default App;
