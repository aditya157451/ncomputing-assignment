import { Link } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Solution from "./pages/Solution";
import ProductCatalog from "./pages/ProductCatalog";

import Cart from "./Cart";
import Checkout from "./Checkout";
import OrderSuccess from "./OrderSuccess";

import AdminLogin from "./AdminLogin";
import AdminOrders from "./AdminOrders";
import AdminProducts from "./AdminProducts";
import ProtectedAdminRoute from "./ProtectedAdminRoute";

import "./App.css";

function App() {
  return (
    <div className="site">

      {/* ================= HEADER ================= */}

      <header className="main-header">

        <div className="container header-inner">

          <Link
            to="/"
            className="brand"
          >
            <span className="brand-mark">
              N
            </span>

            <span>
              NComputing
            </span>
          </Link>


          <nav className="desktop-nav">

            <Link to="/">
              Home
            </Link>

            <Link to="/solution">
              Problem & Solution
            </Link>

            <Link to="/products">
              Products
            </Link>

          </nav>


          <div className="header-actions">

            <Link
              to="/products"
              className="cart-button"
            >
              🛒 Products
            </Link>

          </div>

        </div>

      </header>


      {/* ================= ROUTES ================= */}

      <Routes>

        {/* Landing Page */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* Problem + Solution Page */}

        <Route
          path="/solution"
          element={<Solution />}
        />


        {/* Product Page */}

        <Route
          path="/products"
          element={<ProductCatalog />}
        />


        {/* Cart */}

        <Route
          path="/cart"
          element={<Cart />}
        />


        {/* Checkout */}

        <Route
          path="/checkout"
          element={<Checkout />}
        />


        {/* Order Success */}

        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />


        {/* Admin Login */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />


        {/* Admin Products */}

        <Route
          path="/admin/products"
          element={
            <ProtectedAdminRoute>
              <AdminProducts />
            </ProtectedAdminRoute>
          }
        />


        {/* Admin Orders */}

        <Route
          path="/admin/orders"
          element={
            <ProtectedAdminRoute>
              <AdminOrders />
            </ProtectedAdminRoute>
          }
        />

      </Routes>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-content">


          {/* BRAND */}

          <div className="footer-brand">

            <h3>
              NComputing
            </h3>

            <p>
              Modern computing solutions designed
              for simple and efficient virtual
              desktop environments.
            </p>

          </div>


          {/* QUICK LINKS */}

          <div className="footer-links">

            <h4>
              Quick Links
            </h4>

            <Link to="/">
              Home
            </Link>

            <Link to="/solution">
              Problem & Solution
            </Link>

            <Link to="/products">
              Products
            </Link>

            <Link to="/cart">
              Cart
            </Link>

            <Link to="/checkout">
              Checkout
            </Link>

          </div>


          {/* ADMINISTRATION */}

          <div className="footer-links">

            <h4>
              Administration
            </h4>

            <Link
              to="/admin/login"
              className="admin-portal-link"
            >
              Admin Portal
            </Link>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © 2026 NComputing Store
          </p>

          <p>
            Modern computing solutions
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;