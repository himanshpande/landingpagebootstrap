import React from "react";

function Footer() {
  return (
    <footer className="text-light pt-5 pb-3" style={{ background: "#1c1f26" }}>
      <div className="container">

        <div className="row">

          {/* Logo + About */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold" style={{ color: "#4da3ff" }}>
              EduLearn
            </h4>
            <p className="text-muted mt-3" style={{ lineHeight: "1.7" }}>
              Learn skills from expert teachers and grow your career.  
              Your success is our mission.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-semibold mb-3" style={{ color: "#4da3ff" }}>
              Quick Links
            </h5>
            <ul className="list-unstyled">
              {["Home", "Courses", "Teachers", "Achievements", "Contact"].map((item) => (
                <li key={item} className="mb-2">
                  <a
                    href="#"
                    className="text-muted text-decoration-none"
                    style={{ transition: "0.3s" }}
                    onMouseOver={(e) => (e.target.style.color = "#ffffff")}
                    onMouseOut={(e) => (e.target.style.color = "#b0b0b0")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-semibold mb-3" style={{ color: "#4da3ff" }}>
              Contact Us
            </h5>

            <p className="text-muted mb-2">📍 New Delhi, India</p>
            <p className="text-muted mb-2">📞 +91 98765 43210</p>
            <p className="text-muted">📧 support@edulearn.com</p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3">
              {["facebook", "instagram", "twitter", "linkedin"].map((icon) => (
                <a key={icon} href="#" style={{ color: "#b0b0b0", transition: "0.3s" }}
                  onMouseOver={(e) => (e.target.style.color = "#4da3ff")}
                  onMouseOut={(e) => (e.target.style.color = "#b0b0b0")}
                >
                  <i className={`bi bi-${icon} fs-4`}></i>
                </a>
              ))}
            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <p className="text-center text-muted mt-3 mb-0">
          © {new Date().getFullYear()} EduLearn. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
