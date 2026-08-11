import { Link } from "react-router-dom";
import { useCart } from "./context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div className="header-container">

          <Link to="/" className="logo">
            NComputing
          </Link>

          <nav className="nav">

            <Link
              to="/"
              className="nav-link"
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="cart-link"
            >
              🛒 Cart
            </Link>
            <Link
             to="/checkout"
             className="checkout-button"
            >
            Proceed to Checkout
            </Link>

          </nav>

        </div>
      </header>


      {/* CART */}
      <main className="cart-page">

        <div className="cart-header">

          <div>
            <p className="section-label">
              YOUR SHOPPING CART
            </p>

            <h1>
              Shopping Cart
            </h1>
          </div>

          {cart.length > 0 && (
            <button
              className="clear-button"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          )}

        </div>


        {/* EMPTY CART */}
        {cart.length === 0 ? (

          <div className="empty-cart">

            <div className="empty-cart-icon">
              🛒
            </div>

            <h2>
              Your cart is empty
            </h2>

            <p>
              You haven't added any products yet.
            </p>

            <Link
              to="/"
              className="continue-button"
            >
              Continue Shopping
            </Link>

          </div>

        ) : (

          <div className="cart-layout">

            {/* ITEMS */}
            <div className="cart-items">

              {cart.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <div className="cart-item-image">

                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.name}
                      />
                    ) : (
                      <span>
                        💻
                      </span>
                    )}

                  </div>


                  <div className="cart-item-info">

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      {item.description}
                    </p>

                    <span className="cart-item-price">
                      ₹
                      {Number(
                        item.price
                      ).toLocaleString("en-IN")}
                    </span>

                  </div>


                  {/* QUANTITY */}
                  <div className="quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>


                  {/* ITEM TOTAL */}
                  <div className="item-total">

                    ₹
                    {(
                      Number(item.price) *
                      item.quantity
                    ).toLocaleString("en-IN")}

                  </div>


                  {/* REMOVE */}
                  <button
                    className="remove-button"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    ✕
                  </button>

                </div>

              ))}

            </div>


            {/* SUMMARY */}
            <aside className="cart-summary">

              <h2>
                Order Summary
              </h2>

              <div className="summary-row">
                <span>
                  Items
                </span>

                <span>
                  {cart.reduce(
                    (total, item) =>
                      total + item.quantity,
                    0
                  )}
                </span>
              </div>


              <div className="summary-row">
                <span>
                  Subtotal
                </span>

                <span>
                  ₹
                  {cartTotal.toLocaleString(
                    "en-IN"
                  )}
                </span>
              </div>


              <div className="summary-row">
                <span>
                  Shipping
                </span>

                <span>
                  Free
                </span>
              </div>


              <hr />


              <div className="summary-total">
                <span>
                  Total
                </span>

                <strong>
                  ₹
                  {cartTotal.toLocaleString(
                    "en-IN"
                  )}
                </strong>
              </div>


              <button
                className="checkout-button"
                onClick={() =>
                  alert(
                    "Checkout functionality will be added next."
                  )
                }
              >
                Proceed to Checkout
              </button>


              <Link
                to="/"
                className="continue-shopping"
              >
                ← Continue Shopping
              </Link>

            </aside>

          </div>

        )}

      </main>


      {/* FOOTER */}
      <footer className="footer">

        <p>
          © 2026 NComputing Store
        </p>

        <p>
          Modern computing solutions
        </p>

      </footer>

    </div>
  );
}

export default Cart;