import { BookOpen, Phone, FileText } from "lucide-react";
import "./Testimonials.css";

function Testimonial() {
  return (
    <section className="testimonial-section">

      <div className="testimonial-box">

        <div className="testimonial-title">
          What Authors Say
        </div>

        <span className="quote-left">❝</span>

        <div className="testimonial-content">

          <p>
            GreenLeaf Academic Press provided excellent support
            throughout the publication process. Their professionalism
            and commitment to quality are truly commendable.
          </p>

          <h5>– Dr. Pramod Khirade, Author</h5>

        </div>

        <span className="quote-right">❞</span>

      </div>

      <div className="bottom-buttons">

        <button>
          <FileText size={20}/>
          Publish Your Book
        </button>

        <button>
          <BookOpen size={20}/>
          View Catalogue
        </button>

        <button>
          <Phone size={20}/>
          Contact Us
        </button>

      </div>

    </section>
  );
}

export default Testimonial;