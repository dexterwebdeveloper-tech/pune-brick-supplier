
import React from "react";

const GetInTouch = () => {
  return (
    <section className="tmp-get-in-touch-area area-3 tmp-section-gapBottom">
      <div className="container-3">
        <div className="section-inner-1">
          <div className="row g-5">

            {/* Contact Mobile Number */}
            <div
              className="col-lg-4 col-md-6"
              data-sal="slide-right"
              data-sal-duration="800"
              data-sal-delay="300"
            >
              <div className="get-in-touch-wrapper">
                <div className="icons">
                  <i className="fa-regular fa-headphones"></i>
                </div>

                <h3 className="title">Contact Mobile Number</h3>

                <p>
                  <a className="hover-moving-primary" href="tel:+004409457777323">
                    +004409457777323
                  </a>
                </p>

                <p>
                  <a className="hover-moving-primary" href="tel:+034566677777356">
                    +034566677777356
                  </a>
                </p>
              </div>
            </div>

            {/* Email Address */}
            <div
              className="col-lg-4 col-md-6"
              data-sal="slide-right"
              data-sal-duration="800"
              data-sal-delay="500"
            >
              <div className="get-in-touch-wrapper">
                <div className="icons">
                  <i className="fa-solid fa-envelope"></i>
                </div>

                <h3 className="title">Our Email Address</h3>

                <p>
                  <a
                    className="hover-moving-primary"
                    href="mailto:constx@gmail.com"
                  >
                    constx@gmail.com
                  </a>
                </p>

                <p>
                  <a
                    className="hover-moving-primary"
                    href="mailto:support@gmail.com"
                  >
                    support@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Office Location */}
            <div
              className="col-lg-4 col-md-6"
              data-sal="slide-right"
              data-sal-duration="800"
              data-sal-delay="700"
            >
              <div className="get-in-touch-wrapper">
                <div className="icons">
                  <i className="fa-regular fa-location-dot"></i>
                </div>

                <h3 className="title">Head Office Location</h3>

                <p>
                  Willow Creek Road (Route 87), <br />
                  Pinecrest, Montana
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
