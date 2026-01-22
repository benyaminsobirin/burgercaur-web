import React, { useState, useEffect } from "react";
import "../../styles/HeaderStyle.css";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo/Logos.png";

function Header() {
  const [nav, setNav] = useState(false);

  // Scroll Navbar
  const changeValueOnScroll = () => {
    const scrollValue = document?.documentElement?.scrollTop;
    scrollValue > 100 ? setNav(true) : setNav(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", changeValueOnScroll);
    return () => {
      window.removeEventListener("scroll", changeValueOnScroll);
    };
  }, []);

  return (
    <header>
      <nav className={`navbar navbar-expand-lg ${nav ? "sticky" : ""}`}>
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            <Link to="/" className="logo">
              <img src={Logo} alt="Logo" className="img-fluid" />
            </Link>
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav ms-auto">
              <Link className="nav-link" to="/">
                Home
              </Link>
              <Link className="nav-link" to="/#about">
                About
              </Link>
              <Link className="nav-link" to="/#menu">
                Our Menu
              </Link>
              <Link className="nav-link" to="/#shop">
                Shop
              </Link>
              <Link className="nav-link" to="/#blog">
                Blog
              </Link>
              <Link className="nav-link" to="/#contact">
                Contact
              </Link>
              <Link className="nav-link" to="/">
                <div className="cart">
                  <i class="bi bi-bag"></i>
                  <em className="roundpoint">2</em>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
