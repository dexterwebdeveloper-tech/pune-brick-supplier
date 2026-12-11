
import React from "react";
import "./VisionMission.css";

const VisionMission = () => {
  const whatsappMessage = encodeURIComponent(
    "Hello Pune Taxi Service Team, I want to book a taxi in Pune. Please share available vehicles, seating capacity, taxi fares and booking details. Thank you!"
  );

  return (
    <section className="vm-section" id="vision-mission">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="vm-heading">
          <span className="vm-label">
            ABOUT PUNE TAXI SERVICE
          </span>

          <h2>
            Our <span>Vision & Mission</span>
          </h2>

          <p>
            Making every journey comfortable,
            affordable and convenient with reliable
            taxi services across Pune and beyond.
          </p>
        </div>

        {/* VISION & MISSION CARDS */}
        <div className="vm-grid">

          {/* VISION */}
          <article className="vm-card vm-vision">

            <div className="vm-card-top">
              <div className="vm-icon">
                <i className="fas fa-eye"></i>
              </div>

              <span className="vm-card-label">
                OUR VISION
              </span>
            </div>

            <h3>
              Your Trusted Travel Partner in Pune
            </h3>

            <p>
              Our vision is to become a trusted and
              preferred taxi service provider in Pune
              by delivering comfortable, dependable
              and convenient transportation solutions
              for every type of traveller.
            </p>

            <p>
              We aim to make local travel, airport
              transfers, railway station pickups,
              outstation journeys and family trips
              easier through suitable vehicles,
              reliable service and customer-focused
              travel experiences.
            </p>

            <div className="vm-card-footer">
              <i className="fas fa-check-circle"></i>
              <span>
                Comfort • Trust • Convenience
              </span>
            </div>

          </article>

          {/* MISSION */}
          <article className="vm-card vm-mission">

            <div className="vm-card-top">
              <div className="vm-icon">
                <i className="fas fa-bullseye"></i>
              </div>

              <span className="vm-card-label">
                OUR MISSION
              </span>
            </div>

            <h3>
              Delivering Reliable Taxi Services Every Day
            </h3>

            <p>
              Our mission is to provide convenient
              taxi booking services in Pune for local
              city travel, Pune Airport transfers,
              railway station pickups, corporate
              transportation, sightseeing and
              outstation cab requirements.
            </p>

            <p>
              We strive to offer easy booking
              assistance, suitable vehicle choices,
              clear fare communication and
              professional driver-assisted travel
              services to make every ride smooth,
              comfortable and hassle-free.
            </p>

            <div className="vm-card-footer">
              <i className="fas fa-check-circle"></i>
              <span>
                Quality • Service • Satisfaction
              </span>
            </div>

          </article>

        </div>

        {/* BOTTOM COMMITMENT */}
        <div className="vm-commitment">

          <div className="vm-commitment-icon">
            <i className="fas fa-car-side"></i>
          </div>

          <div className="vm-commitment-content">
            <h4>
              Every Journey, Our Commitment
            </h4>

            <p>
              From local Pune taxi bookings to airport
              transfers, Pune to Mumbai cabs and
              outstation taxi services, we are
              committed to making your travel
              comfortable, convenient and memorable.
            </p>
          </div>

          <a
            href={`https://wa.me/919075153184?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="vm-commitment-btn"
          >
            Book Your Taxi
            <i className="fas fa-arrow-right"></i>
          </a>

        </div>

      </div>
    </section>
  );
};

export default VisionMission;
