import React, { useState } from "react";
import "./Career.css";

/* =========================================
   COMPANY INFORMATION
========================================= */

const CONTACT = {
  name: "Pune Brick Supplier",
  phone: "+91 9075153184",
  phoneLink: "tel:+919075153184",
  whatsapp: "919075153184",
  email: "sales@punebricksupplier.com",
  website: "https://www.punebricksupplier.com/",
};

/* =========================================
   CAREER BENEFITS
========================================= */

const benefits = [
  {
    id: 1,
    icon: "fas fa-chart-line",
    title: "Career Growth",
    description:
      "Develop your professional skills and explore career opportunities in the growing construction material supply industry.",
  },
  {
    id: 2,
    icon: "fas fa-users",
    title: "Supportive Work Environment",
    description:
      "Work with a dedicated team that values cooperation, professional development and mutual respect.",
  },
  {
    id: 3,
    icon: "fas fa-industry",
    title: "Industry Experience",
    description:
      "Gain practical knowledge of bricks, construction blocks, material distribution and building supply operations.",
  },
  {
    id: 4,
    icon: "fas fa-handshake",
    title: "Professional Opportunities",
    description:
      "Explore opportunities in sales, customer service, logistics, warehouse management and business development.",
  },
  {
    id: 5,
    icon: "fas fa-graduation-cap",
    title: "Learning & Development",
    description:
      "Improve your product knowledge, communication skills and understanding of construction material requirements.",
  },
  {
    id: 6,
    icon: "fas fa-hard-hat",
    title: "Safety & Teamwork",
    description:
      "Be part of a workplace that encourages responsible working practices, teamwork and operational safety.",
  },
];

/* =========================================
   CAREER OPPORTUNITIES
========================================= */

const jobs = [
  {
    id: 1,
    title: "Sales Executive",
    icon: "fas fa-chart-bar",
    department: "Sales & Marketing",
    location: "Pune / PCMC",
    type: "Full Time",
    experience: "Fresher / Experienced",
    description:
      "Connect with builders, contractors, construction companies and dealers to promote bricks and construction material supply services.",
  },
  {
    id: 2,
    title: "Business Development Executive",
    icon: "fas fa-briefcase",
    department: "Business Development",
    location: "Pune",
    type: "Full Time",
    experience: "1–3 Years Preferred",
    description:
      "Develop new business relationships, identify construction projects and expand our customer and dealer network.",
  },
  {
    id: 3,
    title: "Customer Support Executive",
    icon: "fas fa-headset",
    department: "Customer Service",
    location: "Pune / PCMC",
    type: "Full Time",
    experience: "Fresher / Experienced",
    description:
      "Handle customer enquiries, product information, quotations, order coordination and delivery-related communication.",
  },
  {
    id: 4,
    title: "Warehouse Supervisor",
    icon: "fas fa-warehouse",
    department: "Warehouse Operations",
    location: "Pune",
    type: "Full Time",
    experience: "Experience Preferred",
    description:
      "Manage stock records, material loading, inventory coordination and warehouse operations for construction products.",
  },
  {
    id: 5,
    title: "Transport & Logistics Coordinator",
    icon: "fas fa-truck",
    department: "Logistics",
    location: "Pune / PCMC",
    type: "Full Time",
    experience: "Experience Preferred",
    description:
      "Coordinate vehicle scheduling, material dispatch and delivery arrangements for construction sites and customers.",
  },
  {
    id: 6,
    title: "Digital Marketing Executive",
    icon: "fas fa-laptop-code",
    department: "Digital Marketing",
    location: "Pune",
    type: "Full Time",
    experience: "Fresher / Experienced",
    description:
      "Support online marketing, lead generation, social media promotion and digital business development activities.",
  },
];

/* =========================================
   INITIAL FORM DATA
========================================= */

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  location: "",
  qualification: "",
  position: "",
  experience: "",
  productKnowledge: "",
  message: "",
  consent: false,
};

/* =========================================
   CAREER COMPONENT
========================================= */

const Career = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("");

  /* =========================================
     HANDLE INPUT CHANGE
  ========================================= */

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    let updatedValue = type === "checkbox" ? checked : value;

    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitStatus("");
  };

  /* =========================================
     APPLY FOR POSITION
  ========================================= */

  const handleApply = (position) => {
    setFormData((previous) => ({
      ...previous,
      position,
    }));

    setErrors((previous) => ({
      ...previous,
      position: "",
    }));

    setSubmitStatus("");

    document
      .getElementById("pbs-career-application")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  /* =========================================
     FORM VALIDATION
  ========================================= */

  const validateForm = () => {
    const newErrors = {};

    if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone =
        "Please enter a valid 10-digit mobile number.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Please enter your current location.";
    }

    if (!formData.qualification.trim()) {
      newErrors.qualification =
        "Please enter your qualification.";
    }

    if (!formData.position) {
      newErrors.position = "Please select a job position.";
    }

    if (!formData.experience) {
      newErrors.experience =
        "Please select your work experience.";
    }

    if (!formData.consent) {
      newErrors.consent =
        "Please confirm before submitting your application.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* =========================================
     WHATSAPP APPLICATION SUBMISSION
  ========================================= */

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setSubmitStatus(
        "Please complete all required fields correctly."
      );
      return;
    }

    const applicationMessage = `
Hello Pune Brick Supplier Team,

I would like to apply for a career opportunity at your company.

*JOB APPLICATION*

*Full Name:* ${formData.fullName.trim()}
*Mobile Number:* +91 ${formData.phone}
*Email Address:* ${formData.email.trim()}
*Current Location:* ${formData.location.trim()}
*Qualification:* ${formData.qualification.trim()}
*Applying For:* ${formData.position}
*Work Experience:* ${formData.experience}
*Product Knowledge:* ${
      formData.productKnowledge || "Not specified"
    }

*Additional Information:*
${formData.message.trim() || "Not provided"}

Please let me know about suitable career opportunities and the further recruitment process.

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/${
      CONTACT.whatsapp
    }?text=${encodeURIComponent(applicationMessage)}`;

    setSubmitStatus(
      "Your application details are ready. Please send the message through WhatsApp to complete your application."
    );

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =========================================
     RESET APPLICATION FORM
  ========================================= */

  const handleReset = () => {
    setFormData({ ...initialForm });
    setErrors({});
    setSubmitStatus("");
  };

  return (
    <main className="pbs-career-page">

      {/* =====================================
          CAREER HERO SECTION
      ===================================== */}

      <section className="pbs-career-hero">
        <div className="pbs-career-hero-pattern" />

        <div className="container">
          <div className="pbs-career-hero-layout">

            <div className="pbs-career-hero-content">

              <span className="pbs-career-hero-label">
                <i className="fas fa-hard-hat" />
                BUILD YOUR FUTURE WITH US
              </span>

              <h1>
                Strong Foundations.
                <span> Stronger Careers.</span>
              </h1>

              <p>
                Join Pune Brick Supplier and explore career
                opportunities in the construction material
                supply industry. Build your professional
                future while contributing to stronger
                infrastructure across Pune and Pimpri Chinchwad.
              </p>

              <div className="pbs-career-hero-buttons">

                <a
                  href="#pbs-career-openings"
                  className="pbs-career-primary-btn"
                >
                  Explore Opportunities
                  <i className="fas fa-arrow-right" />
                </a>

                <a
                  href="#pbs-career-application"
                  className="pbs-career-outline-btn"
                >
                  <i className="fas fa-file-alt" />
                  Apply Now
                </a>

              </div>

              <div className="pbs-career-hero-location">
                <i className="fas fa-map-marker-alt" />
                Pune & Pimpri Chinchwad, Maharashtra
              </div>

            </div>

            <div className="pbs-career-hero-visual">

              <div className="pbs-career-brick-pattern">

                {Array.from({ length: 12 }, (_, index) => (
                  <span key={index} />
                ))}

              </div>

              <div className="pbs-career-hero-logo">

                <img
                  src="/images/logo.jpg"
                  alt="Pune Brick Supplier Logo"
                />

              </div>

              <div className="pbs-career-hero-slogan">
                <span>STRONGER BUILDS</span>
                <i className="fas fa-circle" />
                <span>BRIGHTER TOMORROW</span>
              </div>

            </div>

          </div>
        </div>

        <div className="pbs-career-hero-bottom" />
      </section>

      {/* =====================================
          CAREER INTRODUCTION
      ===================================== */}

      <section className="pbs-career-intro">
        <div className="container">

          <div className="pbs-career-intro-layout">

            <div className="pbs-career-intro-content">

              <span className="pbs-career-section-label">
                <i className="fas fa-building" />
                CAREER AT PUNE BRICK SUPPLIER
              </span>

              <h2>
                Build More Than Structures.
                <span> Build Your Career.</span>
              </h2>

              <p>
                Pune Brick Supplier welcomes individuals
                interested in building a career in the
                construction material supply sector. We
                believe that dedicated people, practical
                knowledge and teamwork are important
                foundations of a successful business.
              </p>

              <p>
                Explore professional opportunities related
                to Fly Ash Bricks, Clay Bricks, Paving Blocks,
                Red Clay Bricks, Siporex Blocks, AAC Blocks
                and Cement Bricks. Whether you are a fresher
                or an experienced professional, you can
                submit your profile for suitable opportunities.
              </p>

              <a
                href="#pbs-career-application"
                className="pbs-career-text-link"
              >
                Start Your Career Journey
                <i className="fas fa-arrow-right" />
              </a>

            </div>

            <div className="pbs-career-product-panel">

              <div className="pbs-career-product-heading">

                <div className="pbs-career-product-icon">
                  <i className="fas fa-cubes" />
                </div>

                <div>
                  <span>OUR INDUSTRY</span>
                  <h3>Construction Materials</h3>
                </div>

              </div>

              <div className="pbs-career-product-list">

                {[
                  "Fly Ash Bricks",
                  "Clay Bricks",
                  "Paving Blocks",
                  "Red Clay Bricks",
                  "Siporex Blocks",
                  "AAC Blocks",
                  "Cement Bricks",
                ].map((product) => (
                  <div
                    className="pbs-career-product-item"
                    key={product}
                  >
                    <i className="fas fa-check-circle" />
                    <span>{product}</span>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          WHY JOIN US
      ===================================== */}

      <section className="pbs-career-benefits">
        <div className="container">

          <div className="pbs-career-heading">

            <span className="pbs-career-section-label">
              <i className="fas fa-users" />
              GROW WITH OUR TEAM
            </span>

            <h2>
              Why Join <span>Pune Brick Supplier?</span>
            </h2>

            <p>
              Discover opportunities to develop your skills,
              gain industry experience and build meaningful
              professional relationships.
            </p>

          </div>

          <div className="pbs-career-benefits-grid">

            {benefits.map((benefit) => (
              <article
                className="pbs-career-benefit-card"
                key={benefit.id}
              >

                <span className="pbs-career-benefit-number">
                  0{benefit.id}
                </span>

                <div className="pbs-career-benefit-icon">
                  <i className={benefit.icon} />
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

                <div className="pbs-career-benefit-line" />

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================
          JOB OPPORTUNITIES
      ===================================== */}

      <section
        className="pbs-career-openings"
        id="pbs-career-openings"
      >
        <div className="container">

          <div className="pbs-career-heading">

            <span className="pbs-career-section-label">
              <i className="fas fa-briefcase" />
              EXPLORE CAREER OPPORTUNITIES
            </span>

            <h2>
              Find Your <span>Next Career Opportunity</span>
            </h2>

            <p>
              Submit your application for your preferred
              department. Positions are subject to current
              requirements and availability.
            </p>

          </div>

          <div className="pbs-career-jobs-grid">

            {jobs.map((job) => (
              <article
                className="pbs-career-job-card"
                key={job.id}
              >

                <div className="pbs-career-job-header">

                  <div className="pbs-career-job-icon">
                    <i className={job.icon} />
                  </div>

                  <span className="pbs-career-job-type">
                    {job.type}
                  </span>

                </div>

                <span className="pbs-career-department">
                  {job.department}
                </span>

                <h3>{job.title}</h3>

                <div className="pbs-career-job-meta">

                  <span>
                    <i className="fas fa-map-marker-alt" />
                    {job.location}
                  </span>

                  <span>
                    <i className="fas fa-user-tie" />
                    {job.experience}
                  </span>

                </div>

                <p>{job.description}</p>

                <button
                  type="button"
                  className="pbs-career-apply-btn"
                  onClick={() => handleApply(job.title)}
                >
                  Apply For This Position
                  <i className="fas fa-arrow-right" />
                </button>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* =====================================
          APPLICATION SECTION
      ===================================== */}

      <section
        className="pbs-career-application"
        id="pbs-career-application"
      >
        <div className="container">

          <div className="pbs-career-heading">

            <span className="pbs-career-section-label">
              <i className="fas fa-file-alt" />
              SUBMIT YOUR APPLICATION
            </span>

            <h2>
              Take The First Step.
              <span> Apply Today.</span>
            </h2>

            <p>
              Share your professional details with our team
              for suitable career opportunities at Pune
              Brick Supplier.
            </p>

          </div>

          <div className="pbs-career-application-layout">

            {/* CONTACT INFORMATION */}

            <aside className="pbs-career-contact-panel">

              <div className="pbs-career-contact-top">

                <div className="pbs-career-contact-main-icon">
                  <i className="fas fa-user-tie" />
                </div>

                <span>LET'S BUILD TOGETHER</span>

                <h3>Your Future Starts Here</h3>

                <p>
                  Interested in joining our team? Connect
                  with Pune Brick Supplier for career
                  enquiries and recruitment information.
                </p>

              </div>

              <div className="pbs-career-contact-item">

                <div className="pbs-career-contact-icon">
                  <i className="fas fa-phone-alt" />
                </div>

                <div>
                  <h4>Call Our Team</h4>
                  <a href={CONTACT.phoneLink}>
                    {CONTACT.phone}
                  </a>
                </div>

              </div>

              <div className="pbs-career-contact-item">

                <div className="pbs-career-contact-icon">
                  <i className="fas fa-envelope" />
                </div>

                <div>
                  <h4>Email Your Resume</h4>
                  <a href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                </div>

              </div>

              <div className="pbs-career-contact-item">

                <div className="pbs-career-contact-icon">
                  <i className="fas fa-map-marker-alt" />
                </div>

                <div>
                  <h4>Work Location</h4>
                  <p>
                    Pune & Pimpri Chinchwad,
                    Maharashtra, India
                  </p>
                </div>

              </div>

              <div className="pbs-career-contact-item">

                <div className="pbs-career-contact-icon">
                  <i className="fas fa-globe" />
                </div>

                <div>
                  <h4>Visit Our Website</h4>

                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.punebricksupplier.com
                  </a>

                </div>

              </div>

              <div className="pbs-career-contact-note">
                <i className="fas fa-info-circle" />

                <p>
                  You can send your resume directly to our
                  email address along with your preferred
                  job position.
                </p>
              </div>

              <a
                href={`https://wa.me/${
                  CONTACT.whatsapp
                }?text=${encodeURIComponent(
                  "Hello Pune Brick Supplier Team, I would like to enquire about career opportunities at your company."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pbs-career-contact-whatsapp"
              >
                <i className="fab fa-whatsapp" />
                Career Enquiry
              </a>

            </aside>

            {/* APPLICATION FORM */}

            <div className="pbs-career-form-panel">

              <div className="pbs-career-form-heading">

                <div className="pbs-career-form-heading-icon">
                  <i className="fas fa-clipboard-list" />
                </div>

                <div>
                  <h3>Career Application Form</h3>
                  <p>
                    Fields marked with * are required.
                  </p>
                </div>

              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="pbs-career-form"
              >

                <div className="pbs-career-form-grid">

                  {/* FULL NAME */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-fullName">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="career-fullName"
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.fullName)}
                      className={
                        errors.fullName
                          ? "pbs-career-input-error"
                          : ""
                      }
                    />

                    {errors.fullName && (
                      <small className="pbs-career-error">
                        {errors.fullName}
                      </small>
                    )}

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-phone">
                      Mobile Number <span>*</span>
                    </label>

                    <input
                      id="career-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter 10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      className={
                        errors.phone
                          ? "pbs-career-input-error"
                          : ""
                      }
                    />

                    {errors.phone && (
                      <small className="pbs-career-error">
                        {errors.phone}
                      </small>
                    )}

                  </div>

                  {/* EMAIL ADDRESS */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-email">
                      Email Address <span>*</span>
                    </label>

                    <input
                      id="career-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      className={
                        errors.email
                          ? "pbs-career-input-error"
                          : ""
                      }
                    />

                    {errors.email && (
                      <small className="pbs-career-error">
                        {errors.email}
                      </small>
                    )}

                  </div>

                  {/* CURRENT LOCATION */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-location">
                      Current Location <span>*</span>
                    </label>

                    <input
                      id="career-location"
                      type="text"
                      name="location"
                      placeholder="Enter your city or area"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(errors.location)}
                      className={
                        errors.location
                          ? "pbs-career-input-error"
                          : ""
                      }
                    />

                    {errors.location && (
                      <small className="pbs-career-error">
                        {errors.location}
                      </small>
                    )}

                  </div>

                  {/* QUALIFICATION */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-qualification">
                      Qualification <span>*</span>
                    </label>

                    <input
                      id="career-qualification"
                      type="text"
                      name="qualification"
                      placeholder="Enter your qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      required
                      aria-invalid={
                        Boolean(errors.qualification)
                      }
                      className={
                        errors.qualification
                          ? "pbs-career-input-error"
                          : ""
                      }
                    />

                    {errors.qualification && (
                      <small className="pbs-career-error">
                        {errors.qualification}
                      </small>
                    )}

                  </div>

                  {/* APPLYING FOR */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-position">
                      Applying For <span>*</span>
                    </label>

                    <select
                      id="career-position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(errors.position)}
                      className={
                        errors.position
                          ? "pbs-career-input-error"
                          : ""
                      }
                    >
                      <option value="">
                        Select Job Position
                      </option>

                      {jobs.map((job) => (
                        <option
                          key={job.id}
                          value={job.title}
                        >
                          {job.title}
                        </option>
                      ))}

                      <option value="Other Opportunity">
                        Other Opportunity
                      </option>

                    </select>

                    {errors.position && (
                      <small className="pbs-career-error">
                        {errors.position}
                      </small>
                    )}

                  </div>

                  {/* EXPERIENCE */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-experience">
                      Work Experience <span>*</span>
                    </label>

                    <select
                      id="career-experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      aria-invalid={
                        Boolean(errors.experience)
                      }
                      className={
                        errors.experience
                          ? "pbs-career-input-error"
                          : ""
                      }
                    >
                      <option value="">
                        Select Experience
                      </option>
                      <option value="Fresher">Fresher</option>
                      <option value="Less than 1 Year">
                        Less than 1 Year
                      </option>
                      <option value="1–2 Years">
                        1–2 Years
                      </option>
                      <option value="2–5 Years">
                        2–5 Years
                      </option>
                      <option value="5–10 Years">
                        5–10 Years
                      </option>
                      <option value="Above 10 Years">
                        Above 10 Years
                      </option>
                    </select>

                    {errors.experience && (
                      <small className="pbs-career-error">
                        {errors.experience}
                      </small>
                    )}

                  </div>

                  {/* PRODUCT KNOWLEDGE */}

                  <div className="pbs-career-field">

                    <label htmlFor="career-product">
                      Product Knowledge
                    </label>

                    <select
                      id="career-product"
                      name="productKnowledge"
                      value={formData.productKnowledge}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Product Knowledge
                      </option>
                      <option value="Fly Ash Bricks">
                        Fly Ash Bricks
                      </option>
                      <option value="Clay Bricks">
                        Clay Bricks
                      </option>
                      <option value="Paving Blocks">
                        Paving Blocks
                      </option>
                      <option value="Red Clay Bricks">
                        Red Clay Bricks
                      </option>
                      <option value="Siporex Blocks">
                        Siporex Blocks
                      </option>
                      <option value="AAC Blocks">
                        AAC Blocks
                      </option>
                      <option value="Cement Bricks">
                        Cement Bricks
                      </option>
                      <option value="All Construction Materials">
                        All Construction Materials
                      </option>
                      <option value="No Previous Knowledge">
                        No Previous Knowledge
                      </option>
                    </select>

                  </div>

                  {/* MESSAGE */}

                  <div className="pbs-career-field pbs-career-full-width">

                    <label htmlFor="career-message">
                      Additional Information
                    </label>

                    <textarea
                      id="career-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      placeholder="Tell us about your skills, previous experience and career interests..."
                      value={formData.message}
                      onChange={handleChange}
                    />

                    <small className="pbs-career-character-count">
                      {formData.message.length} / 1000
                    </small>

                  </div>

                </div>

                {/* CONSENT */}

                <div className="pbs-career-consent">

                  <label>

                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      required
                    />

                    <span>
                      I confirm that the information provided
                      is correct and agree to be contacted by
                      Pune Brick Supplier regarding my
                      career application.
                    </span>

                  </label>

                  {errors.consent && (
                    <small className="pbs-career-error">
                      {errors.consent}
                    </small>
                  )}

                </div>

                {/* FORM STATUS */}

                {submitStatus && (
                  <div
                    className={`pbs-career-form-status ${
                      Object.values(errors).some(Boolean)
                        ? "pbs-career-status-error"
                        : "pbs-career-status-info"
                    }`}
                    role="status"
                  >
                    <i className="fas fa-info-circle" />
                    <span>{submitStatus}</span>
                  </div>
                )}

                {/* FORM BUTTONS */}

                <div className="pbs-career-form-actions">

                  <button
                    type="submit"
                    className="pbs-career-submit-btn"
                  >
                    <i className="fab fa-whatsapp" />
                    Apply via WhatsApp
                    <i className="fas fa-arrow-right" />
                  </button>

                  <button
                    type="button"
                    className="pbs-career-reset-btn"
                    onClick={handleReset}
                  >
                    <i className="fas fa-redo" />
                    Reset Form
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          BOTTOM CAREER CTA
      ===================================== */}

      <section className="pbs-career-bottom">
        <div className="container">

          <div className="pbs-career-bottom-layout">

            <div className="pbs-career-bottom-content">

              <div className="pbs-career-bottom-icon">
                <i className="fas fa-handshake" />
              </div>

              <div>
                <span>STRONGER BUILDS. BRIGHTER TOMORROW.</span>

                <h2>Ready To Build Your Future?</h2>

                <p>
                  Connect with Pune Brick Supplier and take
                  the next step in your professional journey.
                </p>
              </div>

            </div>

            <div className="pbs-career-bottom-buttons">

              <a
                href={CONTACT.phoneLink}
                className="pbs-career-bottom-call"
              >
                <i className="fas fa-phone-alt" />
                Call Now
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="pbs-career-bottom-email"
              >
                <i className="fas fa-envelope" />
                Email Resume
              </a>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default Career;