import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProducts } from "../api";
import { useCart } from "../context/CartContext";

import rxRdpImage from "../assets/rx-rdp.png";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart, cartCount } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();

        setProducts(data);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to load products. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="page">

      {/* HEADER */}
      <section className="store-section">

        <div className="container">

          <div className="store-heading">

            <div>

              <span className="section-tag">
                NCOMPUTING PRODUCTS
              </span>

              <h2>
                Explore our
                <span> solutions.</span>
              </h2>

              <p>
                Select a NComputing endpoint solution
                for your computing environment.
              </p>

            </div>

            <Link
              to="/cart"
              className="cart-button"
            >
              🛒 Cart {cartCount > 0 && `(${cartCount})`}
            </Link>

          </div>


          {/* LOADING */}
          {loading && (
            <div className="state-box">

              <div className="spinner"></div>

              <p>
                Loading products...
              </p>

            </div>
          )}


          {/* ERROR */}
          {!loading && error && (
            <div className="state-box">

              <h3>
                Unable to load products
              </h3>

              <p>
                {error}
              </p>

              <button
                onClick={() =>
                  window.location.reload()
                }
              >
                Try Again
              </button>

            </div>
          )}


          {/* EMPTY */}
          {!loading &&
            !error &&
            products.length === 0 && (

              <div className="state-box">

                <h3>
                  No products available
                </h3>

                <p>
                  Products added from the admin panel
                  will appear here.
                </p>

              </div>
            )}


          {/* PRODUCTS */}
          {!loading &&
            !error &&
            products.length > 0 && (

              <div className="product-grid">

                {products.map((product) => (

                  <article
                    className="product-card"
                    key={product.id}
                  >

                    <div className="product-image">

                      <img
                        src={rxRdpImage}
                        alt={product.name}
                        className="product-img"
                      />

                    </div>


                    <div className="product-body">

                      <span className="product-category">
                        THIN CLIENT
                      </span>

                      <h3>
                        {product.name}
                      </h3>

                      <p>
                        {product.description}
                      </p>


                      <div className="product-meta">

                        <div>

                          <strong>
                            ₹
                            {Number(
                              product.price
                            ).toLocaleString("en-IN")}
                          </strong>

                          <span
                            className={
                              product.stock > 0
                                ? "in-stock"
                                : "out-stock"
                            }
                          >
                            {product.stock > 0
                              ? `${product.stock} in stock`
                              : "Out of stock"}
                          </span>

                        </div>


                        <button
                          className="add-cart-button"
                          disabled={product.stock <= 0}
                          onClick={() =>
                            addToCart(product)
                          }
                        >
                          {product.stock > 0
                            ? "Add to Cart"
                            : "Unavailable"}
                        </button>

                      </div>

                    </div>

                  </article>

                ))}

              </div>
            )}

        </div>

      </section>

    </div>
  );
}

export default Products;