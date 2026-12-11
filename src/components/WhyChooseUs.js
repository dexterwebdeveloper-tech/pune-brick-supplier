
// import React from "react";

// const WhyChooseUs = () => {

//   const benefits = [
//     "Energy Cost Savings",
//     "Support for Renewable Energy",
//     "Consultation and Customization",
//     "Increased Home Value",
//     "Government Incentives",
//   ];

//   return (
//     <section className="tmp-why-choose-us-area tmp-section-gap">
//       <div className="container-3">
//         <div className="section-inner">
//           <div className="row align-items-center">

//             {/* LEFT IMAGE */}
//             <div
//               className="col-lg-7"
//               data-sal="slide-up"
//               data-sal-duration="800"
//               data-sal-delay="100"
//             >
//               <div className="image-area">
//                 <img
//                   src="/images/banner/09.webp"
//                   width="715"
//                   alt="Why choose our solar solutions"
//                 />
//               </div>
//             </div>

//             {/* RIGHT CONTENT */}
//             <div className="col-lg-5">
//               <div className="why-choose-us-content-area">

//                 {/* SECTION TITLE */}
//                 <div className="section-title-area">

//                   <p
//                     className="pre-title"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="100"
//                   >
//                     Why Choose Us
//                   </p>

//                   <h2
//                     className="section-title tmp-title-split"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="300"
//                   >
//                     If your Building:
//                   </h2>

//                 </div>

//                 {/* BENEFITS LIST */}
//                 <ul
//                   className="service-list"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="400"
//                 >
//                   {benefits.map((benefit, index) => (
//                     <li key={index}>
//                       <i className="far fa-check"></i>
//                       {benefit}
//                     </li>
//                   ))}
//                 </ul>

//                 {/* SERVICE TITLE */}
//                 <h3
//                   className="service-title"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="300"
//                 >
//                   They could be costing you money instead of saving you money!
//                 </h3>

//                 {/* CONTACT AREA */}
//                 <div
//                   className="service-contact-area"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="400"
//                 >
//                   <h4 className="title">
//                     Call Us Free Today On
//                   </h4>

//                   <a href="tel:+44033055044">
//                     <i className="fal fa-phone-alt"></i>

//                     <span className="hover-moving-primary">
//                       +44033055044
//                     </span>
//                   </a>
//                 </div>

//                 {/* BOOK SURVEY BUTTON */}
//                 <div
//                   className="service-btn-area"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="500"
//                 >
//                   <a
//                     href="contact.html"
//                     className="tmp-btn btn-primary hover-icon-reverse"
//                   >
//                     <span className="icon-reverse-wrapper">

//                       <span className="btn-text">
//                         Book Free Survey
//                       </span>

//                       <span className="btn-icon">
//                         <i className="fa-solid fa-arrow-right"></i>
//                       </span>

//                       <span className="btn-icon">
//                         <i className="fa-solid fa-arrow-right"></i>
//                       </span>

//                     </span>
//                   </a>
//                 </div>

//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;













import React from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: "fas fa-cubes",
      title: "Quality Building Materials",
      description:
        "Suitable bricks and blocks for strong and durable construction.",
    },
    {
      icon: "fas fa-tags",
      title: "Competitive Wholesale Pricing",
      description:
        "Affordable pricing options for bulk construction material orders.",
    },
    {
      icon: "fas fa-truck",
      title: "Construction Site Delivery",
      description:
        "Material delivery coordination across Pune and Pimpri Chinchwad.",
    },
    {
      icon: "fas fa-layer-group",
      title: "Wide Range of Products",
      description:
        "Seven main building material categories for diverse project needs.",
    },
    {
      icon: "fas fa-hard-hat",
      title: "Bulk Supply for Construction",
      description:
        "Material supply solutions for builders, contractors and developers.",
    },
    {
      icon: "fas fa-headset",
      title: "Dedicated Customer Support",
      description:
        "Assistance with product selection, quotations and material enquiries.",
    },
  ];

  const images = [
    {
      image: "/images/gallery/5.jpg",
      title: "Quality Construction Bricks",
    },
    {
      image: "/images/gallery/6.jpeg",
      title: "Wholesale Building Materials",
    },
    {
      image: "/images/gallery/7.jpeg",
      title: "Bricks & Blocks Supply",
    },
  ];

  const whatsappMessage = encodeURIComponent(
    "Hello Pune Brick Supplier, I am interested in purchasing bricks and building materials. Please share your product details, pricing and delivery information. Thank you!"
  );

  return (
    <section className="pbs-why-section">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="pbs-why-heading">

          <span className="pbs-why-heading-label">
            <i className="fas fa-shield-alt"></i>
            YOUR TRUSTED BUILDING MATERIAL PARTNER
          </span>

          <h2>
            Why Choose <span>Pune Brick Supplier?</span>
          </h2>

          <div className="pbs-why-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Quality Building Materials for Stronger Builds
            and a Brighter Tomorrow
          </p>

        </div>

        {/* MAIN CONTENT */}
        <div className="row g-3 pbs-why-row">

          {/* LEFT IMAGE SECTION */}
          <div className="col-12 col-lg-6">

            <div className="pbs-why-gallery">

              <div className="pbs-why-gallery-heading">

                <div className="pbs-why-gallery-icon">
                  <i className="fas fa-cubes"></i>
                </div>

                <div>
                  <h3>Building Stronger Foundations</h3>
                  <p>Bricks, Blocks & Construction Materials</p>
                </div>

              </div>

              {/* IMAGE GRID */}
              <div className="pbs-why-image-grid">

                {images.map((item, index) => (
                  <div
                    className={`pbs-why-image-card ${
                      index === 0 ? "pbs-why-main-image" : ""
                    }`}
                    key={item.image}
                  >

                    <img
                      src={item.image}
                      alt={`${item.title} - Pune Brick Supplier`}
                      loading="lazy"
                    />

                    <div className="pbs-why-image-caption">
                      <i className="fas fa-cubes"></i>
                      {item.title}
                    </div>

                  </div>
                ))}

              </div>

              {/* COMPANY INFORMATION */}
              <div className="pbs-why-company-card">

                <div className="pbs-why-product-count">

                  <i className="fas fa-layer-group"></i>

                  <h3>07</h3>

                  <span>Main Products</span>

                </div>

                <div className="pbs-why-company-info">

                  <h3>Pune Brick Supplier</h3>

                  <p>
                    Wholesale Bricks & Building Material Suppliers
                  </p>

                  <span>
                    Stronger Builds, Brighter Tomorrow
                  </span>

                </div>

              </div>

              {/* SUPPLY COVERAGE */}
              <div className="pbs-why-coverage">

                <div className="pbs-why-coverage-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>

                <div>
                  <h4>Our Supply Network</h4>
                  <p>
                    Pune, Pimpri Chinchwad, Daund &
                    Surrounding Areas
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT SECTION */}
          <div className="col-12 col-lg-6">

            <div className="pbs-why-content">

              <div className="pbs-why-content-label">
                <i className="fas fa-hard-hat"></i>
                BUILT ON QUALITY & TRUST
              </div>

              <h2 className="pbs-why-title">
                Reliable Building Materials for
                <span> Every Construction Project</span>
              </h2>

              <div className="pbs-why-title-line"></div>

              <p className="pbs-why-description">
                Pune Brick Supplier offers a wide range of Fly Ash
                Bricks, Clay Bricks, Paving Blocks, Red Clay Bricks,
                Siporex Blocks, AAC Blocks and Cement Bricks for
                residential, commercial and industrial construction
                projects across Pune and Pimpri Chinchwad.
              </p>

              {/* BENEFITS GRID */}
              <div className="pbs-why-benefits">

                {benefits.map((item, index) => (
                  <div
                    className="pbs-why-benefit-card"
                    key={item.title}
                  >

                    <div className="pbs-why-benefit-top">

                      <div className="pbs-why-benefit-icon">
                        <i className={item.icon}></i>
                      </div>

                      <span className="pbs-why-benefit-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    <h3>{item.title}</h3>

                    <div className="pbs-why-benefit-line"></div>

                    <p>{item.description}</p>

                  </div>
                ))}

              </div>

              {/* CONTACT AREA */}
              <div className="pbs-why-contact">

                <div className="pbs-why-contact-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>

                <div className="pbs-why-contact-info">

                  <span>Building Material Enquiries</span>

                  <a href="tel:+919075153184">
                    +91 9075153184
                  </a>

                  <p>
                    Contact us for bulk orders and quotations.
                  </p>

                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="pbs-why-buttons">

                <a
                  href="/contact"
                  className="pbs-why-enquiry-btn"
                >
                  <i className="fas fa-clipboard-list"></i>
                  Get Free Quotation
                  <i className="fas fa-arrow-right"></i>
                </a>

                <a
                  href={`https://wa.me/919075153184?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pbs-why-whatsapp-btn"
                >
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp Enquiry
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;