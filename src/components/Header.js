import React, { useState, useEffect } from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const location = useLocation();

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsNavOpen(false);
  }, [location]);

  const closeMenu = () => {
    setIsNavOpen(false);
  };

  return (
    <header>
      {/* Header Top */}
      <div className="header-top bgg-darkk pt-md-2">
        <div className="container">
          <div className="row justify-content-center justify-content-xl-between align-items-center">
            <div className="col-auto">
              <div className="header-top-contact">
                <ul className="anchor d-md-flex align-items-center">

                  {/* Phone Number */}
                  <li className="px-md-5 fw-bold">
                    <a
                      className="text-white"
                      href="tel:+919075153184"
                    >
                      <i className="fas fa-phone-volume text-white"></i>{" "}
                      +91 9075153184
                    </a>
                  </li>

                  {/* Email */}
                  <li className="px-md-5">
                    <a
                      className="text-white"
                      href="mailto:sales@punebricksupplier.com"
                    >
                      <i className="far fa-envelope text-white"></i>
                      <span className="text-white fw-bold">
                        {" "}
                        sales@punebricksupplier.com
                      </span>
                    </a>
                  </li>

                  {/* Social Media */}
                  <li className="d-flex gap-3">

                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-instagram text-white"></i>
                    </a>

                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-facebook-f text-white"></i>
                    </a>

                    <a
                      href="https://x.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-twitter text-white"></i>
                    </a>

                    <a
                      href="https://www.pinterest.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-pinterest-p text-white"></i>
                    </a>

                    <a
                      href="https://www.youtube.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-youtube text-white"></i>
                    </a>

                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-navigation">
        <Navbar
          expand="lg"
          expanded={isNavOpen}
          onToggle={(expanded) => setIsNavOpen(expanded)}
        >
          <Container>

            {/* Logo */}
            <Link to="/" onClick={closeMenu}>
              <img
                src="/images/logo.jpg"
                className="logoo"
                alt="Pune Brick Supplier"
              />
            </Link>

            {/* Mobile Toggle */}
            <Navbar.Toggle aria-controls="main_nav">
              <i className="fas fa-bars darkcolorr"></i>
            </Navbar.Toggle>

            <Navbar.Collapse id="main_nav">
              <Nav className="mx-auto">

                {/* Home */}
                <Nav.Link
                  as={Link}
                  to="/"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Home
                </Nav.Link>

                  <Nav.Link
                  as={Link}
                  to="/about-us"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  About Us
                </Nav.Link>


                {/* About Us Dropdown */}
                {/* <NavDropdown
                  title="About Us"
                  id="about-us-dropdown"
                  className="fw-bold"
                >
                  <NavDropdown.Item
                    as={Link}
                    to="/about-the-company"
                    onClick={closeMenu}
                  >
                    About The Company
                  </NavDropdown.Item>

                </NavDropdown> */}


                  <Nav.Link
                  as={Link}
                  to="/Product"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Main Products
                </Nav.Link>



                {/* Main Products Dropdown */}
                {/* <NavDropdown
                  title="Main Products"
                  id="products-dropdown"
                  className="fw-bold"
                >
                  <NavDropdown.Item
                    as={Link}
                    to="/fly-ash-bricks-suppliers"
                    onClick={closeMenu}
                  >
                    Fly Ash Bricks Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/clay-bricks-suppliers"
                    onClick={closeMenu}
                  >
                    Clay Bricks Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/paving-blocks-suppliers"
                    onClick={closeMenu}
                  >
                    Paving Blocks Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/red-clay-bricks-suppliers"
                    onClick={closeMenu}
                  >
                    Red Clay Brick Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/siporex-block-suppliers"
                    onClick={closeMenu}
                  >
                    Siporex Block Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/aac-blocks-suppliers"
                    onClick={closeMenu}
                  >
                    AAC Blocks Suppliers
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/cement-bricks-suppliers"
                    onClick={closeMenu}
                  >
                    Cement Bricks Suppliers
                  </NavDropdown.Item>
                </NavDropdown> */}

                {/* Services */}
                <Nav.Link
                  as={Link}
                  to="/services"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Services
                </Nav.Link>

                {/* Project */}
                <Nav.Link
                  as={Link}
                  to="/project"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Project
                </Nav.Link>

                {/* Quality Assurance */}
                <Nav.Link
                  as={Link}
                  to="/quality-assurance"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Quality Assurance
                </Nav.Link>

                {/* Our Gallery */}
                <Nav.Link
                  as={Link}
                  to="/gallery"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Our Gallery
                </Nav.Link>

                {/* Happy Client */}
                <Nav.Link
                  as={Link}
                  to="/happy-clients"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                   Client
                </Nav.Link>

                {/* Careers */}
                {/* <Nav.Link
                  as={Link}
                  to="/career"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Careers
                </Nav.Link> */}

                {/* Blog */}
                {/* <Nav.Link
                  as={Link}
                  to="/blog"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Blog
                </Nav.Link> */}

                {/* Get Quote */}
                {/* <Nav.Link
                  as={Link}
                  to="/get-quote"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Get Quote
                </Nav.Link> */}

                  <NavDropdown
                  title="Contact Us"
                  id="about-us-dropdown"
                  className="fw-bold"
                >
                  <NavDropdown.Item
                    as={Link}
                    to="/contact-us"
                    onClick={closeMenu}
                  >
                    Contact Us
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    as={Link}
                    to="/career"
                    onClick={closeMenu}
                  >
                    Career
                  </NavDropdown.Item>

                
                
                </NavDropdown>

                {/* Contact Us */}
                {/* <Nav.Link
                  as={Link}
                  to="/contact-us"
                  className="fw-bold nav-item"
                  onClick={closeMenu}
                >
                  Contact Us
                </Nav.Link> */}

              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </header>
  );
};

export default Header;
