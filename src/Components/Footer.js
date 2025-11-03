import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import post1 from "../Images/footer.jpg";
import post2 from "../Images/footer.jpg";

const Footer = () => {
  return (
    <>
      

      {/* Main Footer */}
      <footer className="footer">
        <div className="footer-container">
          {/* Column 1 */}
          <div className="footer-about">
            <h2 className="footer-logo">
              Find_me
            </h2>
            <p>
              Pellentesque habitant morbi tristique senectus et netus et malesuada
              fames ac turpis egestas.
            </p>
            <div className="footer-social">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
              <a href="#"><FaPinterestP /></a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="footer-services">
            <h4>Our Services</h4>
            <ul>
              <li>Office Cleaning</li>
              <li>House Cleaning</li>
              <li>Kitchen Cleaning</li>
              <li>Washroom Cleaning</li>
              <li>Carpet Cleaning</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>About Us</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>Expert Team</li>
              <li>FAQ</li>
              <li>Error</li>
              <li>News Blog</li>
              <li>Contact Us</li>
              <li>Testimonial</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="footer-posts">
            <h4>Popular Post</h4>
            <div className="post-item">
              <img src={post1} alt="Post 1" />
              <div>
                <p>My home cleaned<br />My way.</p>
                <span>03, Mar 2025</span>
              </div>
            </div>
            <div className="post-item">
              <img src={post2} alt="Post 2" />
              <div>
                <p>Your clean home is<br />Our business.</p>
                <span>01, Mar 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Box */}
        <div className="footer-contact-box">
  <div className="footer-contact-inner">
    <div className="contact-text">
      <p>
        <strong>Don't hesitat Contact<br />With US</strong>
      </p>
    </div>

    <div className="contact-info">
      <div className="contact-item">
        <div className="contact-icon-box">
          <FaPhoneAlt className="contact-icon" />
        </div>
        <div>
          <p>Tell Us</p>
          <h5>(+12) 586 898 257</h5>
        </div>
      </div>

      <div className="contact-item">
        <div className="contact-icon-box">
          <FaEnvelope className="contact-icon" />
        </div>
        <div>
          <p>Drop Mail</p>
          <h5>find_me@gmail.com</h5>
        </div>
      </div>
    </div>
  </div>
</div>


        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 <span>   Find_me</span> - All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
