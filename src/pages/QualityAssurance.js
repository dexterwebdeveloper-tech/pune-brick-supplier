import React from "react";
import "./QualityAssurance.css";

const qualityData = [
  {
    id: 1,
    icon: "fas fa-cubes",
    title: "Material Quality",
    description:
      "We focus on selecting suitable bricks and blocks for residential, commercial and industrial construction requirements.",
  },
  {
    id: 2,
    icon: "fas fa-shield-alt",
    title: "Strength & Durability",
    description:
      "Product selection considers compressive strength, durability and suitability for different masonry applications.",
  },
  {
    id: 3,
    icon: "fas fa-ruler-combined",
    title: "Dimensional Accuracy",
    description:
      "Uniform brick dimensions and proper shapes help achieve consistent masonry alignment and efficient construction.",
  },
  {
    id: 4,
    icon: "fas fa-search",
    title: "Product Inspection",
    description:
      "Visual inspection helps identify damaged bricks, surface defects, irregular shapes and other material concerns.",
  },
  {
    id: 5,
    icon: "fas fa-tint",
    title: "Water Absorption",
    description:
      "Water absorption characteristics are important when selecting bricks and blocks for different construction conditions.",
  },
  {
    id: 6,
    icon: "fas fa-leaf",
    title: "Material Efficiency",
    description:
      "Our product range includes fly ash bricks and lightweight aerated concrete blocks for modern construction needs.",
  },
  {
    id: 7,
    icon: "fas fa-truck-loading",
    title: "Careful Material Handling",
    description:
      "Proper loading, stacking and transportation help reduce material damage during handling and delivery.",
  },
  {
    id: 8,
    icon: "fas fa-handshake",
    title: "Customer Satisfaction",
    description:
      "We help customers select suitable building materials according to their project requirements, quantities and budget.",
  },
];

const qualityProcess = [
  {
    number: "01",
    icon: "fas fa-clipboard-list",
    title: "Requirement Analysis",
    description:
      "Understanding construction needs and material specifications.",
  },
  {
    number: "02",
    icon: "fas fa-boxes",
    title: "Material Selection",
    description:
      "Selecting suitable bricks and blocks for the project.",
  },
  {
    number: "03",
    icon: "fas fa-check-double",
    title: "Quality Verification",
    description:
      "Reviewing product condition and applicable specifications.",
  },
  {
    number: "04",
    icon: "fas fa-truck",
    title: "Material Delivery",
    description:
      "Coordinating material handling and supply requirements.",
  },
];

const qualityProducts = [
  "Fly Ash Bricks",
  "Clay Bricks",
  "Paving Blocks",
  "Red Clay Bricks",
  "Siporex Blocks",
  "AAC Blocks",
  "Cement Bricks",
];

const QualityAssurance = () => {
  return (
    <section className="pbs-quality-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="pbs-quality-heading">

          <div className="pbs-quality-heading-icon">
            <i className="fas fa-shield-alt"></i>
          </div>

          <span className="pbs-quality-label">
            OUR COMMITMENT TO QUALITY
          </span>

          <h2>
            Quality <span>Assurance</span>
          </h2>

          <div className="pbs-quality-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            At Pune Brick Supplier, quality is an important
            part of every construction material requirement.
            We focus on suitable material selection, product
            consistency, durability and dependable supply
            solutions for builders, contractors, developers
            and individual customers across Pune and
            Pimpri Chinchwad.
          </p>

        </div>

        {/* QUALITY INTRODUCTION */}

        <div className="row g-3 pbs-quality-intro-row">

          <div className="col-12 col-md-6">

            <div className="pbs-quality-intro-image">

              <img
                src="/images/product/Fly-Ash-Bricks-Suppliers.jpg"
                alt="Construction material quality assurance by Pune Brick Supplier"
                loading="lazy"
                decoding="async"
              />

              <div className="pbs-quality-image-caption">

                <i className="fas fa-shield-alt"></i>

                <div>
                  <strong>Quality-Focused Materials</strong>
                  <span>Stronger Builds • Brighter Tomorrow</span>
                </div>

              </div>

            </div>

          </div>

          <div className="col-12 col-md-6">

            <div className="pbs-quality-intro-content">

              <span className="pbs-quality-small-label">
                <i className="fas fa-check-circle"></i>
                QUALITY FIRST APPROACH
              </span>

              <h3>
                Building Confidence With
                <span> Quality Materials</span>
              </h3>

              <p>
                Choosing the right construction materials
                is essential for achieving reliable building
                performance. Pune Brick Supplier offers
                different types of bricks, paving blocks
                and lightweight concrete blocks to meet
                various construction requirements.
              </p>

              <p>
                Our quality-focused approach considers
                material specifications, dimensional
                consistency, product condition, handling
                and suitability for the intended application.
              </p>

              <div className="pbs-quality-checklist">

                {[
                  "Suitable Construction Materials",
                  "Product Specification Verification",
                  "Consistent Material Selection",
                  "Careful Loading and Handling",
                  "Residential and Commercial Supply",
                  "Customer-Focused Product Guidance",
                ].map((item, index) => (

                  <div
                    className="pbs-quality-check-item"
                    key={index}
                  >
                    <i className="fas fa-check-circle"></i>
                    <span>{item}</span>
                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* QUALITY PARAMETERS HEADING */}

        <div className="pbs-quality-section-title">

          <div className="pbs-quality-title-icon">
            <i className="fas fa-clipboard-check"></i>
          </div>

          <div>
            <h3>Our Quality Assurance Parameters</h3>
            <p>
              Important considerations for construction
              material selection and supply
            </p>
          </div>

        </div>

        {/* QUALITY ASSURANCE CARDS */}

        <div className="row g-3 pbs-quality-card-row">

          {qualityData.map((item, index) => (

            <div
              className="col-12 col-md-6"
              key={item.id}
            >

              <article className="pbs-quality-card">

                <div className="pbs-quality-card-top">

                  <div className="pbs-quality-card-icon">
                    <i className={item.icon}></i>
                  </div>

                  <span className="pbs-quality-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <div className="pbs-quality-card-content">

                  <h4>{item.title}</h4>

                  <div className="pbs-quality-card-line"></div>

                  <p>{item.description}</p>

                </div>

                <div className="pbs-quality-card-decoration">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </article>

            </div>

          ))}

        </div>

        {/* QUALITY PROCESS HEADING */}

        <div className="pbs-quality-section-title">

          <div className="pbs-quality-title-icon">
            <i className="fas fa-tasks"></i>
          </div>

          <div>
            <h3>Our Quality-Focused Supply Process</h3>
            <p>
              From material requirements to construction
              site delivery
            </p>
          </div>

        </div>

        {/* QUALITY PROCESS */}

        <div className="row g-3 pbs-quality-process-row">

          {qualityProcess.map((item) => (

            <div
              className="col-12 col-md-3"
              key={item.number}
            >

              <div className="pbs-quality-process-card">

                <span className="pbs-quality-process-number">
                  STEP {item.number}
                </span>

                <div className="pbs-quality-process-icon">
                  <i className={item.icon}></i>
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </div>

            </div>

          ))}

        </div>

        {/* PRODUCT QUALITY COVERAGE */}

        <div className="pbs-quality-products">

          <div className="pbs-quality-products-heading">

            <div className="pbs-quality-products-icon">
              <i className="fas fa-cubes"></i>
            </div>

            <div>
              <h3>Quality Across Our Product Range</h3>
              <p>
                Building materials for diverse construction
                applications
              </p>
            </div>

          </div>

          <div className="pbs-quality-products-grid">

            {qualityProducts.map((item, index) => (

              <div
                className="pbs-quality-product-item"
                key={index}
              >
                <i className="fas fa-check-circle"></i>
                <span>{item}</span>
              </div>

            ))}

          </div>

        </div>

        {/* QUALITY NOTE */}

        <div className="pbs-quality-note">

          <i className="fas fa-info-circle"></i>

          <p>
            <strong>Quality Information:</strong> Product
            strength, dimensions, water absorption and
            technical specifications may vary depending
            on the material type, manufacturer and grade.
            Customers should confirm the required
            specifications and applicable test reports
            before placing construction material orders.
          </p>

        </div>

        {/* CONTACT SECTION */}

        <div className="pbs-quality-contact">

          <div className="pbs-quality-contact-left">

            <div className="pbs-quality-contact-icon">
              <i className="fas fa-headset"></i>
            </div>

            <div>

              <h4>
                Need Quality Construction Materials?
              </h4>

              <p>
                Connect with Pune Brick Supplier for product
                specifications, availability and bulk supply
                enquiries.
              </p>

            </div>

          </div>

          <div className="pbs-quality-contact-buttons">

            <a
              href="tel:+919075153184"
              className="pbs-quality-call"
            >
              <i className="fas fa-phone-alt"></i>
              +91 9075153184
            </a>

            <a
              href={`https://wa.me/919075153184?text=${encodeURIComponent(
                "Hello Pune Brick Supplier, I would like to enquire about construction material quality, product specifications and availability. Please share the details."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pbs-quality-whatsapp"
            >
              <i className="fab fa-whatsapp"></i>
              WhatsApp
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default QualityAssurance;