import "./FeaturesRow.css";

function FeaturesRow() {
  return (
    <section className="features-section">
      <div className="features-container">

        {/* Left */}
        <div className="feature-column">

          <div className="feature-title">
            <div className="circle-icon">👍</div>

            <h2>
              Why Choose
              <br />
              GreenLeaf Academic Press?
            </h2>
          </div>

          <div className="feature-content">

            <div className="feature-item">
              <span className="check">✔</span>
              <span>ISBN Allocation</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Professional Editorial Support</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Expert Technical Editing</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>High-quality Typesetting</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Creative Cover Design</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Affordable Publishing Packages</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Fast Publication Process</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Global Distribution</span>
            </div>

            <div className="feature-item">
              <span className="check">✔</span>
              <span>Dedicated Author Support</span>
            </div>

          </div>

        </div>

        {/* Middle */}
        <div className="feature-column">

          <div className="feature-title">
            <div className="circle-icon">⚙</div>

            <h2>Publication Process</h2>
          </div>

          <div className="process-list">

            <div className="process-box">Manuscript Submission</div>
            <div className="arrow">↓</div>

            <div className="process-box">Editorial Screening</div>
            <div className="arrow">↓</div>

            <div className="process-box">Peer Review</div>
            <div className="arrow">↓</div>

            <div className="process-box">Revision</div>
            <div className="arrow">↓</div>

            <div className="process-box">Acceptance</div>
            <div className="arrow">↓</div>

            <div className="process-box">Copy Editing</div>
            <div className="arrow">↓</div>

            <div className="process-box">Typesetting</div>
            <div className="arrow">↓</div>

            <div className="process-box">Proof Approval</div>
            <div className="arrow">↓</div>

            <div className="process-box">ISBN Allocation</div>
            <div className="arrow">↓</div>

            <div className="process-box">Printing</div>
            <div className="arrow">↓</div>

            <div className="process-box">Publication</div>

          </div>

        </div>

        {/* Right */}
        <div className="feature-column">

          <div className="feature-title">
            <div className="circle-icon">💼</div>

            <h2>Our Services</h2>
          </div>

          <div className="feature-content">

            <div className="service-item">
              <span className="service-icon">📖</span>
              <span>Academic Book Publishing</span>
            </div>

            <div className="service-item">
              <span className="service-icon">✏️</span>
              <span>Technical Editing</span>
            </div>

            <div className="service-item">
              <span className="service-icon">📄</span>
              <span>Copy Editing</span>
            </div>

            <div className="service-item">
              <span className="service-icon">🔍</span>
              <span>Proofreading</span>
            </div>

            <div className="service-item">
              <span className="service-icon">🎨</span>
              <span>Cover Design</span>
            </div>

            <div className="service-item">
              <span className="service-icon">📚</span>
              <span>Book Layout</span>
            </div>

            <div className="service-item">
              <span className="service-icon">Aᵀ</span>
              <span>Typesetting</span>
            </div>

            <div className="service-item">
              <span className="service-icon">ISBN</span>
              <span>ISBN Registration</span>
            </div>

            <div className="service-item">
              <span className="service-icon">▌▌▌▌</span>
              <span>Barcode Generation</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FeaturesRow;