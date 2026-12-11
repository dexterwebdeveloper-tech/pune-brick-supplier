
// import React from "react";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// import "swiper/css";

// const Testimonials = () => {

//   const testimonials = [
//     {
//       name: "Michael Smith",
//       designation: "CEO, Urban Builders",
//       description:
//         "The team delivered our residential project on time with exceptional quality and attention to detail. Highly recommended for modern construction projects.",
//       image: "/images/testimonials/02.webp",
//     },
//     {
//       name: "Sarah Johnson",
//       designation: "Project Manager, Skyline Constructions",
//       description:
//         "Professional and reliable construction services. Their team ensures all projects meet the highest standards of safety and quality.",
//       image: "/images/testimonials/01.webp",
//     },
//     {
//       name: "Robert Lee",
//       designation: "Founder, GreenBuild Co.",
//       description:
//         "Exceptional craftsmanship and timely project delivery. They transformed our commercial site with professionalism and care.",
//       image: "/images/testimonials/01.webp",
//     },
//   ];

//   return (
//     <section className="tmp-testimonials-area tmp-section-gapTop pb--80">
//       <div className="container">
//         <div className="float-right">
//           <div className="row">

//             {/* LEFT CONTENT */}
//             <div className="col-xl-4">
//               <div className="client-content">

//                 <div className="section-title-area">

//                   <p
//                     className="pre-title"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="100"
//                   >
//                     Our Client Review
//                   </p>

//                   <h2
//                     className="section-title tmp-title-split"
//                     data-sal="slide-up"
//                     data-sal-duration="800"
//                     data-sal-delay="300"
//                   >
//                     Trusted by Leading <br />
//                     ConstX Clients
//                   </h2>

//                 </div>

//                 <div
//                   className="reveiw-area"
//                   data-sal="slide-up"
//                   data-sal-duration="800"
//                   data-sal-delay="500"
//                 >

//                   <div className="counter-area">

//                     <h3 className="title animated fadeIn">
//                       <span className="counter animated">250</span>+
//                     </h3>

//                     <ul className="star-rating">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <li key={star}>
//                           <i className="fas fa-star"></i>
//                         </li>
//                       ))}
//                     </ul>

//                   </div>

//                   <p className="desc">
//                     5 star reviews from our <br />
//                     satisfied clients in the construction industry.
//                   </p>

//                 </div>
//               </div>
//             </div>

//             {/* RIGHT TESTIMONIAL SLIDER */}
//             <div className="col-xl-8">
//               <div className="testimonial-slider-area">

//                 <Swiper
//                   modules={[Autoplay]}
//                   className="tmpTestimonialSlider margin-shadow-30"
//                   slidesPerView={1}
//                   spaceBetween={30}
//                   loop={true}
//                   speed={1000}
//                   autoplay={{
//                     delay: 3000,
//                     disableOnInteraction: false,
//                     pauseOnMouseEnter: true,
//                   }}
//                 >

//                   {testimonials.map((item, index) => (
//                     <SwiperSlide key={index}>

//                       <div className="testimonial-wrapper">

//                         {/* TOP CONTENT */}
//                         <div className="top-content">

//                           <div className="title-area">

//                             <h4 className="title">
//                               {item.name}
//                             </h4>

//                             <p className="designation">
//                               {item.designation}
//                             </p>

//                           </div>

//                           <ul className="star-rating">
//                             {[1, 2, 3, 4, 5].map((star) => (
//                               <li key={star}>
//                                 <i className="fas fa-star"></i>
//                               </li>
//                             ))}
//                           </ul>

//                         </div>

//                         {/* BOTTOM CONTENT */}
//                         <div className="bottom-content">

//                           <p className="desc">
//                             {item.description}
//                           </p>

//                           <div className="author-image">
//                             <img
//                               src={item.image}
//                               alt={item.name}
//                             />
//                           </div>

//                         </div>

//                         {/* QUOTE ICON */}
//                         <div className="qoute-icon">
//                           <img
//                             src="/images/testimonials/quote.svg"
//                             alt="Quote"
//                           />
//                         </div>

//                       </div>

//                     </SwiperSlide>
//                   ))}

//                 </Swiper>

//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;














import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./Testimonials.css";

const Testimonials = () => {
  // Sample testimonials - replace with genuine customer reviews.
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Patil",
      designation: "Building Contractor, Pune",
      rating: 5,
      description:
        "Pune Brick Supplier offers a good range of construction bricks and blocks. Their material selection and bulk supply assistance are helpful for residential construction projects.",
    },
    {
      id: 2,
      name: "Sandeep Jadhav",
      designation: "Builder, Pimpri Chinchwad",
      rating: 5,
      description:
        "A convenient supplier for fly ash bricks and AAC blocks. Their product guidance and wholesale pricing options make construction material purchasing easier.",
    },
    {
      id: 3,
      name: "Amit Shinde",
      designation: "Civil Contractor, Hadapsar",
      rating: 5,
      description:
        "Good selection of red clay bricks and cement bricks for construction requirements. The team provides helpful information about material availability and delivery.",
    },
    {
      id: 4,
      name: "Prashant More",
      designation: "Construction Professional, Daund",
      rating: 5,
      description:
        "A suitable choice for bulk building material requirements. Their range of bricks and blocks is useful for different residential and commercial projects.",
    },
    {
      id: 5,
      name: "Vishal Pawar",
      designation: "Property Developer, Pune",
      rating: 5,
      description:
        "Pune Brick Supplier provides multiple building material options in one place. Their assistance with product selection and quotations is particularly useful.",
    },
    {
      id: 6,
      name: "Nitin Kulkarni",
      designation: "Home Owner, Wagholi",
      rating: 5,
      description:
        "Helpful guidance for selecting suitable bricks for house construction. The team explains product options, pricing and material supply requirements clearly.",
    },
    {
      id: 7,
      name: "Mahesh Gaikwad",
      designation: "Civil Engineer, Chakan",
      rating: 5,
      description:
        "A comprehensive range of fly ash bricks, Siporex blocks and AAC blocks for modern construction requirements. Convenient for project-based material enquiries.",
    },
    {
      id: 8,
      name: "Sachin Deshmukh",
      designation: "Building Contractor, Shirur",
      rating: 5,
      description:
        "Their paving blocks and construction bricks range is suitable for different building projects. The team offers useful assistance with bulk order planning.",
    },
  ];

  // Generate customer name initials
  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  return (
    <section className="pbs-testimonial-section">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="pbs-testimonial-heading">

          <span className="pbs-testimonial-label">
            <i className="fas fa-comments"></i>
            CUSTOMER EXPERIENCES
          </span>

          <h2>
            Our Customer <span>Testimonials</span>
          </h2>

          <div className="pbs-testimonial-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Building Strong Foundations and Long-Term
            Customer Relationships
          </p>

        </div>

        {/* MAIN ROW */}
        <div className="row g-3 pbs-testimonial-row">

          {/* LEFT CONTENT */}
          <div className="col-12 col-xl-4">

            <div className="pbs-testimonial-intro">

              <div className="pbs-testimonial-intro-icon">
                <i className="fas fa-handshake"></i>
              </div>

              <span className="pbs-testimonial-small-label">
                BUILT ON QUALITY & TRUST
              </span>

              <h3>
                Your Trusted Building
                <span> Material Partner</span>
              </h3>

              <div className="pbs-testimonial-intro-line"></div>

              <p>
                Pune Brick Supplier caters to builders,
                contractors, developers and individual customers
                with bricks, blocks and construction material
                supply solutions across Pune and Pimpri Chinchwad.
              </p>

              {/* COMPANY HIGHLIGHTS */}
              <div className="pbs-testimonial-highlights">

                <div className="pbs-testimonial-highlight">
                  <i className="fas fa-cubes"></i>
                  <span>Quality Building Materials</span>
                </div>

                <div className="pbs-testimonial-highlight">
                  <i className="fas fa-tags"></i>
                  <span>Competitive Wholesale Pricing</span>
                </div>

                <div className="pbs-testimonial-highlight">
                  <i className="fas fa-truck"></i>
                  <span>Material Delivery Coordination</span>
                </div>

                <div className="pbs-testimonial-highlight">
                  <i className="fas fa-headset"></i>
                  <span>Customer-Focused Support</span>
                </div>

              </div>

              {/* CONTACT BUTTON */}
              <a
                href="tel:+919075153184"
                className="pbs-testimonial-contact"
              >

                <div className="pbs-testimonial-phone-icon">
                  <i className="fas fa-phone-alt"></i>
                </div>

                <div>
                  <span>Building Material Enquiries</span>
                  <strong>+91 9075153184</strong>
                </div>

                <i className="fas fa-arrow-right"></i>

              </a>

            </div>

          </div>

          {/* RIGHT TESTIMONIAL SLIDER */}
          <div className="col-12 col-xl-8">

            <div className="pbs-testimonial-slider-area">

              {/* SLIDER HEADING */}
              <div className="pbs-testimonial-slider-heading">

                <div className="pbs-testimonial-slider-icon">
                  <i className="fas fa-comment-dots"></i>
                </div>

                <div className="pbs-testimonial-slider-title">

                  <h3>What Our Customers Say</h3>

                  <p>
                    Sample Customer Testimonials
                  </p>

                </div>

              </div>

              {/* SWIPER SLIDER */}
              <Swiper
                modules={[
                  Autoplay,
                  Navigation,
                  Pagination,
                  A11y,
                ]}
                className="pbs-testimonial-swiper"
                slidesPerView={1}
                spaceBetween={12}
                loop={true}
                speed={800}
                navigation={true}
                pagination={{
                  clickable: true,
                  dynamicBullets: false,
                }}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  1200: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                }}
              >

                {testimonials.map((item, index) => (
                  <SwiperSlide key={item.id}>

                    <article
                      className={`pbs-testimonial-card ${
                        index % 2 === 0
                          ? "pbs-testimonial-orange"
                          : "pbs-testimonial-navy"
                      }`}
                    >

                      {/* CUSTOMER PROFILE */}
                      <div className="pbs-testimonial-profile">

                        {/* CIRCULAR INITIALS ICON */}
                        <div className="pbs-testimonial-avatar">

                          <span>
                            {getInitials(item.name)}
                          </span>

                        </div>

                        {/* CUSTOMER INFORMATION */}
                        <div className="pbs-testimonial-author">

                          <h4>{item.name}</h4>

                          <p>{item.designation}</p>

                        </div>

                      </div>

                      {/* RATING */}
                      <div className="pbs-testimonial-rating">

                        <div
                          className="pbs-testimonial-stars"
                          aria-label={`${item.rating} out of 5 stars`}
                        >

                          {[1, 2, 3, 4, 5].map((star) => (
                            <i
                              key={star}
                              className={
                                star <= item.rating
                                  ? "fas fa-star"
                                  : "far fa-star"
                              }
                              aria-hidden="true"
                            ></i>
                          ))}

                        </div>

                        <span className="pbs-testimonial-rating-number">
                          {item.rating.toFixed(1)} / 5
                        </span>

                      </div>

                      {/* REVIEW CONTENT */}
                      <div className="pbs-testimonial-review">

                        <div className="pbs-testimonial-quote">
                          <i className="fas fa-quote-left"></i>
                        </div>

                        <p>{item.description}</p>

                      </div>

                      {/* CARD FOOTER */}
                      <div className="pbs-testimonial-footer">

                        <div className="pbs-testimonial-footer-label">
                          <i className="fas fa-comment-alt"></i>
                          <span>Sample Review</span>
                        </div>

                        <i className="fas fa-quote-right"></i>

                      </div>

                    </article>

                  </SwiperSlide>
                ))}

              </Swiper>

            </div>

          </div>

        </div>

        {/* BOTTOM BRAND STRIP */}
        <div className="pbs-testimonial-brand">

          <div className="pbs-testimonial-brand-icon">
            <i className="fas fa-building"></i>
          </div>

          <div className="pbs-testimonial-brand-content">

            <h4>Pune Brick Supplier</h4>

            <p>
              Stronger Builds, Brighter Tomorrow
            </p>

          </div>

          <a
            href="/contact"
            className="pbs-testimonial-enquiry-btn"
          >
            Contact Us
            <i className="fas fa-arrow-right"></i>
          </a>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;