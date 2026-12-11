import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";

const productsData = [
  {
    id: 1,
    title: "Fly Ash Bricks Suppliers",
    image: "/images/product/Fly-Ash-Bricks-Suppliers.jpg",
    link: "/fly-ash-bricks-suppliers",
    category: "Construction Bricks",
    description:
      "Fly ash bricks suitable for residential, commercial and industrial construction projects, offering uniform dimensions and a smooth surface finish.",
    features: [
      "Uniform Dimensions",
      "Smooth Surface",
      "Wall Construction",
    ],
  },
  {
    id: 2,
    title: "Clay Bricks Suppliers",
    image: "/images/product/Clay-Bricks-Suppliers.jpg",
    link: "/clay-bricks-suppliers",
    category: "Traditional Bricks",
    description:
      "Traditional clay bricks suitable for house construction, masonry walls, commercial buildings and various structural applications.",
    features: [
      "Traditional Masonry",
      "Residential Projects",
      "Building Construction",
    ],
  },
  {
    id: 3,
    title: "Paving Blocks Suppliers",
    image: "/images/product/Paving-Blocks-Suppliers.jpg",
    link: "/paving-blocks-suppliers",
    category: "Outdoor Flooring",
    description:
      "Paving blocks for parking areas, driveways, pathways, gardens, commercial premises and outdoor landscaping requirements.",
    features: [
      "Outdoor Flooring",
      "Parking Areas",
      "Garden Pathways",
    ],
  },
  {
    id: 4,
    title: "Red Clay Brick Suppliers",
    image: "/images/product/Red-clay-brick-Suppliers.jpg",
    link: "/red-clay-brick-suppliers",
    category: "Red Construction Bricks",
    description:
      "Red clay bricks for residential buildings, compound walls, masonry construction and traditional architectural applications.",
    features: [
      "Traditional Red Bricks",
      "Masonry Walls",
      "Compound Walls",
    ],
  },
  {
    id: 5,
    title: "Siporex Block Suppliers",
    image: "/images/product/Siporex-Block-Suppliers.jpg",
    link: "/siporex-block-suppliers",
    category: "Lightweight Blocks",
    description:
      "Lightweight aerated concrete blocks suitable for partition walls, residential developments and modern commercial construction projects.",
    features: [
      "Lightweight Blocks",
      "Thermal Insulation",
      "Partition Walls",
    ],
  },
  {
    id: 6,
    title: "AAC Blocks Suppliers",
    image: "/images/product/Aac-Blocks-Suppliers.jpg",
    link: "/aac-blocks-suppliers",
    category: "Aerated Concrete Blocks",
    description:
      "Autoclaved aerated concrete blocks designed for lightweight masonry, efficient wall construction and modern building requirements.",
    features: [
      "Lightweight Masonry",
      "Thermal Insulation",
      "Modern Construction",
    ],
  },
  {
    id: 7,
    title: "Cement Bricks Supplier",
    image: "/images/product/Cement-bricks-supplier.jpg",
    link: "/cement-bricks-supplier",
    category: "Concrete Bricks",
    description:
      "Cement bricks suitable for residential, commercial and industrial masonry, boundary walls and general building construction requirements.",
    features: [
      "Concrete Masonry",
      "Boundary Walls",
      "Building Projects",
    ],
  },
];

const Products = () => {
  return (
    <section className="pbs-products-section">
      <div className="container">

        {/* SECTION HEADING */}

        <div className="pbs-products-heading">

          <span className="pbs-products-label">
            <i className="fas fa-cubes"></i>
            OUR BUILDING MATERIALS
          </span>

          <h2>
            Our Main <span>Products</span>
          </h2>

          <div className="pbs-products-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Pune Brick Supplier offers a range of bricks,
            blocks and construction materials for residential,
            commercial and industrial projects across Pune,
            Pimpri Chinchwad and surrounding areas.
            Explore our main building material products.
          </p>

        </div>

        {/* PRODUCT TOP BAR */}

        <div className="pbs-products-topbar">

          <div className="pbs-products-topbar-left">

            <div className="pbs-products-topbar-icon">
              <i className="fas fa-layer-group"></i>
            </div>

            <div>
              <h3>Explore Our Products</h3>
              <p>Building materials for your construction needs</p>
            </div>

          </div>

          <span className="pbs-products-count">
            {productsData.length} Products
          </span>

        </div>

        {/* PRODUCT GRID */}

        <div className="row g-3 pbs-products-row">

          {productsData.map((item, index) => (

            <div
              className="col-12 col-md-4"
              key={item.id}
            >

              <Link
                to={item.link}
                className="pbs-product-card"
                aria-label={`Explore ${item.title}`}
              >

                {/* PRODUCT IMAGE */}

                <div className="pbs-product-image">

                  <img
                    src={item.image}
                    alt={`${item.title} in Pune`}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="pbs-product-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="pbs-product-category">
                    {item.category}
                  </span>

                  <div className="pbs-product-overlay">

                    <span className="pbs-product-overlay-icon">
                      <i className="fas fa-arrow-right"></i>
                    </span>

                  </div>

                </div>

                {/* PRODUCT CONTENT */}

                <div className="pbs-product-content">

                  <div className="pbs-product-title-wrap">

                    <div className="pbs-product-icon">
                      <i className="fas fa-cubes"></i>
                    </div>

                    <h3 className="pbs-product-title">
                      {item.title}
                    </h3>

                  </div>

                  <div className="pbs-product-line"></div>

                  <p className="pbs-product-description">
                    {item.description}
                  </p>

                  {/* PRODUCT FEATURES */}

                  <div className="pbs-product-features">

                    {item.features.map((feature, i) => (

                      <span
                        className="pbs-product-feature"
                        key={i}
                      >

                        <i className="fas fa-check-circle"></i>

                        {feature}

                      </span>

                    ))}

                  </div>

                </div>

                {/* PRODUCT FOOTER */}

                <div className="pbs-product-footer">

                  <span>
                    <i className="fas fa-layer-group"></i>
                    {item.category}
                  </span>

                  <span className="pbs-product-arrow">
                    <i className="fas fa-arrow-right"></i>
                  </span>

                </div>

              </Link>

            </div>

          ))}

        </div>

        {/* BOTTOM CONTACT STRIP */}

        <div className="pbs-products-contact">

          <div className="pbs-products-contact-left">

            <div className="pbs-products-contact-icon">
              <i className="fas fa-truck"></i>
            </div>

            <div>

              <h4>Looking for Building Materials?</h4>

              <p>
                Contact Pune Brick Supplier for product
                availability, bulk orders and supply enquiries.
              </p>

            </div>

          </div>

          <div className="pbs-products-contact-buttons">

            <a
              href="tel:+919075153184"
              className="pbs-products-call"
            >
              <i className="fas fa-phone-alt"></i>
              +91 9075153184
            </a>

            <a
              href={`https://wa.me/919075153184?text=${encodeURIComponent(
                "Hello Pune Brick Supplier, I would like to enquire about bricks and construction materials. Please share product details and prices."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pbs-products-whatsapp"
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

export default Products;