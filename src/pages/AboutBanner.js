import React from "react";
import Counter from "./Counter";
import WhyChooseUs from "./WhyChooseUs";

const AboutBanner = () => {
  return (
    <>

 <section className="vir-breadcrumb-hero">
        <div className="vir-breadcrumb-container">
          <div className="vir-breadcrumb-content">
            <h1>About Us</h1>
          </div>
        </div>
        <div className="vir-breadcrumb-bottom-line" />
      </section>

      <div className="bread-crumb-large-area tmp-section-gapBottom pt--80 pt_md--40 pt_sm--40">
        <div className="container">
          <div className="row align-items-center g-5">

            {/* LEFT CONTENT */}
            <div className="col-lg-6">
              <div className="large-bread-crumb-left-cntent">

                {/* BREADCRUMB */}
          
                {/* TITLE */}
                <h1
                  className="title"
                  data-sal="slide-up-large"
                  data-sal-duration="1000"
                  data-sal-delay="300"
                >
                  Building Strong Foundations With Quality Bricks & Blocks
                </h1>

                {/* DESCRIPTION */}
                <p
                  className="desc"
                  data-sal="slide-up-large"
                  data-sal-duration="1000"
                  data-sal-delay="500"
                >
                  Pune Brick Supplier is a construction material supplier
                  offering bricks, blocks and paving materials across Pune,
                  Pimpri Chinchwad, Daund and surrounding areas. Our product
                  range includes Fly Ash Bricks, Clay Bricks, Paving Blocks,
                  Red Clay Bricks, Siporex Blocks, AAC Blocks and Cement
                  Bricks for residential, commercial and industrial
                  construction projects.
                </p>

                <p
                  className="desc"
                  data-sal="slide-up-large"
                  data-sal-duration="1000"
                  data-sal-delay="550"
                >
                  We cater to builders, contractors, developers, construction
                  companies and individual customers with wholesale material
                  supply, bulk order assistance, competitive pricing and
                  construction site delivery coordination. Our focus is on
                  suitable building materials, customer satisfaction and
                  dependable supply solutions for every construction
                  requirement.
                </p>

                {/* BUTTON */}
                <a
                  href="/contact"
                  className="tmp-btn btn-primary hover-icon-reverse"
                  data-sal="slide-up-large"
                  data-sal-duration="1000"
                  data-sal-delay="600"
                >
                  <span className="icon-reverse-wrapper">

                    <span className="btn-text">
                      Contact Us
                    </span>

                    <span className="btn-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>

                    <span className="btn-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>

                  </span>
                </a>

              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-lg-6 pl--20 pl_md--10 mt_md--20 pl_sm--10 mt_sm--20">

              <div
                className="thumbnail-breadcrumb-large pt--20"
                data-sal="slide-left"
                data-sal-duration="1000"
                data-sal-delay="100"
              >
                <img
                  src="/images/about/about-banner-1.webp"
                  alt="Pune Brick Supplier - Fly Ash Bricks, Clay Bricks, AAC Blocks and Construction Material Suppliers in Pune"
                  title="Pune Brick Supplier - Stronger Builds, Brighter Tomorrow"
                  loading="eager"
                />
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* COMPANY COUNTER SECTION */}
      <Counter />

      {/* WHY CHOOSE PUNE BRICK SUPPLIER */}
      <WhyChooseUs />

    </>
  );
};

export default AboutBanner;