import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          © 2026 GreenLeaf Academic Press. All Rights Reserved.
        </div>

        <div className="footer-right">

          <a href="#" className="social-icon">
            <FaFacebookF size={14} />
          </a>

          <a href="#" className="social-icon">
            <FaLinkedinIn size={14} />
          </a>

          <a href="#" className="social-icon">
            <FaInstagram size={14} />
          </a>

        </div>
      </div>
    </footer>
  );
}

export default Footer;