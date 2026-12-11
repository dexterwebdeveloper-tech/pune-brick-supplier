// import React, { useState } from "react";

// const About = () => {
//   const [activeTab, setActiveTab] = useState("philosophy");

//   const tabContent = {
//     philosophy: {
//       description:
//         "At Pune Brick Supplier, our philosophy is to support stronger construction through suitable building materials, consistent product quality and customer-focused supply solutions. We believe that every successful construction project begins with the right selection of bricks and blocks.",
//       image: "/images/about/06.webp",
//       points: [
//         "Quality-Focused Building Materials",
//         "Strong and Durable Construction",
//         "Transparent Business Practices",
//         "Customer-Focused Material Supply",
//         "Responsible Material Selection",
//       ],
//     },
//     mission: {
//       description:
//         "Our mission is to provide reliable and affordable bricks, blocks and paving materials to builders, contractors, developers and individual customers across Pune and Pimpri Chinchwad. We aim to simplify construction material procurement through competitive pricing and dependable supply coordination.",
//       image: "/images/about/06.webp",
//       points: [
//         "Reliable Construction Material Supply",
//         "Competitive Wholesale Pricing",
//         "Bulk Order Supply Solutions",
//         "Construction Site Delivery",
//         "Customer Satisfaction and Support",
//       ],
//     },
//     vision: {
//       description:
//         "Our vision is to become a preferred building material supplier across Pune and Maharashtra by offering a diverse range of bricks and blocks, supporting modern construction requirements and developing long-term relationships with customers and construction professionals.",
//       image: "/images/about/06.webp",
//       points: [
//         "Preferred Brick Supplier in Pune",
//         "Modern Construction Material Solutions",
//         "Long-Term Customer Relationships",
//         "Resource-Efficient Building Materials",
//         "Stronger Builds, Brighter Tomorrow",
//       ],
//     },
//   };

//   const tabs = [
//     { id: "philosophy", label: "Our Philosophy" },
//     { id: "mission", label: "Our Mission" },
//     { id: "vision", label: "Our Vision" },
//   ];

//   const currentContent = tabContent[activeTab];

//   return (
//     <section className="tmp-about-area tmp-section-gap">
//       <div className="container">
//         <div className="section-inner">
//           <div className="row align-items-center">

//             {/* ABOUT IMAGES */}
//             <div className="col-xl-7">
//               <div className="about-image-area mr--50">

//                  <img
//                   className="image-one"
//                   src="/images/gallery/5.jpg"
//                   alt="Pune Brick Supplier - Construction Bricks and Blocks"
//                 />

//                 <img
//                   className="image-two"
//                   src="/images/gallery/6.jpeg"
//                   alt="Wholesale Building Material Suppliers in Pune"
//                 />

//                 <div
//                   className="floating-area images-left-right-float"
//                   data-parallax='{"x": -30, "y": 0}'
//                 >
//                   <div className="image">
//                     <img
//                       src="/images/gallery/7.jpeg"
//                       alt="Bricks and Concrete Blocks for Building Construction"
//                     />
//                   </div>
//                 </div>

//                 {/* COMPANY PRODUCT CARD */}
//                 <div
//                   className="about-card"
//                   data-parallax='{"x": 0, "y": -50}'
//                 >

//                   <div className="card-top">

//                     <h3 className="title">
//                       <span className="counter">07</span>
//                     </h3>

//                     <p className="desc">
//                       Main Building Material Products
//                     </p>

//                   </div>

//                   <div className="card-bottom">

//                     <h4 className="title">
//                       Pune Brick Supplier
//                     </h4>

//                     <p className="designation">
//                       Bricks & Building Material Suppliers
//                     </p>

//                     <p className="signature">
//                       Stronger Builds, Brighter Tomorrow
//                     </p>

//                   </div>

//                 </div>
//               </div>
//             </div>

//             {/* ABOUT CONTENT */}
//             <div className="col-xl-5">
//               <div className="about-one-wrapper">

//                 {/* SECTION TITLE */}
//                 <div className="section-title-area">

//                   <p
//                     className="pre-title"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="100"
//                   >
//                     About Pune Brick Supplier
//                   </p>

//                   <h2
//                     className="Section-title tmp-title-split"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="300"
//                   >
//                     Quality Bricks & Blocks for Stronger Construction
//                   </h2>

//                 </div>

//                 {/* COMPANY DESCRIPTION */}
//                 <p
//                   className="desc"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="400"
//                 >
//                   Pune Brick Supplier offers a comprehensive range
//                   of construction materials, including Fly Ash Bricks,
//                   Clay Bricks, Paving Blocks, Red Clay Bricks,
//                   Siporex Blocks, AAC Blocks and Cement Bricks.
//                   We cater to residential, commercial and industrial
//                   construction requirements across Pune, Pimpri
//                   Chinchwad, Daund and surrounding areas with
//                   wholesale supply, bulk orders and material delivery
//                   coordination.
//                 </p>

//                 {/* TABS */}
//                 <div className="tmp-tab-one-start">

//                   <ul
//                     className="nav nav-tabs"
//                     role="tablist"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="100"
//                   >

//                     {tabs.map((tab) => (
//                       <li
//                         className="nav-item"
//                         role="presentation"
//                         key={tab.id}
//                       >

//                         <button
//                           className={`nav-link ${
//                             activeTab === tab.id ? "active" : ""
//                           }`}
//                           id={`about-tab-${tab.id}`}
//                           type="button"
//                           role="tab"
//                           aria-selected={activeTab === tab.id}
//                           aria-controls={`about-panel-${tab.id}`}
//                           onClick={() => setActiveTab(tab.id)}
//                         >
//                           {tab.label}
//                         </button>

//                       </li>
//                     ))}

//                   </ul>

//                   {/* TAB CONTENT */}
//                   <div className="tab-content mt_sm--30">

//                     <div
//                       className="tab-pane fade show active"
//                       id={`about-panel-${activeTab}`}
//                       role="tabpanel"
//                       aria-labelledby={`about-tab-${activeTab}`}
//                     >

//                       <div
//                         className="single-tab-content-one"
//                         data-sal="slide-up"
//                         data-sal-duration="800"
//                         data-sal-delay="100"
//                       >

//                         <p className="desc">
//                           {currentContent.description}
//                         </p>

//                         <div className="tab-area-content">

//                           {/* TAB IMAGE */}
//                           <div className="left-jr">

//                             <div className="image">

//                               <img
//                                 src={currentContent.image}
//                                 width="185"
//                                 alt={`Pune Brick Supplier - ${activeTab}`}
//                                 loading="lazy"
//                               />

//                             </div>

//                           </div>

//                           {/* TAB POINTS */}
//                           <div className="right-jr">

//                             {currentContent.points.map((point, index) => (
//                               <div
//                                 className="single"
//                                 key={index}
//                               >

//                                 <div className="icon">
//                                   <i className="fas fa-check"></i>
//                                 </div>

//                                 <span>{point}</span>

//                               </div>
//                             ))}

//                           </div>

//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* EXPLORE MORE BUTTON */}
//                 <div
//                   className="about-btn-area mt--40 mt_md--30 mt_sm--30"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="100"
//                 >

//                   <a
//                     href="/about"
//                     className="tmp-btn btn-primary hover-icon-reverse"
//                   >

//                     <span className="icon-reverse-wrapper">

//                       <span className="btn-text">
//                         Explore More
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

// export default About;














import React, { useState } from "react";
import "./About.css";

const About = () => {
  const [activeTab, setActiveTab] = useState("philosophy");

  const tabContent = {
    philosophy: {
      description:
        "At Pune Brick Supplier, our philosophy is to support stronger construction through suitable building materials, consistent product quality and customer-focused supply solutions. We believe every successful construction project begins with the right selection of bricks and blocks.",
      image: "/images/about/06.webp",
      points: [
        "Quality-Focused Building Materials",
        "Strong and Durable Construction",
        "Transparent Business Practices",
        "Customer-Focused Material Supply",
        "Responsible Material Selection",
      ],
    },

    mission: {
      description:
        "Our mission is to provide reliable and affordable bricks, blocks and paving materials to builders, contractors, developers and individual customers across Pune and Pimpri Chinchwad through dependable material supply solutions.",
      image: "/images/about/06.webp",
      points: [
        "Reliable Construction Material Supply",
        "Competitive Wholesale Pricing",
        "Bulk Order Supply Solutions",
        "Construction Site Delivery",
        "Customer Satisfaction and Support",
      ],
    },

    vision: {
      description:
        "Our vision is to become a preferred building material supplier across Pune and Maharashtra by offering a diverse range of bricks and blocks, supporting modern construction requirements and developing long-term customer relationships.",
      image: "/images/about/06.webp",
      points: [
        "Preferred Brick Supplier in Pune",
        "Modern Construction Material Solutions",
        "Long-Term Customer Relationships",
        "Resource-Efficient Building Materials",
        "Stronger Builds, Brighter Tomorrow",
      ],
    },
  };

  const tabs = [
    {
      id: "philosophy",
      label: "Our Philosophy",
      icon: "fas fa-lightbulb",
    },
    {
      id: "mission",
      label: "Our Mission",
      icon: "fas fa-bullseye",
    },
    {
      id: "vision",
      label: "Our Vision",
      icon: "fas fa-eye",
    },
  ];

  const currentContent = tabContent[activeTab];

  return (
    <section className="pbs-about-section">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="pbs-about-heading">

          <span className="pbs-about-heading-label">
            <i className="fas fa-building"></i>
            ABOUT OUR COMPANY
          </span>

          <h2>
            About <span>Pune Brick Supplier</span>
          </h2>

          <div className="pbs-about-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Stronger Builds, Brighter Tomorrow
          </p>

        </div>

        {/* MAIN ABOUT ROW */}
        <div className="row g-3 pbs-about-row">

          {/* LEFT IMAGE SECTION */}
          <div className="col-12 col-lg-6">

            <div className="pbs-about-gallery">

              <div className="pbs-about-gallery-header">

                <div className="pbs-about-gallery-icon">
                  <i className="fas fa-cubes"></i>
                </div>

                <div>
                  <h3>Our Building Materials</h3>
                  <p>Bricks, Blocks & Construction Materials</p>
                </div>

              </div>

              {/* IMAGE GRID */}
              <div className="pbs-about-image-grid">

                {/* MAIN IMAGE */}
                <div className="pbs-about-main-image">

                  <img
                    src="/images/gallery/5.jpg"
                    alt="Construction bricks suppliers in Pune"
                    loading="lazy"
                  />

                  <div className="pbs-about-image-caption">
                    <i className="fas fa-cubes"></i>
                    Construction Bricks
                  </div>

                </div>

                {/* SECOND IMAGE */}
                <div className="pbs-about-small-image">

                  <img
                    src="/images/gallery/6.jpeg"
                    alt="Wholesale building materials suppliers in Pune"
                    loading="lazy"
                  />

                  <div className="pbs-about-image-caption">
                    Building Materials
                  </div>

                </div>

                {/* THIRD IMAGE */}
                <div className="pbs-about-small-image">

                  <img
                    src="/images/gallery/7.jpeg"
                    alt="Bricks and blocks supply in Pune"
                    loading="lazy"
                  />

                  <div className="pbs-about-image-caption">
                    Bricks & Blocks
                  </div>

                </div>

              </div>

              {/* COMPANY PRODUCT CARD */}
              <div className="pbs-about-company-card">

                <div className="pbs-about-product-counter">

                  <i className="fas fa-layer-group"></i>

                  <h3>07</h3>

                  <span>Main Products</span>

                </div>

                <div className="pbs-about-company-info">

                  <h3>Pune Brick Supplier</h3>

                  <p>
                    Bricks & Building Material Suppliers
                  </p>

                  <span>
                    Stronger Builds, Brighter Tomorrow
                  </span>

                </div>

              </div>

              {/* GALLERY HIGHLIGHTS */}
              <div className="pbs-about-highlights">

                <div className="pbs-about-highlight">
                  <i className="fas fa-cubes"></i>
                  <span>Bulk Supply</span>
                </div>

                <div className="pbs-about-highlight">
                  <i className="fas fa-truck"></i>
                  <span>Site Delivery</span>
                </div>

                <div className="pbs-about-highlight">
                  <i className="fas fa-shield-alt"></i>
                  <span>Quality Focus</span>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT SECTION */}
          <div className="col-12 col-lg-6">

            <div className="pbs-about-content">

              <div className="pbs-about-content-label">
                <i className="fas fa-hard-hat"></i>
                YOUR BUILDING MATERIAL PARTNER
              </div>

              <h2 className="pbs-about-title">
                Quality Bricks & Blocks for
                <span> Stronger Construction</span>
              </h2>

              <div className="pbs-about-title-line"></div>

              <p className="pbs-about-description">
                Pune Brick Supplier offers a comprehensive range
                of construction materials, including Fly Ash Bricks,
                Clay Bricks, Paving Blocks, Red Clay Bricks,
                Siporex Blocks, AAC Blocks and Cement Bricks.
              </p>

              <p className="pbs-about-description">
                We cater to residential, commercial and industrial
                construction requirements across Pune, Pimpri
                Chinchwad, Daund and surrounding areas with
                wholesale supply, bulk orders and material
                delivery coordination.
              </p>

              {/* TABS */}
              <div className="pbs-about-tabs">

                <div
                  className="pbs-about-tab-buttons"
                  role="tablist"
                  aria-label="About Pune Brick Supplier"
                >

                  {tabs.map((tab, index) => (
                    <button
                      key={tab.id}
                      id={`pbs-about-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      aria-controls="pbs-about-tab-panel"
                      tabIndex={activeTab === tab.id ? 0 : -1}
                      className={`pbs-about-tab-button ${
                        activeTab === tab.id ? "active" : ""
                      }`}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(event) => {
                        let nextIndex;

                        if (event.key === "ArrowRight") {
                          nextIndex = (index + 1) % tabs.length;
                        } else if (event.key === "ArrowLeft") {
                          nextIndex =
                            (index - 1 + tabs.length) % tabs.length;
                        } else if (event.key === "Home") {
                          nextIndex = 0;
                        } else if (event.key === "End") {
                          nextIndex = tabs.length - 1;
                        } else {
                          return;
                        }

                        event.preventDefault();

                        const nextTab = tabs[nextIndex].id;

                        setActiveTab(nextTab);

                        document
                          .getElementById(`pbs-about-tab-${nextTab}`)
                          ?.focus();
                      }}
                    >

                      <i className={tab.icon}></i>

                      <span>{tab.label}</span>

                    </button>
                  ))}

                </div>

                {/* TAB CONTENT */}
                <div
                  className="pbs-about-tab-panel"
                  id="pbs-about-tab-panel"
                  role="tabpanel"
                  aria-labelledby={`pbs-about-tab-${activeTab}`}
                  tabIndex={0}
                >

                  <div className="pbs-about-tab-heading">

                    <div className="pbs-about-tab-heading-icon">
                      <i
                        className={
                          tabs.find((tab) => tab.id === activeTab).icon
                        }
                      ></i>
                    </div>

                    <h3>
                      {
                        tabs.find((tab) => tab.id === activeTab)
                          .label
                      }
                    </h3>

                  </div>

                  <p className="pbs-about-tab-description">
                    {currentContent.description}
                  </p>

                  <div className="pbs-about-tab-grid">

                    {/* TAB IMAGE */}
                    <div className="pbs-about-tab-image">

                      <img
                        src={currentContent.image}
                        alt={`Pune Brick Supplier - ${activeTab}`}
                        loading="lazy"
                      />

                    </div>

                    {/* TAB POINTS */}
                    <div className="pbs-about-tab-points">

                      {currentContent.points.map((point, index) => (
                        <div
                          className="pbs-about-tab-point"
                          key={index}
                        >

                          <div className="pbs-about-check-icon">
                            <i className="fas fa-check"></i>
                          </div>

                          <span>{point}</span>

                        </div>
                      ))}

                    </div>

                  </div>

                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="pbs-about-buttons">

                <a
                  href="/about"
                  className="pbs-about-explore-btn"
                >
                  <i className="fas fa-building"></i>
                  Explore More
                  <i className="fas fa-arrow-right"></i>
                </a>

                <a
                  href="tel:+919075153184"
                  className="pbs-about-call-btn"
                >
                  <i className="fas fa-phone-alt"></i>
                  Contact Us
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;