import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();

  const orderId = location.state?.orderId;
  const total = location.state?.total;

  return (
    <div className="cart-page">
      <div className="empty-cart">
        <div className="empty-cart-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for your order.
        </p>

        {orderId && (
          <p>
            <strong>Order ID:</strong> #{orderId}
          </p>
        )}

        {total !== undefined && (
          <p>
            <strong>Total:</strong>{" "}
            ₹{Number(total).toLocaleString("en-IN")}
          </p>
        )}

        <Link to="/" className="continue-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;