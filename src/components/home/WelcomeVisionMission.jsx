import "./WelcomeVisionMission.css";
import { BookOpen, Eye, Target } from "lucide-react";

function WelcomeVisionMission() {
  return (
    <section className="welcome-section">
      <div className="welcome-container">

        {/* Welcome */}
        <div className="welcome-card">
          <div className="icon-circle">
            <BookOpen size={28} />
          </div>

          <h2>
            Welcome to
            <br />
            GreenLeaf Academic Press
          </h2>

          <p>
            GreenLeaf Academic Press is an independent academic publishing
            house dedicated to publishing high-quality textbooks,
            reference books, edited volumes, monographs,
            conference proceedings, and research publications.
          </p>

          <p>
            We strive to support authors, educators, researchers,
            and institutions by providing professional publishing
            services that meet national and international academic
            standards.
          </p>
        </div>

        {/* Vision */}
        <div className="welcome-card">
          <div className="icon-circle">
            <Eye size={28} />
          </div>

          <h2>Our Vision</h2>

          <p>
            To become a trusted academic publisher recognized for
            excellence, innovation, integrity, and the dissemination
            of quality scholarly knowledge worldwide.
          </p>
        </div>

        {/* Mission */}
        <div className="welcome-card">
          <div className="icon-circle">
            <Target size={28} />
          </div>

          <h2>Our Mission</h2>

          <ul>
            <li>Promote quality academic publishing.</li>
            <li>Support authors throughout the publishing journey.</li>
            <li>Publish books that contribute to education and research.</li>
            <li>Maintain ethical publishing standards.</li>
            <li>Deliver professionally designed publications with global reach.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default WelcomeVisionMission;