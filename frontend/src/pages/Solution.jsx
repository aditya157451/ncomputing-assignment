import { Link } from "react-router-dom";
import overviewImage from "../assets/ncomputing-overview.png";

function Solution() {
  return (
    <div className="page">

      {/* PAGE HERO */}
      <section className="hero solution-page-hero">

        <div className="container">

          <span className="eyebrow">
            PROBLEM → SOLUTION
          </span>

          <h1>
            Simplify the way
            <br />
            <span>organizations compute.</span>
          </h1>

          <p className="hero-description">
            Understand the challenges of traditional desktop
            environments and how centralized computing with
            lightweight endpoints can address them.
          </p>

        </div>

      </section>


      {/* PROBLEM */}
      <section className="problem-section">

        <div className="container">

          <div className="section-heading centered">

            <span className="section-tag">
              THE PROBLEM
            </span>

            <h2>
              Traditional desktops create
              <span> unnecessary complexity.</span>
            </h2>

            <p>
              Managing individual desktop systems across an
              organization can create infrastructure,
              maintenance and security challenges.
            </p>

          </div>


          <div className="problem-grid">

            <article className="problem-card">

              <div className="problem-number">01</div>

              <div className="problem-icon">💰</div>

              <h3>
                High Infrastructure Cost
              </h3>

              <p>
                Powerful hardware across individual
                workstations can increase acquisition,
                maintenance and replacement requirements.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">02</div>

              <div className="problem-icon">⚙️</div>

              <h3>
                Complex IT Management
              </h3>

              <p>
                Individual desktops require software
                updates, configuration, troubleshooting
                and maintenance.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">03</div>

              <div className="problem-icon">🔐</div>

              <h3>
                Security Challenges
              </h3>

              <p>
                Distributed endpoints can make controlling
                device configurations, access and data more
                difficult.
              </p>

            </article>


            <article className="problem-card">

              <div className="problem-number">04</div>

              <div className="problem-icon">📈</div>

              <h3>
                Scaling Difficulties
              </h3>

              <p>
                Adding users can require additional hardware,
                configuration and administrative effort.
              </p>

            </article>

          </div>

        </div>

      </section>


      {/* SOLUTION */}
      <section className="solution-section">

        <div className="container solution-grid">

          <div className="solution-visual">

            <div className="solution-image-card">

              <img
                src={overviewImage}
                alt="Centralized virtual desktop computing"
              />

              <div className="solution-diagram">

                <div className="cloud-node">

                  <span>☁</span>

                  <strong>
                    Centralized
                  </strong>

                  <small>
                    Computing
                  </small>

                </div>


                <div className="diagram-lines">

                  <span></span>
                  <span></span>
                  <span></span>

                </div>


                <div className="client-nodes">

                  <div>
                    💻
                    <small>User 01</small>
                  </div>

                  <div>
                    💻
                    <small>User 02</small>
                  </div>

                  <div>
                    💻
                    <small>User 03</small>
                  </div>

                </div>

              </div>

            </div>

          </div>


          <div className="solution-content">

            <span className="section-tag">
              THE SOLUTION
            </span>

            <h2>
              Move complexity away
              <span> from the endpoint.</span>
            </h2>

            <p className="solution-description">
              NComputing's thin-client approach uses lightweight
              endpoint devices while computing resources are
              delivered from a centralized environment.
            </p>


            <div className="solution-points">

              <div className="solution-point">

                <span>✓</span>

                <div>

                  <h3>
                    Lightweight Endpoints
                  </h3>

                  <p>
                    Use purpose-built endpoint devices
                    instead of relying on powerful hardware
                    at every workstation.
                  </p>

                </div>

              </div>


              <div className="solution-point">

                <span>✓</span>

                <div>

                  <h3>
                    Centralized Management
                  </h3>

                  <p>
                    Simplify deployment, maintenance and
                    administration across endpoints.
                  </p>

                </div>

              </div>


              <div className="solution-point">

                <span>✓</span>

                <div>

                  <h3>
                    Consistent Environment
                  </h3>

                  <p>
                    Provide users with access to a
                    standardized computing environment.
                  </p>

                </div>

              </div>


              <div className="solution-point">

                <span>✓</span>

                <div>

                  <h3>
                    Scalable Architecture
                  </h3>

                  <p>
                    Connect additional users through
                    lightweight endpoint devices.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="how-section">

        <div className="container">

          <div className="section-heading centered">

            <span className="section-tag">
              HOW IT WORKS
            </span>

            <h2>
              One centralized environment.
              <span> Multiple users.</span>
            </h2>

          </div>


          <div className="steps">

            <div className="step">

              <div className="step-number">
                01
              </div>

              <div className="step-icon">
                ☁️
              </div>

              <h3>
                Centralized Infrastructure
              </h3>

              <p>
                Applications and computing resources
                are hosted in a centralized environment.
              </p>

            </div>


            <div className="step-connector"></div>


            <div className="step">

              <div className="step-number">
                02
              </div>

              <div className="step-icon">
                🖥️
              </div>

              <h3>
                Thin Client
              </h3>

              <p>
                Lightweight endpoint devices connect
                users to their computing environment.
              </p>

            </div>


            <div className="step-connector"></div>


            <div className="step">

              <div className="step-number">
                03
              </div>

              <div className="step-icon">
                👤
              </div>

              <h3>
                User Experience
              </h3>

              <p>
                Users access their applications and
                desktop environment through the endpoint.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* BENEFITS */}
      <section className="benefits-section">

        <div className="container">

          <div className="section-heading centered">

            <span className="section-tag">
              THE RESULT
            </span>

            <h2>
              A simpler approach to
              <span> IT operations.</span>
            </h2>

          </div>


          <div className="benefits-grid">

            <div className="benefit">

              <span>01</span>

              <h3>
                Lower Hardware Complexity
              </h3>

              <p>
                Lightweight endpoint devices reduce
                the need for powerful hardware at every desk.
              </p>

            </div>


            <div className="benefit">

              <span>02</span>

              <h3>
                Simplified Management
              </h3>

              <p>
                Centralized environments can simplify
                deployment, updates and maintenance.
              </p>

            </div>


            <div className="benefit">

              <span>03</span>

              <h3>
                Scalable Architecture
              </h3>

              <p>
                Support additional users through
                lightweight endpoint devices.
              </p>

            </div>


            <div className="benefit">

              <span>04</span>

              <h3>
                Consistent Experience
              </h3>

              <p>
                Provide users with a standardized
                computing environment.
              </p>

            </div>

          </div>


          <div
            style={{
              textAlign: "center",
              marginTop: "50px"
            }}
          >

            <Link
              to="/products"
              className="primary-button"
              style={{
                display: "inline-flex"
              }}
            >
              Explore Products →
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Solution;