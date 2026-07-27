import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-container">

        <div className="hero-left">

          <span className="hero-subtitle">
            Welcome to
          </span>

          <h1>
            <span className="green">GreenLeaf</span><br />
            Academic Press
          </h1>

          <p>
            GreenLeaf Academic Press is dedicated to publishing
            high-quality academic books that inspire knowledge,
            support research, and contribute to global education.
          </p>

          <h3>
            Publishing Quality Academic Books
            <br />
            with Global Standards
          </h3>

          <div className="hero-buttons">

            <button className="btn-primary">
              Publish Your Book
            </button>

            <button className="btn-secondary">
              View Catalogue
            </button>

          </div>

        </div>

        <div className="hero-right">

          <img
            src="/images/hero/hero-book.png"
            alt="Academic Book"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;