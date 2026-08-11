import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "./api";
import { useAuth } from "./context/AuthContext";
import "./AdminOrders.css";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const { logout } = useAuth();
  const navigate = useNavigate(); 
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-loading">
          Loading orders...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <div className="admin-error">
          <h2>Unable to load orders</h2>
          <p>{error}</p>

          <Link to="/admin/orders">
            Try Again
          </Link>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total_amount || 0),
    0
  );

  return (
    <div className="admin-page">

      {/* Header */}
      <header className="admin-header">
        <div>
          <p className="admin-label">
            NCOMPUTING ADMIN
          </p>

          <h1>Orders</h1>

          <p>
            Manage customer orders and view order details.
          </p>
        </div>

        <div className="admin-header-actions">
          <Link
            to="/admin/products"
            className="admin-link"
          >
            Products
          </Link>

          <Link
            to="/"
            className="admin-back"
          >
            ← Store
          </Link>

          <button
            type="button"
            className="logout-button"
             onClick={() => {
                logout();
                navigate("/admin/login", { replace: true });
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Statistics */}
      <div className="admin-stats">

        <div className="admin-stat">
          <span>Total Orders</span>

          <strong>
            {orders.length}
          </strong>
        </div>

        <div className="admin-stat">
          <span>Total Revenue</span>

          <strong>
            ₹{totalRevenue.toLocaleString("en-IN")}
          </strong>
        </div>

      </div>

      {/* Orders */}
      {orders.length === 0 ? (

        <div className="no-orders">
          <h2>No orders yet</h2>

          <p>
            Customer orders will appear here.
          </p>

          <Link to="/">
            Go to Store
          </Link>
        </div>

      ) : (

        <div className="orders-container">

          {orders.map((order) => (

            <div
              className="order-card"
              key={order.id}
            >

              {/* Order Header */}
              <div className="order-top">

                <div>
                  <span className="order-number">
                    Order #{order.id}
                  </span>

                  <h2>
                    {order.customer_name}
                  </h2>
                </div>

                <div className="order-total">
                  ₹
                  {Number(
                    order.total_amount || 0
                  ).toLocaleString("en-IN")}
                </div>

              </div>

              {/* Customer Information */}
              <div className="order-info">

                <div>
                  <span>Email</span>

                  <strong>
                    {order.email}
                  </strong>
                </div>

                <div>
                  <span>Phone</span>

                  <strong>
                    {order.phone}
                  </strong>
                </div>

                <div>
                  <span>Address</span>

                  <strong>
                    {order.address},{" "}
                    {order.city},{" "}
                    {order.state} -{" "}
                    {order.pincode}
                  </strong>
                </div>

                <div>
                  <span>Order Date</span>

                  <strong>
                    {new Date(
                      order.created_at
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>

              </div>

              {/* Products */}
              <div className="order-products">

                <h3>
                  Products
                </h3>

                {Array.isArray(order.items) &&
                  order.items.map((item) => (

                    <div
                      className="order-product"
                      key={item.id}
                    >

                      <div>
                        <strong>
                          Product #{item.product_id}
                        </strong>

                        <span>
                          Quantity: {item.quantity}
                        </span>
                      </div>

                      <div>
                        ₹
                        {Number(
                          item.subtotal || 0
                        ).toLocaleString("en-IN")}
                      </div>

                    </div>

                  ))}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AdminOrders;

// function AdminOrders() {
//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>ADMIN ORDERS PAGE WORKS</h1>
//       <p>If you can see this, routing is working.</p>
//     </div>
//   );
// }

// export default AdminOrders;