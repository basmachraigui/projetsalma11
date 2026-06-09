import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        
        <div className="footer-brand">
          <h2>SH FASHION </h2>
          <p>
            Découvrez nos robes de soirée, robes traditionnelles
            , Robe de Marriée et abayas modernes avec élégance et raffinement.
          </p>
        </div>

  
        <div className="footer-links">
          <h4>Navigation</h4>

          <a href="/">Accueil</a>
          <a href="/Nosproduit">Nos Produits</a>
          <a href="/login">Login</a>
        </div>

      
        <div className="footer-contact">
          <h4>Contact</h4>

          <p>Email : SH Fashion@gmail.com</p>
          <p>Téléphone : +216 98 789 234</p>
          <p>Tunis, Tunisie</p>
        </div>

        
        <div className="footer-social">
          <h4>Suivez-nous</h4>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTiktok />
            </a>

            <a href="#">
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p></p>
      </div>
    </footer>
  );
};

export default Footer;