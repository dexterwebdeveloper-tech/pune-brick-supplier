import React, { useEffect, useState } from "react";
import "./WhyChooseUs.css";

const WhyChooseUs = () => {
  const [count, setCount] = useState(0);

  // Counter Animation
  useEffect(() => {
    const target = 7;
    const duration = 2000;
    const steps = 100;
    const intervalTime = duration / steps;

    let step = 0;

    const timer = setInterval(() => {
      step++;

      setCount(
        Math.min(
          Math.floor((step / steps) * target),
          target
        )
      );

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="tmp-why-choose-us-area2 inner tmp-section-gap">
      <div className="container-3">

        {/* SECTION TITLE */}
        <div className="section-title-area-2">

          <div className="left-side-content">
            <p
              className="sub-title cg"
              data-sal="slide-up-large"
              data-sal-duration="800"
              data-sal-delay="200"
            >
              WHY CHOOSE PUNE BRICK SUPPLIER
            </p>

            <h2
              className="section-title"
              data-sal="slide-up-large"
              data-sal-duration="800"
              data-sal-delay="400"
            >
              Quality Bricks for Stronger Foundations <br />
              and Better Construction
            </h2>
          </div>

          <div
            className="right-side-button"
            data-sal="slide-up-large"
            data-sal-duration="800"
            data-sal-delay="600"
          >
            <div className="tmp-button-overlay-with-text fw-400">

              <a
                href="/contact"
                className="tmp-icon-overlay-link-btn with-text-btn primary-btn btn-xxl"
                aria-label="Contact Pune Brick Supplier"
              >
                <span className="tmp-btn-overlay">
                  <i className="tmp-icon fa-solid fa-arrow-right"></i>
                  <i className="tmp-icon-bottom fa-solid fa-arrow-right"></i>
                </span>
              </a>

              <a className="text-btn" href="/contact">
                Contact Us
              </a>

            </div>
          </div>

        </div>

        {/* SECTION CONTENT */}
        <div className="section-inner mt--60 mt_md--40 mt_sm--30">

          <div className="row">

            {/* LEFT CONTENT */}
            <div className="col-xl-4 col-lg-6">

              <ul className="why-choose-wrapper-list">

                <li
                  data-sal="slide-right"
                  data-sal-duration="800"
                  data-sal-delay="100"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-02.svg"
                      alt="Wide Range of Bricks and Blocks"
                    />
                  </div>

                  <div className="text">
                    <h3>Wide Range of Building Materials</h3>
                    <p>
                      Choose from Fly Ash Bricks, Clay Bricks,
                      Paving Blocks, Red Clay Bricks, Siporex
                      Blocks, AAC Blocks and Cement Bricks
                      for diverse construction needs.
                    </p>
                  </div>
                </li>

                <li
                  data-sal="slide-right"
                  data-sal-duration="800"
                  data-sal-delay="300"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-03.svg"
                      alt="Wholesale Bricks Supply in Pune"
                    />
                  </div>

                  <div className="text">
                    <h3>Competitive Wholesale Pricing</h3>
                    <p>
                      Get suitable pricing options for bulk
                      brick orders and construction material
                      requirements for builders, contractors
                      and individual customers.
                    </p>
                  </div>
                </li>

                <li
                  data-sal="slide-right"
                  data-sal-duration="800"
                  data-sal-delay="500"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-04.svg"
                      alt="Construction Material Delivery in Pune"
                    />
                  </div>

                  <div className="text">
                    <h3>Construction Site Delivery</h3>
                    <p>
                      We coordinate building material supply
                      and transportation according to your
                      project location, order quantity and
                      delivery requirements across Pune and PCMC.
                    </p>
                  </div>
                </li>

              </ul>
            </div>

            {/* CENTER IMAGE AND COUNTER */}
            <div className="col-xl-4 order-change-lg col-lg-12">

              <div className="mid-image-area">

                <ul>

                  <li>
                    <img
                      src="/images/why-choose-us/04.webp"
                      width="210"
                      alt="Quality Construction Bricks Suppliers in Pune"
                    />
                  </li>

                  <li>
                    <img
                      src="/images/why-choose-us/05.webp"
                      width="199"
                      alt="Building Material and Concrete Blocks Suppliers"
                    />
                  </li>

                  {/* PRODUCT COUNTER */}
                  <li>

                    <div className="counter-area bcg">

                      <div className="icon">
                        <img
                          src="/images/why-choose-us/react.svg"
                          alt="Pune Brick Supplier Product Range"
                        />
                      </div>

                      <div className="counter-wrapper">

                        <h2 className="title-main">

                          <span className="counter">
                            <span className="odometer">
                              {count.toString().padStart(2, "0")}
                            </span>
                          </span>

                        </h2>

                        <p className="disc">
                          Main Products
                        </p>

                      </div>
                    </div>

                  </li>

                  <li>
                    <img
                      src="/images/why-choose-us/06.webp"
                      width="199"
                      alt="Bricks and Blocks for Modern Building Construction"
                    />
                  </li>

                </ul>

              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="col-xl-4 col-lg-6">

              <ul className="why-choose-wrapper-list">

                <li
                  data-sal="slide-left"
                  data-sal-duration="800"
                  data-sal-delay="100"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-05.svg"
                      alt="Quality Assurance for Bricks and Blocks"
                    />
                  </div>

                  <div className="text">
                    <h3>Quality-Focused Material Supply</h3>
                    <p>
                      Our material selection focuses on product
                      strength, dimensional consistency,
                      durability and suitability for residential,
                      commercial and industrial construction.
                    </p>
                  </div>
                </li>

                <li
                  data-sal="slide-left"
                  data-sal-duration="800"
                  data-sal-delay="300"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-02.svg"
                      alt="Bulk Bricks Suppliers for Builders and Contractors"
                    />
                  </div>

                  <div className="text">
                    <h3>Bulk Supply for Construction Projects</h3>
                    <p>
                      We cater to builders, developers,
                      contractors and construction companies
                      with bulk material supply solutions
                      based on their project requirements.
                    </p>
                  </div>
                </li>

                <li
                  data-sal="slide-left"
                  data-sal-duration="800"
                  data-sal-delay="500"
                >
                  <div className="icon">
                    <img
                      src="/images/why-choose-us/icon-06.svg"
                      alt="Modern and Resource Efficient Building Materials"
                    />
                  </div>

                  <div className="text">
                    <h3>Modern Construction Materials</h3>
                    <p>
                      Explore Fly Ash Bricks, AAC Blocks and
                      Siporex Blocks for resource-efficient
                      masonry, lightweight wall construction
                      and modern building applications.
                    </p>
                  </div>
                </li>

              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;