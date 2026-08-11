import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./context/CartContext";
import "./App.css";
import { createOrder } from "./api";

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    cartTotal,
    clearCart,
  } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
  event.preventDefault();

  if (cart.length === 0) {
    setError("Your cart is empty.");
    return;
  }

  const requiredFields = [
    "name",
    "email",
    "phone",
    "address",
    "city",
    "state",
    "pincode",
  ];

  const missingField = requiredFields.some(
    (field) => !form[field].trim()
  );

  if (missingField) {
    setError("Please fill in all the required fields.");
    return;
  }

  setError("");

  try {
    const orderData = {
      customer_name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      state: form.state,
      pincode: form.pincode,

      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
    };

    const result = await createOrder(orderData);

    clearCart();

    navigate("/order-success", {
      state: {
        orderId: result.order_id,
        total: result.total_amount,
      },
    });
  } catch (error) {
    setError(error.message);
  }
}

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>

          <h2>Your cart is empty</h2>

          <p>
            Add a product before proceeding to checkout.
          </p>

          <Link to="/" className="continue-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <p className="section-label">CHECKOUT</p>
          <h1>Complete Your Order</h1>
        </div>

        <Link to="/cart" className="continue-shopping">
          ← Back to Cart
        </Link>
      </div>

      <div className="cart-layout">
        {/* CUSTOMER FORM */}
        <div className="cart-items">
          <form
            onSubmit={handleSubmit}
            className="checkout-form"
          >
            <h2>Customer Information</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email *</label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-group">
                <label>Phone *</label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="form-group">
                <label>PIN Code *</label>

                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="Enter PIN code"
                />
              </div>

              <div className="form-group full-width">
                <label>Address *</label>

                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label>City *</label>

                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              <div className="form-group">
                <label>State *</label>

                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                />
              </div>
            </div>

            {error && (
              <div className="checkout-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="checkout-button"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="cart-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="summary-row"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹
                {(
                  Number(item.price) * item.quantity
                ).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <hr />

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{Number(cartTotal).toLocaleString("en-IN")}
            </strong>
          </div>

          <p className="checkout-note">
            Your order will be confirmed after
            submitting the form.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;