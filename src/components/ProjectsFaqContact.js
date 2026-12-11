
// import React, { useState } from "react";

// const ProjectsFaqContact = () => {

//   // Projects Data
//   const projects = [
//     {
//       image: "/images/project/01.webp",
//       category: "Residential",
//       title: "Modern Residential Construction",
//     },
//     {
//       image: "/images/project/02.webp",
//       category: "Commercial",
//       title: "High-Rise Office Buildings",
//     },
//     {
//       image: "/images/project/03.webp",
//       category: "Industrial",
//       title: "Warehouse & Factory Projects",
//     },
   
//   ];

//   // FAQ Data
//   const faqs = [
//     {
//       question: "What are the benefits of hiring a contractor?",
//       answer:
//         "A professional contractor ensures quality workmanship, adheres to safety standards, manages schedules and budgets, and handles permits and inspections — reducing delays and extra costs.",
//     },
//     {
//       question: "How long does a typical construction project take?",
//       answer:
//         "Timelines vary by scope — small renovations often take weeks, residential builds take months, and large commercial projects can take a year or more. We provide a project schedule after assessment.",
//     },
//     {
//       question: "Do I need permits for construction work?",
//       answer:
//         "Most construction requires local building permits and inspections to meet codes. Our team can handle permit applications and ensure all work complies with regulations.",
//     },
//   ];

//   // FAQ State
//   const [activeFaq, setActiveFaq] = useState(0);

//   // Form State
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Form Data:", formData);

//     alert("Your message has been submitted!");

//     setFormData({
//       name: "",
//       email: "",
//       message: "",
//     });
//   };

//   return (
//     <section className="tmp-project-area bg-project tmp-section-gap">

//       {/* ================= PROJECT SECTION ================= */}

//       <div className="section-title-area">
//         <p
//           className="pre-title"
//           data-sal="slide-up"
//           data-sal-duration="800"
//           data-sal-delay="100"
//         >
//           Our Recent Works
//         </p>

//         <h2
//           className="section-title text-center tmp-title-split"
//           data-sal="slide-up"
//           data-sal-duration="800"
//           data-sal-delay="300"
//         >
//           Our Recently Completed <br />
//           Projects
//         </h2>
//       </div>

//       <div className="section-inner">
//         <div className="container-fluid">
//           <div className="row g-5">

//             {projects.map((project, index) => (
//               <div
//                 className="col-xl-4 col-lg-4 col-md-6"
//                 key={index}
//                 data-sal="slide-up"
//                 data-sal-duration="800"
//                 data-sal-delay={(index % 3 + 1) * 100}
//               >
//                 <div className="project-wrapper">

//                   <div className="image-area">
//                     <a href="portfolio-details.html">
//                       <img
//                         src={project.image}
//                         alt={project.title}
//                         className="img-fluid"
//                       />
//                     </a>
//                   </div>

//                   <div className="content-area">

//                     <p className="tag">
//                       {project.category}
//                     </p>

//                     <h3 className="title">
//                       <a href="portfolio-details.html">
//                         {project.title}
//                       </a>
//                     </h3>

//                     <a
//                       href="service-details.html"
//                       className="service-btn text-btn btn-arrow hover-moving-primary"
//                     >
//                       Know More
//                       <i className="fal fa-arrow-right"></i>
//                     </a>

//                   </div>
//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </div>


//       {/* ================= FAQ AND CONTACT SECTION ================= */}

//       <div className="tmp-faq-area tmp-section-gapTop">
//         <div className="container-3">
//           <div className="section-inner">
//             <div className="row align-items-center">

//               {/* FAQ SECTION */}
//               <div className="col-lg-5">
//                 <div className="faq-content-area">

//                   <div className="section-title-area">

//                     <p
//                       className="pre-title"
//                       data-sal="slide-up"
//                       data-sal-duration="800"
//                       data-sal-delay="100"
//                     >
//                       Contact With Author
//                     </p>

//                     <h2
//                       className="section-title tmp-title-split"
//                       data-sal="slide-up"
//                       data-sal-duration="800"
//                       data-sal-delay="300"
//                     >
//                       Have Any Question? <br />
//                       Ready To Help!
//                     </h2>

//                   </div>

//                   {/* FAQ ACCORDION */}
//                   <div className="accordion-one">

//                     {faqs.map((faq, index) => (
//                       <div
//                         className="accordion-item"
//                         key={index}
//                         data-sal="slide-up"
//                         data-sal-duration="800"
//                         data-sal-delay="100"
//                       >

//                         <h2 className="accordion-header">

//                           <button
//                             className={`accordion-button ${
//                               activeFaq === index ? "" : "collapsed"
//                             }`}
//                             type="button"
//                             aria-expanded={activeFaq === index}
//                             onClick={() =>
//                               setActiveFaq(
//                                 activeFaq === index ? -1 : index
//                               )
//                             }
//                           >
//                             {faq.question}
//                           </button>

//                         </h2>

//                         <div
//                           className={`accordion-collapse collapse ${
//                             activeFaq === index ? "show" : ""
//                           }`}
//                         >
//                           <div className="accordion-body">
//                             <p className="desc">
//                               {faq.answer}
//                             </p>
//                           </div>
//                         </div>

//                       </div>
//                     ))}

//                   </div>

//                 </div>
//               </div>


//               {/* CONTACT FORM */}
//               <div
//                 className="col-lg-6 offset-lg-1 mt_sm--30 mt_md--30"
//                 data-sal="slide-left"
//                 data-sal-duration="800"
//                 data-sal-delay="100"
//               >

//                 <div className="tmp-form-area">

//                   <h3 className="form-title">
//                     GET IN TOUCH NOW!
//                   </h3>

//                   <form onSubmit={handleSubmit}>

//                     {/* NAME */}
//                     <div className="single-wrapper name">

//                       <input
//                         type="text"
//                         name="name"
//                         placeholder="Your Name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                       />

//                       <i className="far fa-user"></i>

//                     </div>

//                     {/* EMAIL */}
//                     <div className="single-wrapper email">

//                       <input
//                         type="email"
//                         name="email"
//                         placeholder="Your Email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                       />

//                       <i className="fal fa-envelope"></i>

//                     </div>

//                     {/* MESSAGE */}
//                     <div className="single-wrapper message">

//                       <textarea
//                         name="message"
//                         placeholder="Your Message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         required
//                       ></textarea>

//                       <i className="fal fa-comment-alt"></i>

//                     </div>

//                     {/* SUBMIT BUTTON */}
//                     <div className="single-wrapper mb--15">

//                       <button
//                         type="submit"
//                         className="tmp-btn btn-primary hover-icon-reverse w-100"
//                       >

//                         <span className="icon-reverse-wrapper">

//                           <span className="btn-text">
//                             Send Your Message
//                           </span>

//                           <span className="btn-icon">
//                             <i className="fa-solid fa-arrow-right"></i>
//                           </span>

//                           <span className="btn-icon">
//                             <i className="fa-solid fa-arrow-right"></i>
//                           </span>

//                         </span>

//                       </button>

//                     </div>

//                     <p className="desc">
//                       I understand that my data will be held securely
//                       <br />
//                       in accordance with the privacy policy.
//                     </p>

//                   </form>

//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default ProjectsFaqContact;













import React, { useState, useId } from "react";
import "./ProjectsFaqContact.css";

/* ==========================================
   SVG ICON COMPONENT
========================================== */

const Icon = ({ name, size = 20 }) => {
  const icons = {
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2" />
      </>
    ),

    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </>
    ),

    factory: (
      <>
        <path d="M3 21V10l6 4V9l6 4V3h4l2 18H3Z" />
        <path d="M7 17h2M12 17h2M17 17h2" />
      </>
    ),

    bricks: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="1" />
        <path d="M2 9h20M2 15h20M8 3v6M16 3v6M12 9v6M8 15v6M16 15v6" />
      </>
    ),

    arrow: (
      <>
        <path d="M4 12h16M14 6l6 6-6 6" />
      </>
    ),

    check: (
      <path d="m5 12 4 4L19 6" />
    ),

    plus: (
      <path d="M12 5v14M5 12h14" />
    ),

    minus: (
      <path d="M5 12h14" />
    ),

    user: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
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

    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),

    message: (
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4
        a8.5 8.5 0 1 1 15-4.5Z" />
    ),

    whatsapp: (
      <>
        <path d="M20.5 3.5a11 11 0 0 0-17.3 13
          L2 22l5.7-1.5A11 11 0 0 0 20.5 3.5Z" />
        <path d="M8 7c-2 1-1 5 2 8s7 4 8 2
          l-3-2-1.5 1c-2-1-4-3-5-5l1-1.5Z" />
      </>
    ),

    help: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3" />
        <path d="M12 17h.01" />
      </>
    ),

    truck: (
      <>
        <rect x="2" y="4" width="13" height="13" rx="1" />
        <path d="M15 9h4l3 4v4h-7" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
      </>
    ),

    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),

    box: (
      <>
        <path d="m12 2 10 5v10l-10 5-10-5V7Z" />
        <path d="m2 7 10 5 10-5M12 12v10M7 4.5l10 5" />
      </>
    ),

    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="18" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M9 11h6M9 15h6M9 19h4" />
      </>
    ),

    chevron: (
      <path d="m6 9 6 6 6-6" />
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
      {icons[name] || icons.check}
    </svg>
  );
};

/* ==========================================
   MATERIAL SUPPLY DATA
========================================== */

const projects = [
  {
    id: 1,
    image: "/images/gallery/5.jpg",
    category: "Residential Supply",
    icon: "home",
    title: "Residential Construction Material Supply",
    description:
      "Quality-focused bricks and blocks for individual houses, residential buildings, apartments and housing development projects.",
    features: [
      "Red Clay Bricks",
      "Fly Ash Bricks",
      "Cement Bricks",
    ],
  },

  {
    id: 2,
    image: "/images/gallery/6.jpeg",
    category: "Commercial Supply",
    icon: "building",
    title: "Commercial Building Material Supply",
    description:
      "Building material supply solutions for commercial complexes, office buildings, retail spaces and modern construction requirements.",
    features: [
      "AAC Blocks",
      "Siporex Blocks",
      "Paving Blocks",
    ],
  },

  {
    id: 3,
    image: "/images/gallery/7.jpeg",
    category: "Industrial Supply",
    icon: "factory",
    title: "Industrial Construction Material Supply",
    description:
      "Bulk bricks, concrete blocks and paving material supply for factories, warehouses, industrial buildings and infrastructure projects.",
    features: [
      "Bulk Material Orders",
      "Construction Blocks",
      "Site Delivery Coordination",
    ],
  },
];

/* ==========================================
   FAQ DATA
========================================== */

const faqs = [
  {
    question: "Which types of bricks does Pune Brick Supplier supply?",
    answer:
      "Pune Brick Supplier offers Fly Ash Bricks, Clay Bricks, Red Clay Bricks, Cement Bricks, AAC Blocks, Siporex Blocks and Paving Blocks for residential, commercial and industrial construction requirements.",
  },

  {
    question: "Do you supply bricks across Pune and Pimpri Chinchwad?",
    answer:
      "We cater to building material enquiries across Pune, Pimpri Chinchwad, Daund and surrounding locations. Delivery availability can be confirmed according to your construction site address and order quantity.",
  },

  {
    question: "Can I purchase bricks in bulk at wholesale prices?",
    answer:
      "Yes, you can enquire about wholesale and bulk brick orders. Pricing depends on the product type, dimensions, required quantity and delivery location.",
  },

  {
    question: "What is the price of bricks in Pune?",
    answer:
      "Brick prices vary according to material type, size, quantity, specifications and transportation requirements. Contact Pune Brick Supplier for an updated quotation based on your requirements.",
  },

  {
    question: "Do you provide construction site delivery?",
    answer:
      "Construction site delivery can be coordinated according to product availability, order quantity, transportation arrangements and site accessibility.",
  },

  {
    question: "Are AAC blocks suitable for residential construction?",
    answer:
      "AAC blocks are commonly used for lightweight masonry and partition walls in residential and commercial buildings. The appropriate block specifications should be selected according to your structural engineer's recommendations.",
  },

  {
    question: "What is the difference between fly ash and red clay bricks?",
    answer:
      "Fly ash bricks are generally manufactured using fly ash and other binding materials, while red clay bricks are produced using fired clay. Their dimensions, strength, water absorption and suitability depend on product specifications.",
  },

  {
    question: "Do you supply paving blocks for parking areas?",
    answer:
      "Paving blocks are available for enquiries related to parking areas, driveways, garden pathways, commercial premises and outdoor flooring. Suitable thickness and specifications depend on the intended application.",
  },

  {
    question: "Can builders and contractors place regular material orders?",
    answer:
      "Builders, contractors, developers and construction companies can contact us to discuss regular material requirements, bulk quotations and project-based supply coordination.",
  },

  {
    question: "How can I order bricks and blocks from Pune Brick Supplier?",
    answer:
      "You can contact us on +91 9075153184 or submit your material requirements through the WhatsApp enquiry form. Share your preferred product, quantity and delivery location to request a quotation.",
  },
];

/* ==========================================
   PRODUCT OPTIONS
========================================== */

const products = [
  "Fly Ash Bricks",
  "Clay Bricks",
  "Paving Blocks",
  "Red Clay Bricks",
  "Siporex Blocks",
  "AAC Blocks",
  "Cement Bricks",
  "Multiple Building Materials",
  "Other Requirements",
];

const initialForm = {
  name: "",
  mobile: "",
  email: "",
  product: "",
  quantity: "",
  location: "",
  message: "",
};

/* ==========================================
   MAIN COMPONENT
========================================== */

const ProjectsFaqContact = () => {
  const faqId = useId();

  const [activeFaq, setActiveFaq] = useState(0);

  const [formData, setFormData] = useState(initialForm);

  const CONTACT_NUMBER = "+91 9075153184";
  const WHATSAPP_NUMBER = "919075153184";
  const EMAIL = "sales@punebricksupplier.com";

  /* FORM CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  /* WHATSAPP FORM SUBMISSION */

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = [
      "Hello Pune Brick Supplier Team,",
      "",
      "I would like to enquire about building materials.",
      "",
      `Name: ${formData.name}`,
      `Mobile: ${formData.mobile}`,
      `Email: ${formData.email || "Not provided"}`,
      `Product: ${formData.product}`,
      `Quantity: ${formData.quantity || "To be discussed"}`,
      `Delivery Location: ${formData.location}`,
      `Requirements: ${formData.message || "Please share details"}`,
      "",
      "Please share your latest quotation, product availability and delivery details.",
      "",
      "Thank You!",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const getEnquiryLink = (title) => {
    const message =
      `Hello Pune Brick Supplier Team,\n\n` +
      `I am interested in ${title}.\n` +
      `Please share product details, prices and delivery information.\n\n` +
      `Thank You!`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="pbs-pfc-section">

      <div className="container">

        {/* ==================================
            MATERIAL SUPPLY SECTION
        ================================== */}

        <div className="pbs-pfc-heading">

          <span className="pbs-pfc-heading-label">
            <Icon name="bricks" size={16} />
            BUILDING MATERIAL SUPPLY
          </span>

          <h2>
            Construction Material
            <span> Supply Solutions</span>
          </h2>

          <div className="pbs-pfc-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Bricks, Blocks and Building Materials for
            Residential, Commercial and Industrial Projects
          </p>

        </div>

        {/* MATERIAL SUPPLY CARDS */}

        <div className="row g-3 pbs-pfc-project-row">

          {projects.map((project, index) => (

            <div
              className="col-12 col-md-4"
              key={project.id}
            >

              <article className="pbs-pfc-project-card">

                {/* PROJECT IMAGE */}

                <div className="pbs-pfc-project-image">

                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className="pbs-pfc-project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="pbs-pfc-project-category">
                    {project.category}
                  </span>

                  <div className="pbs-pfc-image-overlay"></div>

                </div>

                {/* PROJECT CONTENT */}

                <div className="pbs-pfc-project-content">

                  <div className="pbs-pfc-project-title-wrap">

                    <div className="pbs-pfc-project-icon">
                      <Icon name={project.icon} size={24} />
                    </div>

                    <h3>{project.title}</h3>

                  </div>

                  <div className="pbs-pfc-project-line"></div>

                  <p>{project.description}</p>

                  {/* PROJECT FEATURES */}

                  <div className="pbs-pfc-project-features">

                    {project.features.map((feature) => (

                      <div
                        className="pbs-pfc-project-feature"
                        key={feature}
                      >

                        <Icon name="check" size={16} />

                        <span>{feature}</span>

                      </div>

                    ))}

                  </div>

                </div>

                {/* ENQUIRY BUTTON */}

                <a
                  href={getEnquiryLink(project.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pbs-pfc-project-btn"
                >

                  <span>
                    <Icon name="whatsapp" size={18} />
                    Enquire Now
                  </span>

                  <Icon name="arrow" size={19} />

                </a>

              </article>

            </div>

          ))}

        </div>

        {/* ==================================
            COMPANY HIGHLIGHTS
        ================================== */}

        <div className="row g-2 pbs-pfc-highlights">

          {[
            {
              icon: "bricks",
              title: "7 Main Products",
              text: "Building Materials",
            },
            {
              icon: "box",
              title: "Bulk Orders",
              text: "Wholesale Supply",
            },
            {
              icon: "truck",
              title: "Site Delivery",
              text: "Supply Coordination",
            },
            {
              icon: "shield",
              title: "Quality Focus",
              text: "Material Selection",
            },
          ].map((item) => (

            <div
              className="col-6 col-md-3"
              key={item.title}
            >

              <div className="pbs-pfc-highlight">

                <div className="pbs-pfc-highlight-icon">
                  <Icon name={item.icon} size={25} />
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ==================================
            FAQ & CONTACT SECTION
        ================================== */}

        <div className="pbs-pfc-heading pbs-pfc-second-heading">

          <span className="pbs-pfc-heading-label">
            <Icon name="message" size={16} />
            CUSTOMER SUPPORT & ENQUIRIES
          </span>

          <h2>
            Have Any Questions?
            <span> Get In Touch</span>
          </h2>

          <div className="pbs-pfc-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Find answers to common questions and share
            your building material requirements with us.
          </p>

        </div>

        <div className="row g-3 pbs-pfc-contact-row">

          {/* ==================================
              FAQ SECTION
          ================================== */}

          <div className="col-12 col-lg-6">

            <div className="pbs-pfc-faq-panel">

              <div className="pbs-pfc-panel-heading">

                <div className="pbs-pfc-panel-icon">
                  <Icon name="help" size={25} />
                </div>

                <div>

                  <h3>Frequently Asked Questions</h3>

                  <p>
                    Everything about bricks and material supply
                  </p>

                </div>

              </div>

              <div className="pbs-pfc-faq-list">

                {faqs.map((faq, index) => {

                  const isActive = activeFaq === index;

                  return (

                    <div
                      className={`pbs-pfc-faq-item ${
                        isActive ? "pbs-pfc-faq-active" : ""
                      }`}
                      key={index}
                    >

                      <h4 className="pbs-pfc-faq-question">

                        <button
                          type="button"
                          id={`${faqId}-question-${index}`}
                          aria-expanded={isActive}
                          aria-controls={`${faqId}-answer-${index}`}
                          onClick={() =>
                            setActiveFaq(
                              isActive ? -1 : index
                            )
                          }
                        >

                          <span className="pbs-pfc-faq-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="pbs-pfc-faq-text">
                            {faq.question}
                          </span>

                          <span className="pbs-pfc-faq-toggle">

                            <Icon
                              name={isActive ? "minus" : "plus"}
                              size={17}
                            />

                          </span>

                        </button>

                      </h4>

                      <div
                        id={`${faqId}-answer-${index}`}
                        role="region"
                        aria-labelledby={`${faqId}-question-${index}`}
                        hidden={!isActive}
                        className="pbs-pfc-faq-answer"
                      >

                        <p>{faq.answer}</p>

                      </div>

                    </div>

                  );
                })}

              </div>

              {/* FAQ CONTACT STRIP */}

              <a
                href="tel:+919075153184"
                className="pbs-pfc-faq-contact"
              >

                <div className="pbs-pfc-faq-contact-icon">
                  <Icon name="phone" size={22} />
                </div>

                <div>

                  <span>Still Have Questions?</span>

                  <strong>{CONTACT_NUMBER}</strong>

                </div>

                <Icon name="arrow" size={22} />

              </a>

            </div>

          </div>

          {/* ==================================
              CONTACT FORM
          ================================== */}

          <div className="col-12 col-lg-6">

            <div className="pbs-pfc-form-panel">

              <div className="pbs-pfc-panel-heading">

                <div className="pbs-pfc-panel-icon">
                  <Icon name="clipboard" size={25} />
                </div>

                <div>

                  <h3>Building Material Enquiry</h3>

                  <p>
                    Share your requirements for a quotation
                  </p>

                </div>

              </div>

              <form
                className="pbs-pfc-form"
                onSubmit={handleSubmit}
              >

                <div className="row g-3">

                  {/* CUSTOMER NAME */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="pbs-pfc-name">
                      Full Name <span>*</span>
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="user" size={18} />
                      </span>

                      <input
                        id="pbs-pfc-name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                      />

                    </div>

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="pbs-pfc-mobile">
                      Mobile Number <span>*</span>
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="phone" size={18} />
                      </span>

                      <input
                        id="pbs-pfc-mobile"
                        type="tel"
                        name="mobile"
                        placeholder="10 digit mobile number"
                        value={formData.mobile}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        title="Enter a valid 10-digit Indian mobile number"
                        maxLength={10}
                        autoComplete="tel-national"
                        required
                      />

                    </div>

                  </div>

                  {/* EMAIL */}

                  <div className="col-12">

                    <label htmlFor="pbs-pfc-email">
                      Email Address
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="email" size={18} />
                      </span>

                      <input
                        id="pbs-pfc-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />

                    </div>

                  </div>

                  {/* PRODUCT SELECTION */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="pbs-pfc-product">
                      Select Product <span>*</span>
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="bricks" size={18} />
                      </span>

                      <select
                        id="pbs-pfc-product"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select building material
                        </option>

                        {products.map((product) => (

                          <option
                            value={product}
                            key={product}
                          >
                            {product}
                          </option>

                        ))}

                      </select>

                      <span className="pbs-pfc-select-icon">
                        <Icon name="chevron" size={16} />
                      </span>

                    </div>

                  </div>

                  {/* QUANTITY */}

                  <div className="col-12 col-md-6">

                    <label htmlFor="pbs-pfc-quantity">
                      Required Quantity
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="box" size={18} />
                      </span>

                      <input
                        id="pbs-pfc-quantity"
                        type="text"
                        name="quantity"
                        placeholder="e.g. 5000 bricks"
                        value={formData.quantity}
                        onChange={handleChange}
                      />

                    </div>

                  </div>

                  {/* DELIVERY LOCATION */}

                  <div className="col-12">

                    <label htmlFor="pbs-pfc-location">
                      Delivery Location <span>*</span>
                    </label>

                    <div className="pbs-pfc-input-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="location" size={18} />
                      </span>

                      <input
                        id="pbs-pfc-location"
                        type="text"
                        name="location"
                        placeholder="Construction site address or area"
                        value={formData.location}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  {/* MESSAGE */}

                  <div className="col-12">

                    <label htmlFor="pbs-pfc-message">
                      Additional Requirements
                    </label>

                    <div className="pbs-pfc-input-wrap pbs-pfc-textarea-wrap">

                      <span className="pbs-pfc-input-icon">
                        <Icon name="message" size={18} />
                      </span>

                      <textarea
                        id="pbs-pfc-message"
                        name="message"
                        rows={4}
                        placeholder="Share product size, quantity, delivery date or other requirements..."
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>

                    </div>

                  </div>

                  {/* SUBMIT BUTTON */}

                  <div className="col-12">

                    <button
                      type="submit"
                      className="pbs-pfc-submit-btn"
                    >

                      <Icon name="whatsapp" size={22} />

                      <span>Send Enquiry on WhatsApp</span>

                      <Icon name="arrow" size={20} />

                    </button>

                  </div>

                </div>

                {/* FORM NOTE */}

                <div className="pbs-pfc-form-note">

                  <Icon name="shield" size={20} />

                  <p>
                    Your enquiry details will be shared with
                    Pune Brick Supplier through WhatsApp when
                    you send the prepared message.
                  </p>

                </div>

              </form>

              {/* DIRECT CONTACT OPTIONS */}

              <div className="pbs-pfc-direct-contact">

                <a href="tel:+919075153184">

                  <div className="pbs-pfc-direct-icon">
                    <Icon name="phone" size={20} />
                  </div>

                  <div>
                    <span>Call Us</span>
                    <strong>{CONTACT_NUMBER}</strong>
                  </div>

                </a>

                <a href={`mailto:${EMAIL}`}>

                  <div className="pbs-pfc-direct-icon">
                    <Icon name="email" size={20} />
                  </div>

                  <div>
                    <span>Email Us</span>
                    <strong>{EMAIL}</strong>
                  </div>

                </a>

              </div>

            </div>

          </div>

        </div>

        {/* ==================================
            BOTTOM CONTACT STRIP
        ================================== */}

        <div className="pbs-pfc-bottom">

          <div className="pbs-pfc-bottom-icon">
            <Icon name="truck" size={30} />
          </div>

          <div className="pbs-pfc-bottom-content">

            <h3>Looking for Bulk Building Materials?</h3>

            <p>
              Contact Pune Brick Supplier for wholesale bricks,
              blocks, product quotations and site delivery enquiries.
            </p>

          </div>

          <div className="pbs-pfc-bottom-buttons">

            <a
              href="tel:+919075153184"
              className="pbs-pfc-bottom-call"
            >
              <Icon name="phone" size={18} />
              Call Now
            </a>

            <a
              href={getEnquiryLink("Bulk Building Materials")}
              target="_blank"
              rel="noopener noreferrer"
              className="pbs-pfc-bottom-whatsapp"
            >
              <Icon name="whatsapp" size={19} />
              WhatsApp
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProjectsFaqContact;
