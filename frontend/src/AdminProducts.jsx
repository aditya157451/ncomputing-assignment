import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./api";

import "./AdminProducts.css";


const emptyForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
  image_url: "",
};


function AdminProducts() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  // =========================
  // LOAD PRODUCTS
  // =========================

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();

      setProducts(data);
    } catch (err) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    loadProducts();
  }, []);


  // =========================
  // FORM CHANGE
  // =========================

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }


  // =========================
  // RESET FORM
  // =========================

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  }


  // =========================
  // EDIT PRODUCT
  // =========================

  function handleEdit(product) {
    setEditingId(product.id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      image_url: product.image_url || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }


  // =========================
  // CREATE / UPDATE PRODUCT
  // =========================

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      const productData = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        image_url: form.image_url.trim() || null,
      };

      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await createProduct(productData);
      }

      resetForm();

      await loadProducts();

    } catch (err) {
      setError(err.message || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  }


  // =========================
  // DELETE PRODUCT
  // =========================

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteProduct(id);

      await loadProducts();

    } catch (err) {
      setError(err.message || "Failed to delete product.");
    }
  }


  // =========================
  // LOGOUT
  // =========================

  function handleLogout() {
    logout();

    navigate("/admin/login", {
      replace: true,
    });
  }


  // =========================
  // UI
  // =========================

  return (
    <div className="admin-products-page">

      {/* HEADER */}

      <header className="admin-header">

        <div>
          <p className="admin-label">
            NCOMPUTING ADMIN
          </p>

          <h1>Products</h1>

          <p>
            Manage products, pricing and inventory.
          </p>
        </div>


        <div className="admin-actions">

          <Link to="/admin/orders">
            Orders
          </Link>

          <Link to="/admin/products">
            Products
          </Link>

          <Link to="/">
            Store
          </Link>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>


      <main>

        {/* ERROR */}

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}


        {/* PRODUCT FORM */}

        <section className="product-form-section">

          <h2>
            {editingId
              ? "Edit Product"
              : "Add Product"}
          </h2>


          <form
            className="product-form"
            onSubmit={handleSubmit}
          >

            {/* PRODUCT NAME */}

            <div className="form-group">

              <label htmlFor="name">
                Product Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="RX-RDP+"
                required
              />

            </div>


            {/* DESCRIPTION */}

            <div className="form-group">

              <label htmlFor="description">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Product description"
                rows="4"
                required
              />

            </div>


            {/* PRICE + STOCK */}

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="price">
                  Price
                </label>

                <input
                  id="price"
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="12999"
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="stock">
                  Stock
                </label>

                <input
                  id="stock"
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  min="0"
                  placeholder="100"
                  required
                />

              </div>

            </div>


            {/* IMAGE URL */}

            <div className="form-group">

              <label htmlFor="image_url">
                Image URL
              </label>

              <input
                id="image_url"
                type="text"
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                placeholder="Optional"
              />

            </div>


            {/* FORM BUTTONS */}

            <div className="form-actions">

              <button
                type="submit"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>


              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>


        {/* PRODUCTS */}

        <section className="products-section">

          <div className="section-title">

            <h2>
              All Products
            </h2>

            <span>
              {products.length} Product
              {products.length !== 1
                ? "s"
                : ""}
            </span>

          </div>


          {/* LOADING */}

          {loading ? (

            <p>
              Loading products...
            </p>

          ) : products.length === 0 ? (

            /* EMPTY */

            <p>
              No products found.
            </p>

          ) : (

            /* PRODUCT TABLE */

            <div className="admin-product-table">

              <div className="table-header">

                <span>
                  Product
                </span>

                <span>
                  Price
                </span>

                <span>
                  Stock
                </span>

                <span>
                  Actions
                </span>

              </div>


              {products.map((product) => (

                <div
                  className="table-row"
                  key={product.id}
                >

                  {/* PRODUCT */}

                  <div className="product-info">

                    {product.image_url ? (

                      <img
                        src={product.image_url}
                        alt={product.name}
                      />

                    ) : (

                      <div className="product-placeholder">
                        💻
                      </div>

                    )}


                    <div>

                      <strong>
                        {product.name}
                      </strong>

                      <p>
                        {product.description}
                      </p>

                    </div>

                  </div>


                  {/* PRICE */}

                  <div>
                    ₹
                    {Number(
                      product.price
                    ).toLocaleString("en-IN")}
                  </div>


                  {/* STOCK */}

                  <div>

                    <span
                      className={
                        product.stock === 0
                          ? "stock-out"
                          : "stock-good"
                      }
                    >
                      {product.stock}
                    </span>

                  </div>


                  {/* ACTIONS */}

                  <div className="actions">

                    <button
                      type="button"
                      onClick={() =>
                        handleEdit(product)
                      }
                    >
                      Edit
                    </button>


                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDelete(product.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}


export default AdminProducts;