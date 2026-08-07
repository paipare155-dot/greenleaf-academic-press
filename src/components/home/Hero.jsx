import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* Background Image */}
      <div className="hero-bg"></div>

      {/* Hero Content */}
      <div className="hero-content">

        <p className="hero-small-title">
          Welcome to
        </p>

        <h1 className="hero-title">
          GreenLeaf
          <br />
          Academic Press
        </h1>

        <h2 className="hero-subtitle">
          Publishing Quality Academic Books
          <br />
          with Global Standards
        </h2>

        <p className="hero-description">
          "Empowering educators, researchers, and authors
          through high-quality academic publishing."
        </p>

        <div className="hero-buttons">

          <a href="/books" className="btn-green">
            📖 Explore Our Books
          </a>

          <a href="/publish" className="btn-gold">
            ✈ Publish With Us
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;