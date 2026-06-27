import React from "react";
import "../styles/footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerTop">
          <div>
            <div className="footerName">Monali Mohapatra</div>
            <p className="footerTagline">
  Building innovative, responsive, and scalable web applications with the MERN Stack.
            </p>
          </div>

          {/* <div className="footerCol">
            <h4>Quick Links</h4>
            <div className="quickLinks">
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/portfolio">Portfolio</a>
              <a href="/contact">Contact</a>
            </div>
          </div> */}

          {/* <div className="footerCol">
            <h4>Connect</h4>
            <div className="footerLinks">
              <a href=" github.com/MonaliMohapatra005 " target="_blank" rel="noreferrer">
                <span className="footerBadge">GH</span>
                GitHub
              </a>
              <a
                href="Monali Mohapatra | LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <span className="footerBadge">in</span>
                LinkedIn
              </a>
              <a href="mohapatramonali001@gmail.com">
                <span className="footerBadge">@</span>
                Email
              </a>
            </div>
          </div> */}


          <div className="footerCol">
  <h4>Connect</h4>

  <div className="footerLinks">
    <a
      href="https://github.com/MonaliMohapatra005"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaGithub className="footerIcon" />
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/monali-mohapatra-19a552319 "
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaLinkedin className="footerIcon" />
      LinkedIn
    </a>

    <a href="mailto:mohapatramonali001@gmail.com">
      <FaEnvelope className="footerIcon" />
      Email
    </a>
  </div>
</div>


        </div>

        <div className="footerBottom">
          <div>© {new Date().getFullYear()} Your Name. All rights reserved.</div>
          <div>Made with React • Node • MongoDB</div>
        </div>
      </div>
    </footer>
  );
}


