
// import React from "react";

// const Services = () => {
//   const services = [
//     {
//       icon: "/images/service/icon/01.svg",
//       title: "Architectural Design",
//       description:
//         "We craft functional and aesthetic designs to match client visions and project needs.",
//       delay: "100",
//     },
//     {
//       icon: "/images/service/icon/02.svg",
//       title: "Project Management",
//       description:
//         "We manage timelines, resources, and quality to ensure projects are delivered efficiently.",
//       delay: "300",
//     },
//     {
//       icon: "/images/service/icon/03.svg",
//       title: "Structural Engineering",
//       description:
//         "Our engineers ensure that every structure is safe, durable, and compliant with regulations.",
//       delay: "500",
//     },
//     {
//       icon: "/images/service/icon/04.svg",
//       title: "Construction Supervision",
//       description:
//         "We monitor on-site progress to ensure work meets design specifications and safety standards.",
//       delay: "100",
//     },
//     {
//       icon: "/images/service/icon/05.svg",
//       title: "Permits & Compliance",
//       description:
//         "We handle all regulatory approvals, ensuring your project meets local laws and codes.",
//       delay: "300",
//     },
//     {
//       icon: "/images/service/icon/06.svg",
//       title: "Post-Construction Support",
//       description:
//         "After project completion, we provide maintenance guidance and support for longevity.",
//       delay: "500",
//     },
//   ];

//   return (
//     <section className="tmp-service-area tmp-section-gap">
//       <div className="container-2">
//         <div className="section-inner">
//           <div className="row">

//             {/* Service Section Heading */}
//             <div className="col-xl-4">
//               <div className="service-one-wrapper">
//                 <div className="section-title-area">

//                   <p
//                     className="pre-title"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="100"
//                   >
//                     Our Services
//                   </p>

//                   <h2
//                     className="Section-title tmp-title-split"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="300"
//                   >
//                     Comprehensive Construction Services
//                   </h2>

//                   <p
//                     className="desc mb--0"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="500"
//                   >
//                     We provide end-to-end construction solutions, including
//                     planning, execution, and post-project support to ensure
//                     long-lasting quality.
//                   </p>

//                   {/* View All Button */}
//                   <div
//                     className="service-btn-area mt--30"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="600"
//                   >
//                     <a
//                       href="service.html"
//                       className="tmp-btn btn-primary hover-icon-reverse"
//                       data-sal="slide-up"
//                       data-sal-duration="800"
//                       data-sal-delay="300"
//                     >
//                       <span className="icon-reverse-wrapper">
//                         <span className="btn-text">View All</span>

//                         <span className="btn-icon">
//                           <i className="fa-solid fa-arrow-right"></i>
//                         </span>

//                         <span className="btn-icon">
//                           <i className="fa-solid fa-arrow-right"></i>
//                         </span>
//                       </span>
//                     </a>
//                   </div>

//                 </div>
//               </div>
//             </div>

//             {/* Services Cards */}
//             <div className="col-xl-8">
//               <div className="service-wrapper-area">
//                 <div className="row g-5">

//                   {services.map((service, index) => (
//                     <div
//                       className="col-lg-4 col-md-6"
//                       key={index}
//                       data-sal="slide-up"
//                       data-sal-duration="800"
//                       data-sal-delay={service.delay}
//                     >
//                       <div className="service-wrapper">

//                         {/* Service Icon */}
//                         <div className="icon">
//                           <img
//                             src={service.icon}
//                             alt={service.title}
//                           />
//                         </div>

//                         {/* Service Title */}
//                         <h3 className="heading-title">
//                           <a href="service-details.html">
//                             {service.title}
//                           </a>
//                         </h3>

//                         {/* Service Description */}
//                         <p className="desc">
//                           {service.description}
//                         </p>

//                         {/* Know More Button */}
//                         <div className="service-btn-area">
//                           <a
//                             href="service-details.html"
//                             className="service-btn text-btn btn-arrow hover-moving-primary"
//                           >
//                             Know More{" "}
//                             <i className="fal fa-arrow-right"></i>
//                           </a>
//                         </div>

//                       </div>
//                     </div>
//                   ))}

//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;



import React from "react";
import "./Services.css";

/* =========================================
   SVG ICONS
========================================= */

const ServiceIcon = ({ name, size = 30 }) => {
  const icons = {
    bricks: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="1" />
        <path d="M2 9h20M2 15h20M8 3v6M16 3v6M12 9v6M8 15v6M16 15v6" />
      </>
    ),

    blocks: (
      <>
        <path d="m12 2 10 5v10l-10 5-10-5V7Z" />
        <path d="m2 7 10 5 10-5M12 12v10M7 4.5l10 5" />
      </>
    ),

    wholesale: (
      <>
        <rect x="2" y="3" width="9" height="8" rx="1" />
        <rect x="13" y="3" width="9" height="8" rx="1" />
        <rect x="2" y="13" width="9" height="8" rx="1" />
        <rect x="13" y="13" width="9" height="8" rx="1" />
        <path d="M6.5 3v4M17.5 3v4M6.5 13v4M17.5 13v4" />
      </>
    ),

    truck: (
      <>
        <rect x="2" y="4" width="13" height="13" rx="1" />
        <path d="M15 9h4l3 4v4h-7M15 13h7" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
      </>
    ),

    building: (
      <>
        <rect x="4" y="2" width="16" height="20" rx="1" />
        <path d="M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2M9 22v-4h6v4" />
      </>
    ),

    support: (
      <>
        <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
        <rect x="3" y="11" width="4" height="7" rx="2" />
        <rect x="17" y="11" width="4" height="7" rx="2" />
        <path d="M19 18c0 3-3 4-7 4" />
        <path d="M10 22h3" />
      </>
    ),

    check: (
      <path d="m5 12 4 4L19 6" />
    ),

    arrow: (
      <path d="M4 12h16M14 6l6 6-6 6" />
    ),

    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2
      A19.8 19.8 0 0 1 3.1 5.2
      2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7
      l.6 3a2 2 0 0 1-.6 2.1L8.8 11
      a16 16 0 0 0 4.2 4.2l1.2-1.3
      a2 2 0 0 1 2.1-.6l3 .6
      a2 2 0 0 1 2.7 3Z" />
    ),
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || icons.bricks}
    </svg>
  );
};

/* =========================================
   SERVICES DATA
========================================= */

const services = [
  {
    id: 1,
    icon: "bricks",
    title: "Construction Bricks Supply",
    description:
      "Supply of Fly Ash Bricks, Clay Bricks, Red Clay Bricks and Cement Bricks for residential, commercial and industrial construction.",
    features: [
      "Residential Construction",
      "Commercial Construction",
      "Quality Material Selection",
    ],
  },

  {
    id: 2,
    icon: "blocks",
    title: "Blocks & Paving Materials",
    description:
      "AAC Blocks, Siporex Blocks and Paving Blocks for modern building construction, partition walls, parking areas and outdoor flooring.",
    features: [
      "AAC & Siporex Blocks",
      "Paving Blocks",
      "Modern Building Materials",
    ],
  },

  {
    id: 3,
    icon: "wholesale",
    title: "Wholesale & Bulk Supply",
    description:
      "Building material supply solutions for large construction requirements, wholesale purchases and bulk orders across Pune and PCMC.",
    features: [
      "Bulk Material Orders",
      "Wholesale Quotations",
      "Project-Based Supply",
    ],
  },

  {
    id: 4,
    icon: "truck",
    title: "Construction Site Delivery",
    description:
      "Material transportation and delivery coordination for construction sites across Pune, Pimpri Chinchwad, Daund and surrounding areas.",
    features: [
      "Site Delivery Coordination",
      "Material Transportation",
      "Careful Material Handling",
    ],
  },

  {
    id: 5,
    icon: "building",
    title: "Builders & Contractors Supply",
    description:
      "Building material supply assistance for builders, developers, contractors and construction companies with regular project requirements.",
    features: [
      "Builder Requirements",
      "Contractor Material Orders",
      "Construction Project Supply",
    ],
  },

  {
    id: 6,
    icon: "support",
    title: "Material Guidance & Support",
    description:
      "Customer-focused assistance with product selection, material specifications, quantity requirements, quotations and order coordination.",
    features: [
      "Product Information",
      "Material Selection Guidance",
      "Customer Support",
    ],
  },
];

/* =========================================
   MAIN SERVICES COMPONENT
========================================= */

const Services = () => {
  return (
    <section className="pbs-home-services">
      <div className="container">

        <div className="row g-3 align-items-stretch">

          {/* LEFT HEADING SECTION */}

          <div className="col-12 col-xl-4">

            <div className="pbs-hs-intro">

              <div className="pbs-hs-intro-icon">
                <ServiceIcon name="bricks" size={38} />
              </div>

              <span className="pbs-hs-label">
                OUR SERVICES
              </span>

              <h2>
                Reliable Building
                <span> Material Supply Solutions</span>
              </h2>

              <div className="pbs-hs-heading-line">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <p className="pbs-hs-intro-description">
                Pune Brick Supplier offers a comprehensive range
                of bricks, blocks and construction materials for
                residential, commercial and industrial projects
                across Pune and Pimpri Chinchwad.
              </p>

              <p className="pbs-hs-intro-description">
                From wholesale material requirements to bulk orders
                and construction site delivery coordination, we
                support builders, contractors and individual
                customers with suitable building material solutions.
              </p>

              {/* COMPANY HIGHLIGHTS */}

              <div className="pbs-hs-intro-points">

                {[
                  "7 Main Building Material Products",
                  "Wholesale & Bulk Order Supply",
                  "Pune & PCMC Service Coverage",
                  "Customer-Focused Assistance",
                ].map((point) => (

                  <div
                    className="pbs-hs-intro-point"
                    key={point}
                  >
                    <ServiceIcon name="check" size={17} />
                    <span>{point}</span>
                  </div>

                ))}

              </div>

              {/* VIEW ALL SERVICES BUTTON */}

              <a
                href="/services"
                className="pbs-hs-view-all"
              >
                <span>View All Services</span>
                <ServiceIcon name="arrow" size={21} />
              </a>

              {/* CONTACT DETAILS */}

              <a
                href="tel:+919075153184"
                className="pbs-hs-contact"
              >

                <div className="pbs-hs-contact-icon">
                  <ServiceIcon name="phone" size={23} />
                </div>

                <div className="pbs-hs-contact-text">
                  <span>For Material Enquiries</span>
                  <strong>+91 9075153184</strong>
                </div>

              </a>

            </div>

          </div>

          {/* RIGHT SERVICES SECTION */}

          <div className="col-12 col-xl-8">

            <div className="row g-3 pbs-hs-card-row">

              {services.map((service, index) => (

                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={service.id}
                >

                  <article className="pbs-hs-card">

                    {/* ICON AND NUMBER */}

                    <div className="pbs-hs-card-top">

                      <div className="pbs-hs-card-icon">
                        <ServiceIcon
                          name={service.icon}
                          size={30}
                        />
                      </div>

                      <span className="pbs-hs-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>

                    {/* SERVICE CONTENT */}

                    <div className="pbs-hs-card-content">

                      <h3>{service.title}</h3>

                      <div className="pbs-hs-card-line"></div>

                      <p>{service.description}</p>

                      {/* SERVICE FEATURES */}

                      <div className="pbs-hs-features">

                        {service.features.map((feature) => (

                          <div
                            className="pbs-hs-feature"
                            key={feature}
                          >

                            <ServiceIcon
                              name="check"
                              size={15}
                            />

                            <span>{feature}</span>

                          </div>

                        ))}

                      </div>

                    </div>

                    {/* SERVICE FOOTER */}

                    <a
                      href="/services"
                      className="pbs-hs-card-footer"
                      aria-label={`Know more about ${service.title}`}
                    >

                      <span>Know More</span>

                      <div className="pbs-hs-arrow">
                        <ServiceIcon name="arrow" size={18} />
                      </div>

                    </a>

                  </article>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM COMPANY STRIP */}

        <div className="pbs-hs-bottom">

          <div className="pbs-hs-bottom-icon">
            <ServiceIcon name="truck" size={30} />
          </div>

          <div className="pbs-hs-bottom-content">

            <h3>
              Stronger Builds, Brighter Tomorrow
            </h3>

            <p>
              Your building material supply partner for bricks,
              blocks and bulk construction requirements.
            </p>

          </div>

          <a
            href="/contact"
            className="pbs-hs-bottom-btn"
          >
            Contact Us
            <ServiceIcon name="arrow" size={19} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Services;