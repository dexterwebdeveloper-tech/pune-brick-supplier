import React from "react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    title: "Construction Bricks Supply",
    icon: "fas fa-cubes",
    description:
      "Supply of bricks and blocks for residential, commercial and industrial construction projects across Pune and surrounding areas.",
    features: [
      "Residential Construction",
      "Commercial Buildings",
      "Industrial Projects",
    ],
  },
  {
    id: 2,
    title: "Wholesale Bricks Supply",
    icon: "fas fa-boxes",
    description:
      "Wholesale brick supply solutions for builders, contractors, construction companies and building material dealers.",
    features: [
      "Wholesale Enquiries",
      "Large Quantity Orders",
      "Construction Suppliers",
    ],
  },
  {
    id: 3,
    title: "Bulk Construction Material Supply",
    icon: "fas fa-pallet",
    description:
      "Bulk supply of bricks, concrete blocks and paving materials according to construction project requirements.",
    features: [
      "Bulk Material Orders",
      "Project-Based Supply",
      "Quantity Planning",
    ],
  },
  {
    id: 4,
    title: "Construction Site Delivery",
    icon: "fas fa-truck",
    description:
      "Construction material delivery coordination for building sites across Pune, PCMC, Daund and nearby locations.",
    features: [
      "Site Delivery",
      "Transport Coordination",
      "Material Handling",
    ],
  },
  {
    id: 5,
    title: "Residential Project Supply",
    icon: "fas fa-home",
    description:
      "Suitable bricks and blocks for independent houses, bungalows, residential apartments and housing developments.",
    features: [
      "House Construction",
      "Apartment Projects",
      "Residential Masonry",
    ],
  },
  {
    id: 6,
    title: "Commercial Project Supply",
    icon: "fas fa-building",
    description:
      "Building material supply solutions for commercial complexes, office buildings, retail spaces and business premises.",
    features: [
      "Office Buildings",
      "Commercial Complexes",
      "Retail Construction",
    ],
  },
  {
    id: 7,
    title: "Industrial Construction Supply",
    icon: "fas fa-industry",
    description:
      "Bricks and concrete blocks for factories, warehouses, industrial buildings and manufacturing facility construction.",
    features: [
      "Factory Construction",
      "Warehouse Projects",
      "Industrial Buildings",
    ],
  },
  {
    id: 8,
    title: "Builders & Contractors Supply",
    icon: "fas fa-hard-hat",
    description:
      "Construction material supply support for builders, civil contractors, developers and infrastructure project teams.",
    features: [
      "Builder Requirements",
      "Contractor Orders",
      "Project Coordination",
    ],
  },
  {
    id: 9,
    title: "Paving Block Supply",
    icon: "fas fa-th-large",
    description:
      "Paving blocks for parking spaces, driveways, footpaths, garden areas, housing societies and commercial premises.",
    features: [
      "Parking Areas",
      "Outdoor Flooring",
      "Garden Pathways",
    ],
  },
  {
    id: 10,
    title: "Lightweight Block Supply",
    icon: "fas fa-layer-group",
    description:
      "AAC and Siporex block supply for lightweight masonry, partition walls and modern building construction requirements.",
    features: [
      "AAC Blocks",
      "Siporex Blocks",
      "Partition Walls",
    ],
  },
  {
    id: 11,
    title: "Building Material Guidance",
    icon: "fas fa-clipboard-list",
    description:
      "Product selection guidance based on material type, construction application, required dimensions and order quantities.",
    features: [
      "Product Selection",
      "Material Specifications",
      "Quantity Requirements",
    ],
  },
  {
    id: 12,
    title: "Construction Material Enquiry",
    icon: "fas fa-headset",
    description:
      "Customer assistance for construction material availability, product specifications, pricing and supply requirements.",
    features: [
      "Product Information",
      "Price Enquiries",
      "Order Assistance",
    ],
  },
];

const productsData = [
  {
    title: "Fly Ash Bricks Suppliers",
    image: "/images/product/Fly-Ash-Bricks-Suppliers.jpg",
  },
  {
    title: "Clay Bricks Suppliers",
    image: "/images/product/Clay-Bricks-Suppliers.jpg",
  },
  {
    title: "Paving Blocks Suppliers",
    image: "/images/product/Paving-Blocks-Suppliers.jpg",
  },
  {
    title: "Red Clay Brick Suppliers",
    image: "/images/product/Red-clay-brick-Suppliers.jpg",
  },
  {
    title: "Siporex Block Suppliers",
    image: "/images/product/Siporex-Block-Suppliers.jpg",
  },
  {
    title: "AAC Blocks Suppliers",
    image: "/images/product/Aac-Blocks-Suppliers.jpg",
  },
  {
    title: "Cement Bricks Supplier",
    image: "/images/product/Cement-bricks-supplier.jpg",
  },
];

const supplyProcess = [
  {
    number: "01",
    icon: "fas fa-phone-alt",
    title: "Share Requirements",
    description:
      "Contact us with your material type, quantity and construction location.",
  },
  {
    number: "02",
    icon: "fas fa-file-invoice",
    title: "Get Quotation",
    description:
      "Discuss product availability, material prices and transportation charges.",
  },
  {
    number: "03",
    icon: "fas fa-clipboard-check",
    title: "Confirm Order",
    description:
      "Confirm your selected materials, required quantity and supply schedule.",
  },
  {
    number: "04",
    icon: "fas fa-truck-loading",
    title: "Material Supply",
    description:
      "Coordinate material dispatch and delivery to your construction site.",
  },
];

const Services = () => {
  const COMPANY_NAME = "Pune Brick Supplier";
  const CONTACT_NUMBER = "+91 9075153184";
  const WHATSAPP_NUMBER = "919075153184";
  const EMAIL = "sales@punebricksupplier.com";

  const getWhatsAppLink = (service) => {
    const message = [
      `Hello ${COMPANY_NAME},`,
      "",
      "I would like to enquire about your services.",
      "",
      `Required Service: ${service}`,
      "",
      "Please share product availability,",
      "material prices and delivery details.",
      "",
      "Thank you!",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="pbs-services-section">
      <div className="container">

        {/* MAIN SECTION HEADING */}

        <div className="pbs-services-heading">

          <div className="pbs-services-heading-icon">
            <i className="fas fa-hard-hat"></i>
          </div>

          <span className="pbs-services-label">
            BUILDING MATERIAL SUPPLY SOLUTIONS
          </span>

          <h2>
            Our <span>Services</span>
          </h2>

          <div className="pbs-services-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Pune Brick Supplier offers construction material
            supply solutions for residential, commercial and
            industrial projects. From bricks and concrete
            blocks to paving materials and bulk construction
            requirements, we assist builders, contractors
            and individual customers across Pune, Pimpri
            Chinchwad and surrounding locations.
          </p>

        </div>

        {/* SERVICE HIGHLIGHTS */}

        <div className="row g-2 pbs-services-highlights">

          <div className="col-6 col-md-3">
            <div className="pbs-services-highlight">
              <i className="fas fa-cubes"></i>
              <div>
                <strong>7 Products</strong>
                <span>Building Materials</span>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="pbs-services-highlight">
              <i className="fas fa-boxes"></i>
              <div>
                <strong>Bulk Orders</strong>
                <span>Wholesale Supply</span>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="pbs-services-highlight">
              <i className="fas fa-truck"></i>
              <div>
                <strong>Site Delivery</strong>
                <span>Supply Coordination</span>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="pbs-services-highlight">
              <i className="fas fa-headset"></i>
              <div>
                <strong>Customer Support</strong>
                <span>Material Enquiries</span>
              </div>
            </div>
          </div>

        </div>

        {/* SERVICES TITLE */}

        <div className="pbs-services-subheading">

          <div className="pbs-services-subheading-icon">
            <i className="fas fa-tools"></i>
          </div>

          <div>
            <h3>Our Construction Material Services</h3>
            <p>
              Building material solutions for different
              construction requirements
            </p>
          </div>

          <span className="pbs-services-count">
            {servicesData.length} Services
          </span>

        </div>

        {/* SERVICES CARDS */}

        <div className="row g-3 pbs-services-grid">

          {servicesData.map((item, index) => (

            <div
              className="col-12 col-md-4"
              key={item.id}
            >

              <article className="pbs-service-card">

                {/* CARD HEADER */}

                <div className="pbs-service-card-header">

                  <div className="pbs-service-icon">
                    <i className={item.icon}></i>
                  </div>

                  <span className="pbs-service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* CARD CONTENT */}

                <div className="pbs-service-content">

                  <h4>{item.title}</h4>

                  <div className="pbs-service-line"></div>

                  <p>{item.description}</p>

                  <div className="pbs-service-features">

                    {item.features.map((feature, i) => (

                      <div
                        className="pbs-service-feature"
                        key={i}
                      >
                        <i className="fas fa-check-circle"></i>
                        <span>{feature}</span>
                      </div>

                    ))}

                  </div>

                </div>

                {/* CARD FOOTER */}

                <div className="pbs-service-footer">

                  <a
                    href={getWhatsAppLink(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pbs-service-enquiry"
                    aria-label={`Enquire about ${item.title}`}
                  >

                    <span>
                      <i className="fab fa-whatsapp"></i>
                      Enquire Now
                    </span>

                    <i className="fas fa-arrow-right"></i>

                  </a>

                </div>

              </article>

            </div>

          ))}

        </div>

        {/* PRODUCT SUPPLY SECTION */}

        <div className="pbs-services-subheading">

          <div className="pbs-services-subheading-icon">
            <i className="fas fa-cubes"></i>
          </div>

          <div>
            <h3>Building Materials We Supply</h3>
            <p>
              Explore our main construction material products
            </p>
          </div>

        </div>

        <div className="row g-2 pbs-service-products">

          {productsData.map((item, index) => (

            <div
              className="col-12 col-md-6"
              key={index}
            >

              <a
                href={getWhatsAppLink(item.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="pbs-service-product"
              >

                <div className="pbs-service-product-image">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />

                </div>

                <div className="pbs-service-product-info">

                  <h4>{item.title}</h4>

                  <span>
                    Construction Material Supply
                  </span>

                </div>

                <div className="pbs-service-product-arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>

              </a>

            </div>

          ))}

        </div>

        {/* SUPPLY PROCESS HEADING */}

        <div className="pbs-services-subheading">

          <div className="pbs-services-subheading-icon">
            <i className="fas fa-tasks"></i>
          </div>

          <div>
            <h3>How Our Supply Process Works</h3>
            <p>
              Simple steps for construction material enquiries
              and orders
            </p>
          </div>

        </div>

        {/* SUPPLY PROCESS CARDS */}

        <div className="row g-2 pbs-service-process-grid">

          {supplyProcess.map((item) => (

            <div
              className="col-12 col-md-3"
              key={item.number}
            >

              <div className="pbs-service-process-card">

                <span className="pbs-service-process-number">
                  STEP {item.number}
                </span>

                <div className="pbs-service-process-icon">
                  <i className={item.icon}></i>
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </div>

            </div>

          ))}

        </div>

        {/* SERVICE COVERAGE */}

        <div className="pbs-services-coverage">

          <div className="pbs-services-coverage-heading">

            <div className="pbs-services-coverage-icon">
              <i className="fas fa-map-marked-alt"></i>
            </div>

            <div>
              <h3>Our Service Coverage Areas</h3>
              <p>
                Contact us for construction material supply
                availability in your location.
              </p>
            </div>

          </div>

          <div className="pbs-services-coverage-grid">

            {[
              "Pune City",
              "Pimpri Chinchwad",
              "Pune District",
              "Daund",
              "Choufula",
              "Pune Solapur Highway",
              "Haveli",
              "Shirur",
              "Hadapsar",
              "Uruli Kanchan",
              "Kurkumbh MIDC",
              "Ranjangaon MIDC",
            ].map((area, index) => (

              <div
                className="pbs-services-area"
                key={index}
              >
                <i className="fas fa-map-marker-alt"></i>
                <span>{area}</span>
              </div>

            ))}

          </div>

        </div>

        {/* CONTACT SECTION */}

        <div className="pbs-services-contact">

          <div className="pbs-services-contact-heading">

            <div className="pbs-services-contact-icon">
              <i className="fas fa-headset"></i>
            </div>

            <div>

              <h3>
                Need Construction Materials for Your Project?
              </h3>

              <p>
                Contact Pune Brick Supplier for material
                availability, wholesale prices, bulk orders
                and delivery enquiries.
              </p>

            </div>

          </div>

          <div className="row g-2 pbs-services-contact-grid">

            <div className="col-12 col-md-4">

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="pbs-services-contact-item"
              >

                <i className="fas fa-phone-alt"></i>

                <div>
                  <small>CALL US</small>
                  <strong>{CONTACT_NUMBER}</strong>
                </div>

              </a>

            </div>

            <div className="col-12 col-md-4">

              <a
                href={getWhatsAppLink(
                  "Construction Material Supply"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="pbs-services-contact-item"
              >

                <i className="fab fa-whatsapp"></i>

                <div>
                  <small>WHATSAPP ENQUIRY</small>
                  <strong>Chat With Us</strong>
                </div>

              </a>

            </div>

            <div className="col-12 col-md-4">

              <a
                href={`mailto:${EMAIL}`}
                className="pbs-services-contact-item"
              >

                <i className="fas fa-envelope"></i>

                <div>
                  <small>EMAIL US</small>
                  <strong>{EMAIL}</strong>
                </div>

              </a>

            </div>

          </div>

          <div className="pbs-services-address">

            <i className="fas fa-map-marker-alt"></i>

            <address>
              <strong>Pune Brick Supplier</strong>
              <br />
              Choufula (Pune Solapur Highway), Bhausaheb
              Shendge Vyapri Sankul 03, Tal-Daund,
              Dist-Pune, Maharashtra 412203.
            </address>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;