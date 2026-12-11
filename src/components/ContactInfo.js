import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const COMPANY_NAME = "Pune Brick Supplier";
  const CONTACT_NUMBER = "+91 9075153184";
  const WHATSAPP_NUMBER = "919075153184";
  const EMAIL = "sales@punebricksupplier.com";
  const WEBSITE = "https://www.punebricksupplier.com/";

  const ADDRESS =
    "Choufula (Pune Solapur Highway), Bhausaheb Shendge Vyapri Sankul 03, Tal-Daund, Dist-Pune 412203, Maharashtra";

  const MAP_URL =
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2882.8384777895385!2d74.37675747519029!3d18.454217082626492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDI3JzE1LjIiTiA3NMKwMjInNDUuNiJF!5e1!3m2!1sen!2sin!4v1796752472607!5m2!1sen!2sin";

  const products = [
    "Fly Ash Bricks",
    "Clay Bricks",
    "Paving Blocks",
    "Red Clay Bricks",
    "Siporex Blocks",
    "AAC Blocks",
    "Cement Bricks",
  ];

  const customerTypes = [
    "Individual",
    "Residential",
    "Commercial",
    "Builder",
    "Contractor",
    "Wholesale Buyer",
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    product: "",
    quantity: "",
    message: "",
  });

  const [helpOptions, setHelpOptions] = useState([]);
  const [error, setError] = useState("");

  /* ==========================================
     HANDLE INPUT CHANGE
  ========================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  };

  /* ==========================================
     HANDLE CHECKBOX
  ========================================== */

  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    setHelpOptions((prev) =>
      checked
        ? [...prev, value]
        : prev.filter((item) => item !== value)
    );
  };

  /* ==========================================
     WHATSAPP ENQUIRY SUBMISSION
  ========================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.product) {
      setError("Please select your required product.");
      return;
    }

    if (!formData.location.trim()) {
      setError("Please enter your delivery location.");
      return;
    }

    const message = [
      `Hello ${COMPANY_NAME} Team,`,
      "",
      "I would like to enquire about your brick supply services.",
      "",
      "*CUSTOMER INFORMATION*",
      "",
      `Name: ${formData.name}`,
      `Mobile Number: ${formData.phone}`,
      `Email: ${formData.email || "Not Provided"}`,
      "",
      "*PRODUCT REQUIREMENTS*",
      "",
      `Product: ${formData.product}`,
      `Quantity: ${formData.quantity || "To Be Discussed"}`,
      `Delivery Location: ${formData.location}`,
      `Customer Type: ${
        helpOptions.length
          ? helpOptions.join(", ")
          : "Not Specified"
      }`,
      "",
      `Additional Requirements: ${
        formData.message || "None"
      }`,
      "",
      "Please share your latest product rates,",
      "availability and delivery details.",
      "",
      "Thank you!",
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="pbs-contact-section">
      <div className="container">

        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <div className="pbs-contact-heading">

          <span className="pbs-contact-tag">
            <i className="fas fa-cubes"></i>
            CONNECT WITH US
          </span>

          <h1>
            Contact <span>Pune Brick Supplier</span>
          </h1>

          <p>
            Looking for quality bricks and construction
            materials in Pune? Contact Pune Brick Supplier
            for product enquiries, bulk orders, wholesale
            requirements, pricing and delivery information
            for residential, commercial and industrial
            construction projects.
          </p>

        </div>

        {/* ==========================================
            CONTACT HIGHLIGHTS
        ========================================== */}

        <div className="pbs-contact-highlights">

          <div className="pbs-contact-highlight">
            <i className="fas fa-cubes"></i>

            <div>
              <strong>Quality Products</strong>
              <span>Bricks & Building Materials</span>
            </div>
          </div>

          <div className="pbs-contact-highlight">
            <i className="fas fa-truck"></i>

            <div>
              <strong>Delivery Enquiries</strong>
              <span>Pune & Surrounding Areas</span>
            </div>
          </div>

          <div className="pbs-contact-highlight">
            <i className="fas fa-building"></i>

            <div>
              <strong>Bulk Requirements</strong>
              <span>Builders & Contractors</span>
            </div>
          </div>

          <div className="pbs-contact-highlight">
            <i className="fas fa-headset"></i>

            <div>
              <strong>Customer Support</strong>
              <span>Product & Pricing Assistance</span>
            </div>
          </div>

        </div>

        {/* ==========================================
            MAIN CONTACT GRID
        ========================================== */}

        <div className="pbs-contact-grid">

          {/* LEFT SIDE CONTACT INFORMATION */}

          <div className="pbs-contact-info">

            <div className="pbs-contact-panel-heading">

              <div className="pbs-panel-icon">
                <i className="fas fa-address-card"></i>
              </div>

              <div>
                <h2>Contact Information</h2>
                <p>Get in touch with our team</p>
              </div>

            </div>

            <div className="pbs-contact-info-body">

              {/* PHONE NUMBER */}

              <div className="pbs-contact-card">

                <div className="pbs-contact-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>

                <div className="pbs-contact-card-content">

                  <span>CALL US DIRECTLY</span>

                  <h3>Phone Number</h3>

                  <a href={`tel:+${WHATSAPP_NUMBER}`}>
                    {CONTACT_NUMBER}
                  </a>

                  <p>
                    Contact us for brick rates, bulk
                    orders and product availability.
                  </p>

                </div>

              </div>

              {/* EMAIL */}

              <div className="pbs-contact-card">

                <div className="pbs-contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>

                <div className="pbs-contact-card-content">

                  <span>SEND YOUR REQUIREMENTS</span>

                  <h3>Email Address</h3>

                  <a href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>

                  <p>
                    Share your construction material
                    requirements and quotation enquiries.
                  </p>

                </div>

              </div>

              {/* ADDRESS */}

              <div className="pbs-contact-card">

                <div className="pbs-contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>

                <div className="pbs-contact-card-content">

                  <span>VISIT OUR LOCATION</span>

                  <h3>Office Address</h3>

                  <address>
                    <strong>Pune Brick Supplier</strong>
                    <br />
                    {ADDRESS}
                  </address>

                  <a
                    className="pbs-direction-link"
                    href="https://www.google.com/maps/dir/?api=1&destination=18.454222,74.379333"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-directions"></i>
                    Get Directions
                  </a>

                </div>

              </div>

              {/* WEBSITE */}

              <div className="pbs-contact-card">

                <div className="pbs-contact-icon">
                  <i className="fas fa-globe"></i>
                </div>

                <div className="pbs-contact-card-content">

                  <span>EXPLORE OUR PRODUCTS</span>

                  <h3>Official Website</h3>

                  <a
                    href={WEBSITE}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.punebricksupplier.com
                  </a>

                  <p>
                    Explore our range of bricks,
                    paving blocks and building materials.
                  </p>

                </div>

              </div>

              {/* CALL AND WHATSAPP BUTTONS */}

              <div className="pbs-contact-actions">

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="pbs-call-btn"
                >
                  <i className="fas fa-phone-alt"></i>
                  Call Now
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hello Pune Brick Supplier Team, please share your brick product rates and delivery details."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pbs-whatsapp-btn"
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp
                </a>

              </div>

              {/* COMPANY TAGLINE */}

              <div className="pbs-contact-brand-note">

                <i className="fas fa-hard-hat"></i>

                <div>
                  <strong>Pune Brick Supplier</strong>

                  <span>
                    STRONGER BUILDS • BRIGHTER TOMORROW
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* ==========================================
              RIGHT SIDE CONTACT FORM
          ========================================== */}

          <div className="pbs-contact-form-panel">

            <div className="pbs-contact-panel-heading">

              <div className="pbs-panel-icon">
                <i className="fas fa-file-signature"></i>
              </div>

              <div>
                <h2>Send Your Enquiry</h2>
                <p>Get product and quotation details</p>
              </div>

            </div>

            <form
              className="pbs-contact-form"
              onSubmit={handleSubmit}
            >

              {/* PERSONAL INFORMATION */}

              <div className="pbs-form-section-title">
                <span>01</span>
                Personal Information
              </div>

              <div className="pbs-form-grid">

                <div className="pbs-form-field">

                  <label htmlFor="pbs-name">
                    <i className="fas fa-user"></i>
                    Full Name <em>*</em>
                  </label>

                  <input
                    type="text"
                    id="pbs-name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />

                </div>

                <div className="pbs-form-field">

                  <label htmlFor="pbs-phone">
                    <i className="fas fa-phone-alt"></i>
                    Mobile Number <em>*</em>
                  </label>

                  <input
                    type="tel"
                    id="pbs-phone"
                    name="phone"
                    placeholder="Enter 10-digit number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel"
                    pattern="[6-9][0-9]{9}"
                    required
                  />

                </div>

                <div className="pbs-form-field pbs-full-width">

                  <label htmlFor="pbs-email">
                    <i className="fas fa-envelope"></i>
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="pbs-email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />

                </div>

              </div>

              {/* PRODUCT REQUIREMENTS */}

              <div className="pbs-form-section-title">
                <span>02</span>
                Product Requirements
              </div>

              <div className="pbs-form-grid">

                <div className="pbs-form-field">

                  <label htmlFor="pbs-product">
                    <i className="fas fa-cubes"></i>
                    Select Product <em>*</em>
                  </label>

                  <select
                    id="pbs-product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Choose Your Product
                    </option>

                    {products.map((product) => (
                      <option
                        key={product}
                        value={product}
                      >
                        {product}
                      </option>
                    ))}

                    <option value="Multiple Products">
                      Multiple Products
                    </option>

                    <option value="Other Requirements">
                      Other Requirements
                    </option>

                  </select>

                </div>

                <div className="pbs-form-field">

                  <label htmlFor="pbs-quantity">
                    <i className="fas fa-boxes"></i>
                    Required Quantity
                  </label>

                  <input
                    type="text"
                    id="pbs-quantity"
                    name="quantity"
                    placeholder="e.g. 5000 Bricks"
                    value={formData.quantity}
                    onChange={handleChange}
                  />

                </div>

                <div className="pbs-form-field pbs-full-width">

                  <label htmlFor="pbs-location">
                    <i className="fas fa-map-marker-alt"></i>
                    Delivery Location <em>*</em>
                  </label>

                  <input
                    type="text"
                    id="pbs-location"
                    name="location"
                    placeholder="Enter site location or area"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              {/* CUSTOMER TYPE */}

              <div className="pbs-form-section-title">
                <span>03</span>
                Customer Type
              </div>

              <div className="pbs-checkbox-grid">

                {customerTypes.map((type, index) => (

                  <label
                    key={type}
                    className={`pbs-checkbox-item ${
                      helpOptions.includes(type)
                        ? "pbs-checkbox-active"
                        : ""
                    }`}
                    htmlFor={`pbs-type-${index}`}
                  >

                    <input
                      type="checkbox"
                      id={`pbs-type-${index}`}
                      value={type}
                      checked={helpOptions.includes(type)}
                      onChange={handleCheckbox}
                    />

                    <span>{type}</span>

                  </label>

                ))}

              </div>

              {/* MESSAGE */}

              <div className="pbs-form-section-title">
                <span>04</span>
                Additional Requirements
              </div>

              <div className="pbs-form-field">

                <label htmlFor="pbs-message">
                  <i className="fas fa-comment-dots"></i>
                  Your Message
                </label>

                <textarea
                  id="pbs-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your brick size, quantity, construction project and delivery requirements..."
                  value={formData.message}
                  onChange={handleChange}
                />

              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <div
                  className="pbs-form-error"
                  role="alert"
                >
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="pbs-submit-btn"
              >
                <i className="fab fa-whatsapp"></i>

                Send Enquiry on WhatsApp

                <i className="fas fa-arrow-right"></i>
              </button>

              <p className="pbs-form-note">

                <i className="fas fa-info-circle"></i>

                Your enquiry will open in WhatsApp.
                Review your details and press Send.

              </p>

            </form>

          </div>

        </div>

        {/* ==========================================
            GOOGLE MAP LOCATION
        ========================================== */}

        <div className="pbs-map-section">

          <div className="pbs-map-heading">

            <div className="pbs-map-heading-content">

              <div className="pbs-panel-icon">
                <i className="fas fa-map-marked-alt"></i>
              </div>

              <div>

                <h2>Find Our Location</h2>

                <p>
                  Choufula, Pune Solapur Highway,
                  Daund, Pune
                </p>

              </div>

            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=18.454222,74.379333"
              target="_blank"
              rel="noopener noreferrer"
              className="pbs-map-direction"
            >
              <i className="fas fa-directions"></i>
              Get Directions
            </a>

          </div>

          <div className="pbs-map-wrapper">

            <iframe
              src={MAP_URL}
              title="Pune Brick Supplier Office Location"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </div>

          <div className="pbs-map-footer">

            <i className="fas fa-map-marker-alt"></i>

            <p>
              <strong>Pune Brick Supplier:</strong>{" "}
              {ADDRESS}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;