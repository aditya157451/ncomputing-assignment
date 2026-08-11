import { Link } from "react-router-dom";
import overviewImage from "../assets/ncomputing-overview.png";

function Home() {
  return (
    <div className="page">

      {/* HERO */}
      <section className="hero">
        <div className="hero-background"></div>

        <div className="container hero-grid">

          <div className="hero-content">

            <span className="eyebrow">
              MODERN COMPUTING SOLUTIONS
            </span>

            <h1>
              Powerful computing.
              <br />
              <span>Simple experience.</span>
            </h1>

            <p className="hero-description">
              NComputing simplifies desktop computing through
              lightweight endpoint devices and centralized
              virtual desktop environments.
            </p>

            <div className="hero-actions">

              <Link
                to="/solution"
                className="primary-button"
              >
                Understand the Solution
                <span>→</span>
              </Link>

              <Link
                to="/products"
                className="secondary-button"
              >
                Explore Products
              </Link>

            </div>

            <div className="hero-trust">

              <div>
                <strong>01</strong>
                <span>Centralized Management</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Lightweight Endpoints</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Scalable Computing</span>
              </div>

            </div>

          </div>

          {/* IMAGE */}
          <div className="hero-visual">

            <div className="hero-image-card">

              <img
                src={overviewImage}
                alt="NComputing virtual desktop environment"
              />

            </div>

            <div className="floating-card floating-card-one">

              <span className="floating-icon">
                ⚡
              </span>

              <div>
                <strong>Efficient</strong>
                <small>Centralized computing</small>
              </div>

            </div>

            <div className="floating-card floating-card-two">

              <span className="floating-icon">
                🔒
              </span>

              <div>
                <strong>Secure</strong>
                <small>Managed endpoints</small>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* WHAT IS NCOMPUTING */}
      <section className="intro-section">

        <div className="container intro-grid">

          <div>

            <span className="section-tag">
              WHAT IS NCOMPUTING?
            </span>

            <h2>
              Computing designed around
              <span> simplicity.</span>
            </h2>

          </div>

          <div>

            <p>
              NComputing provides thin-client and virtual
              desktop solutions that help organizations
              simplify their computing infrastructure.
            </p>

            <p>
              Instead of managing powerful computers
              individually, organizations can use lightweight
              endpoint devices connected to centrally managed
              computing environments.
            </p>

          </div>

        </div>

      </section>


      {/* JOURNEY */}
      <section className="problem-section">

        <div className="container">

          <div className="section-heading centered">

            <span className="section-tag">
              THE NCOMPUTING APPROACH
            </span>

            <h2>
              From computing challenges
              <span> to simpler IT.</span>
            </h2>

            <p>
              Understand the challenges organizations face
              and how NComputing approaches those challenges.
            </p>

          </div>


          <div className="problem-grid">

            <article className="problem-card">

              <div className="problem-number">
                01
              </div>

              <div className="problem-icon">
                ⚠️
              </div>

              <h3>
                Identify the Problem
              </h3>

              <p>
                Traditional desktop environments can create
                hardware, management, security and scaling
                challenges.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">
                02
              </div>

              <div className="problem-icon">
                💡
              </div>

              <h3>
                Understand the Solution
              </h3>

              <p>
                NComputing uses lightweight endpoints and
                centralized computing to simplify the
                environment.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">
                03
              </div>

              <div className="problem-icon">
                🖥️
              </div>

              <h3>
                Choose the Product
              </h3>

              <p>
                Explore NComputing endpoint products designed
                to connect users to their computing environment.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">
                04
              </div>

              <div className="problem-icon">
                🚀
              </div>

              <h3>
                Deploy
              </h3>

              <p>
                Select a product, add it to the cart and
                continue through the purchasing workflow.
              </p>

            </article>

          </div>


          <div
            style={{
              textAlign: "center",
              marginTop: "45px"
            }}
          >

            <Link
              to="/solution"
              className="primary-button"
              style={{
                display: "inline-flex"
              }}
            >
              Explore Problem & Solution →
            </Link>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="cta-section">

        <div className="container">

          <div className="cta-box">

            <div>

              <span className="section-tag">
                NEXT STEP
              </span>

              <h2>
                Understand the problem.
                <span> See the solution.</span>
              </h2>

              <p>
                Discover how centralized computing and
                lightweight endpoints can simplify modern
                IT environments.
              </p>

            </div>

            <Link
              to="/solution"
              className="cta-button"
            >
              View Solution →
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;