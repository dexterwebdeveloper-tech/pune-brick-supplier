
// import React from "react";

// const WorkingProcess = () => {
//   const processes = [
//     {
//       number: "01",
//       icon: "/images/working-process/icon/01.svg",
//       title: "Project Consultation",
//       description:
//         "Discuss client requirements, assess site conditions, and provide initial construction guidance.",
//       delay: "100",
//     },
//     {
//       number: "02",
//       icon: "/images/working-process/icon/02.svg",
//       title: "Design & Approval",
//       description:
//         "Our architects and engineers prepare detailed plans and obtain necessary permits for the project.",
//       delay: "300",
//     },
//     {
//       number: "03",
//       icon: "/images/working-process/icon/03.svg",
//       title: "Construction & Execution",
//       description:
//         "We carry out all construction activities with precision, ensuring quality, safety, and timely delivery.",
//       delay: "100",
//     },
//     {
//       number: "04",
//       icon: "/images/working-process/icon/04.svg",
//       title: "Post-Construction",
//       description:
//         "We provide ongoing maintenance, inspection, and support to ensure the structure's safety.",
//       delay: "300",
//     },
//   ];

//   return (
//     <section className="tmp-working-process-area tmp-section-gap">
//       <div className="container">

//         {/* Section Title */}
//         <div className="section-title-area">
//           <p
//             className="pre-title"
//             data-sal="slide-up"
//             data-sal-duration="800"
//             data-sal-delay="100"
//           >
//             Our Working Process
//           </p>

//           <h2
//             className="section-title tmp-title-split"
//             data-sal="slide-up"
//             data-sal-duration="800"
//             data-sal-delay="300"
//           >
//             Our Work Process
//           </h2>
//         </div>

//         <div className="section-inner">
//           <div className="row">

//             {/* Working Process Content */}
//             <div className="col-xl-5 content">
//               <div className="working-process-wrapper-area">
//                 <div className="row g-5">

//                   {processes.map((process, index) => (
//                     <div
//                       className="col-md-6"
//                       key={process.number}
//                       data-sal="slide-up"
//                       data-sal-duration="800"
//                       data-sal-delay={process.delay}
//                     >
//                       <div className="working-process-wrapper">

//                         {/* Process Number */}
//                         <span className="number">
//                           {process.number}
//                         </span>

//                         {/* Process Icon */}
//                         <div className="icon">
//                           <img
//                             src={process.icon}
//                             alt={process.title}
//                           />
//                         </div>

//                         {/* Process Title */}
//                         <h3 className="heading-title">
//                           {process.title}
//                         </h3>

//                         {/* Process Description */}
//                         <p className="desc">
//                           {process.description}
//                         </p>

//                       </div>
//                     </div>
//                   ))}

//                 </div>
//               </div>
//             </div>

//             {/* Working Process Images */}
//             <div className="col-xl-7 order-change-lg image">
//               <div className="working-process-image">

//                 <img
//                   src="/images/working-process/01.webp"
//                   width="649"
//                   alt="Construction working process"
//                 />

//                 <img
//                   src="/images/working-process/02.webp"
//                   width="482"
//                   alt="Construction project"
//                   className="floating-img"
//                   data-parallax='{"x": 0, "y": 60}'
//                 />

//               </div>
//             </div>

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default WorkingProcess;














import React from "react";
import "./WorkingProcess.css";

/* =====================================
   INLINE SVG ICONS
===================================== */

const ProcessIcon = ({ name, size = 32 }) => {
  const icons = {
    requirement: (
      <>
        <rect x="5" y="4" width="14" height="18" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M9 10h6M9 14h6M9 18h4" />
      </>
    ),

    quotation: (
      <>
        <path d="M5 2h9l5 5v15H5Z" />
        <path d="M14 2v6h5M9 12h6M9 16h6" />
      </>
    ),

    order: (
      <>
        <path d="m12 2 10 5v10l-10 5-10-5V7Z" />
        <path d="m2 7 10 5 10-5M12 12v10M7 4.5l10 5" />
      </>
    ),

    delivery: (
      <>
        <rect x="2" y="4" width="13" height="13" rx="1" />
        <path d="M15 9h4l3 4v4h-7M15 13h7" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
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

    location: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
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
      {icons[name] || icons.requirement}
    </svg>
  );
};

/* =====================================
   WORKING PROCESS DATA
===================================== */

const processes = [
  {
    number: "01",
    icon: "requirement",
    title: "Share Your Requirements",
    description:
      "Contact us with your required bricks, blocks, material specifications, quantity and construction site location.",
    tag: "Material Enquiry",
  },
  {
    number: "02",
    icon: "quotation",
    title: "Get Material Quotation",
    description:
      "Discuss product availability, wholesale pricing, transportation requirements and suitable building material options.",
    tag: "Pricing & Availability",
  },
  {
    number: "03",
    icon: "order",
    title: "Confirm Your Order",
    description:
      "Finalize your selected building materials, required quantity, payment terms and preferred delivery schedule.",
    tag: "Order Confirmation",
  },
  {
    number: "04",
    icon: "delivery",
    title: "Construction Site Delivery",
    description:
      "We coordinate material loading, transportation and supply to your construction site in Pune and surrounding areas.",
    tag: "Material Supply",
  },
];

/* =====================================
   COMPANY HIGHLIGHTS
===================================== */

const highlights = [
  "Wide Range of Bricks & Blocks",
  "Wholesale and Bulk Material Supply",
  "Residential & Commercial Requirements",
  "Construction Site Delivery Coordination",
];

/* =====================================
   WORKING PROCESS COMPONENT
===================================== */

const WorkingProcess = () => {
  return (
    <section className="pbs-working-process">

      <div className="container">

        {/* SECTION HEADING */}

        <div className="pbs-wp-heading">

          <div className="pbs-wp-label">

            <span></span>

            OUR WORKING PROCESS

            <span></span>

          </div>

          <h2>
            From Your Requirement to
            <span> Site Delivery</span>
          </h2>

          <div className="pbs-wp-heading-line"></div>

          <p>
            Pune Brick Supplier follows a simple and organized
            material supply process to help builders, contractors
            and customers procure suitable construction materials
            across Pune and Pimpri Chinchwad.
          </p>

        </div>

        {/* HORIZONTAL PROCESS TIMELINE */}

        <div className="pbs-wp-timeline">

          <div className="row g-3">

            {processes.map((process) => (

              <div
                className="col-12 col-md-6 col-lg-3"
                key={process.number}
              >

                <article className="pbs-wp-step">

                  {/* CIRCULAR PROCESS ICON */}

                  <div className="pbs-wp-icon-area">

                    <div className="pbs-wp-icon-ring">

                      <div className="pbs-wp-icon">

                        <ProcessIcon
                          name={process.icon}
                          size={35}
                        />

                      </div>

                      <span className="pbs-wp-number">
                        {process.number}
                      </span>

                    </div>

                  </div>

                  {/* PROCESS CONTENT */}

                  <div className="pbs-wp-step-content">

                    <span className="pbs-wp-step-label">
                      STEP {process.number}
                    </span>

                    <h3>
                      {process.title}
                    </h3>

                    <div className="pbs-wp-step-line"></div>

                    <p>
                      {process.description}
                    </p>

                    <div className="pbs-wp-tag">

                      <ProcessIcon
                        name="check"
                        size={15}
                      />

                      <span>
                        {process.tag}
                      </span>

                    </div>

                  </div>

                </article>

              </div>

            ))}

          </div>

        </div>

        {/* MATERIAL SUPPLY INFORMATION */}

        <div className="pbs-wp-supply-section">

          <div className="row g-0 align-items-stretch">

            {/* LEFT IMAGE SECTION */}

            <div className="col-12 col-md-6">

              <div className="pbs-wp-image-area">

                <img
                  src="/images/gallery/5.jpg"
                  alt="Pune Brick Supplier bricks and building material supply"
                  className="pbs-wp-main-image"
                  loading="lazy"
                />

                <div className="pbs-wp-image-overlay"></div>

                <div className="pbs-wp-image-caption">

                  <div className="pbs-wp-image-caption-icon">

                    <ProcessIcon
                      name="delivery"
                      size={29}
                    />

                  </div>

                  <div>

                    <h3>
                      Building Material Supply
                    </h3>

                    <p>
                      Stronger Builds, Brighter Tomorrow
                    </p>

                  </div>

                </div>

                <div className="pbs-wp-product-count">

                  <strong>07</strong>

                  <span>
                    Main Products
                  </span>

                </div>

              </div>

            </div>

            {/* RIGHT INFORMATION SECTION */}

            <div className="col-12 col-md-6">

              <div className="pbs-wp-supply-content">

                <span className="pbs-wp-supply-label">
                  PUNE BRICK SUPPLIER
                </span>

                <h3>
                  Building Materials.
                  <span> Simplified Supply.</span>
                </h3>

                <p>
                  From Fly Ash Bricks and Red Clay Bricks
                  to AAC Blocks, Siporex Blocks, Cement
                  Bricks and Paving Blocks, we assist
                  customers with material selection and
                  construction supply requirements.
                </p>

                {/* HIGHLIGHTS */}

                <div className="pbs-wp-highlights">

                  {highlights.map((item) => (

                    <div
                      className="pbs-wp-highlight"
                      key={item}
                    >

                      <div className="pbs-wp-check-icon">

                        <ProcessIcon
                          name="check"
                          size={15}
                        />

                      </div>

                      <span>{item}</span>

                    </div>

                  ))}

                </div>

                {/* SERVICE LOCATION */}

                <div className="pbs-wp-location">

                  <ProcessIcon
                    name="location"
                    size={20}
                  />

                  <span>
                    Pune, Pimpri Chinchwad & Surrounding Areas
                  </span>

                </div>

                {/* CONTACT BUTTONS */}

                <div className="pbs-wp-buttons">

                  <a
                    href="tel:+919075153184"
                    className="pbs-wp-call-btn"
                  >

                    <ProcessIcon
                      name="phone"
                      size={20}
                    />

                    <span>
                      +91 9075153184
                    </span>

                  </a>

                  <a
                    href="/contact"
                    className="pbs-wp-contact-btn"
                  >

                    <span>
                      Get Quotation
                    </span>

                    <ProcessIcon
                      name="arrow"
                      size={20}
                    />

                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WorkingProcess;