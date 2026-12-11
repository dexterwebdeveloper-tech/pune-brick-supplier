import React from "react";
import "./TermsConditions.css";

const terms = [
  {
    title: "Acceptance of Terms & Conditions",
    content:
      "By booking or using transportation services from DK Tours & Travels, customers agree to the applicable booking terms and service guidelines. These conditions apply to local taxi services, airport transfers, outstation cab bookings, one-way trips, round trips, corporate transportation, group tours, and other travel arrangements, subject to applicable law."
  },
  {
    title: "Cab Reservation and Booking Confirmation",
    content:
      "Customers must provide accurate passenger details, contact number, pickup location, destination, travel date, pickup time, and preferred vehicle category. Submitting an online enquiry does not guarantee a confirmed reservation. Bookings are confirmed only after acceptance by DK Tours & Travels and completion of the applicable booking requirements."
  },
  {
    title: "Vehicle Availability and Allocation",
    content:
      "Vehicle allocation depends on availability, passenger requirements, travel schedules, and operational conditions. DK Tours & Travels may arrange an equivalent vehicle category if the requested vehicle is unavailable. Any significant changes to the confirmed vehicle category or fare will be communicated before proceeding."
  },
  {
    title: "Taxi Rental Charges and Fare Details",
    content:
      "Cab rental charges depend on the selected vehicle, travel destination, journey distance, rental duration, and package requirements. Toll charges, parking fees, interstate permits, driver allowances, additional kilometres, and waiting charges may be applicable separately unless included in the confirmed quotation."
  },
  {
    title: "Advance Payment and Balance Payment",
    content:
      "An advance payment may be required to confirm certain cab reservations. The applicable advance amount, remaining balance, payment methods, and payment deadlines will be communicated during booking. Customers should make payments only through official payment instructions provided by DK Tours & Travels and retain their payment confirmation."
  },
  {
    title: "Booking Cancellation and Rescheduling",
    content:
      "Customers who wish to cancel or reschedule their cab booking should inform DK Tours & Travels as early as possible. Cancellation charges and rescheduling conditions depend on the agreed booking policy, travel date, and reservation type. Changes to the destination, vehicle, or travel schedule may require a revised quotation."
  },
  {
    title: "Refund Policy and Payment Adjustments",
    content:
      "Refunds, where applicable, will be processed according to the agreed booking conditions and applicable law. The eligible refund amount, cancellation deductions, and processing arrangements will be communicated to the customer. Processing times may vary depending on the payment method and financial service provider."
  },
  {
    title: "Pickup Schedule and Waiting Charges",
    content:
      "Passengers are requested to be available at the confirmed pickup location at the scheduled time. Any expected delay should be communicated to our team or assigned driver. Additional waiting charges may apply after the agreed complimentary waiting period, if applicable."
  },
  {
    title: "Local Taxi and Airport Transfers",
    content:
      "Local taxi rental packages may include specified travel hours and kilometre limits. Additional usage may attract extra charges. Customers booking airport transfers should provide accurate flight details, terminal information, and pickup schedules. Airport parking and entry charges may apply according to the confirmed quotation."
  },
  {
    title: "Outstation Cab and Round-Trip Guidelines",
    content:
      "Outstation taxi bookings may include minimum daily kilometre requirements, driver allowances, overnight charges, toll fees, parking charges, and interstate permits. Customers should confirm the applicable travel package, included kilometres, and additional expenses before starting their journey with DK Tours & Travels."
  },
  {
    title: "One-Way Taxi Booking Conditions",
    content:
      "One-way taxi fares are calculated according to the confirmed pickup location, destination, vehicle category, and travel schedule. Additional stops, route changes, waiting time, or destination modifications may result in revised charges. Customers should confirm any changes with DK Tours & Travels before proceeding."
  },
  {
    title: "Passenger Responsibilities and Vehicle Care",
    content:
      "Passengers are expected to maintain cleanliness, respect the driver, and follow applicable safety guidelines. Unlawful activities, carrying prohibited materials, intentional vehicle damage, and smoking where prohibited are not permitted. Customers may be responsible for damage caused by their misuse or negligence, subject to applicable law."
  },
  {
    title: "Luggage and Passenger Seating Capacity",
    content:
      "Passenger numbers and luggage must remain within the permitted capacity of the selected vehicle. Customers carrying oversized luggage or special equipment should inform our team before booking. Passengers should check their personal belongings before leaving the vehicle and promptly report any lost items."
  },
  {
    title: "Route Changes and Unexpected Travel Delays",
    content:
      "Additional pickup points, sightseeing stops, route deviations, or extended travel duration may result in additional charges. Travel times may vary due to traffic, weather, road conditions, vehicle breakdowns, or government restrictions. DK Tours & Travels will make reasonable efforts to communicate significant disruptions and assist with practical alternatives."
  },
  {
    title: "Passenger Safety and Driver Guidelines",
    content:
      "Passenger safety is an important part of our transportation service. Drivers and passengers must follow applicable traffic regulations and road-safety requirements. Passengers must not request overspeeding, overloading, or unsafe driving. Drivers may refuse instructions that violate safety requirements or applicable law."
  },
  {
    title: "Customer Support and Policy Updates",
    content:
      "Customers may contact DK Tours & Travels regarding booking assistance, fare enquiries, payment concerns, complaints, or travel feedback. These Terms & Conditions may be updated to reflect operational changes, service improvements, or legal requirements. Confirmed reservations remain subject to the agreed booking conditions and applicable law."
  }
];

const contact = {
  name: "DK Tours & Travels",
  phone: "+91 9075153184",
  phoneUrl: "tel:+919075153184",
  whatsapp: "919075153184",
  whatsappNumber: "+91 9075153184",
  website: "https://www.dktourstravels.com/",
  websiteName: "www.dktourstravels.com",
  address:
    "Ganganagar CHS Sector, 20, Sector 15 Rd, Sector 16, Kopar Khairane, Navi Mumbai, Maharashtra - 400709, India."
};

export default function TermsConditions() {
  const whatsappMessage = encodeURIComponent(
    "Hello DK Tours & Travels, I have a question regarding your cab booking Terms & Conditions. Please assist me. Thank you!"
  );

  const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="pct-page">

      {/* HERO SECTION */}
      <section className="pct-hero">
        <div className="pct-container pct-hero-grid">

          <div className="pct-hero-content">

            <span className="pct-eyebrow">
              DK Tours & Travels / TRAVEL POLICIES
            </span>

            <h1>
              Terms <span>& Conditions</span>
            </h1>

            <p>
              Understand our taxi booking guidelines,
              travel arrangements, payment conditions,
              cancellation policies, and passenger
              responsibilities before beginning your journey
              with DK Tours & Travels in Navi Mumbai.
            </p>

            <div className="pct-hero-tags">
              <span>Transparent Booking</span>
              <span>Travel Guidelines</span>
              <span>Customer Assistance</span>
            </div>

          </div>

          {/* HERO BRAND */}
          <div className="pct-hero-brand">

            <img
              src="/images/logo.jpg"
              alt="DK Tours & Travels Logo"
              width="250"
              height="150"
            />

            <div className="pct-brand-divider" />

            <strong>
              Reliable Rides. Memorable Journeys.
            </strong>

            <p>
              Important travel information for local taxi,
              airport transfers, outstation trips, and group
              travel bookings from Navi Mumbai.
            </p>

          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="pct-main">
        <div className="pct-container">

          {/* INTRODUCTION */}
          <div className="pct-intro">

            <div
              className="pct-intro-symbol"
              aria-hidden="true"
            >
              ✓
            </div>

            <div>

              <span>BEFORE YOU BOOK</span>

              <h2>Welcome to DK Tours & Travels</h2>

              <p>
                DK Tours & Travels aims to provide comfortable,
                convenient, and reliable transportation
                services in Navi Mumbai for local and outstation
                journeys. Please review our Terms & Conditions
                before confirming your travel reservation.
                Customers are encouraged to understand the
                applicable fares, package inclusions, cancellation
                conditions, and travel requirements before
                making a booking.
              </p>

            </div>

          </div>

          {/* CONTENT LAYOUT */}
          <div className="pct-layout">

            {/* TERMS CONTENT */}
            <div className="pct-content">

              <div className="pct-section-heading">

                <span>OUR BOOKING & TRAVEL POLICIES</span>

                <h2>
                  Travel Booking Terms & Service Guidelines
                </h2>

                <p>
                  Review the following conditions to understand
                  our booking process and your responsibilities
                  while travelling with DK Tours & Travels.
                </p>

              </div>

              {/* TERMS LIST */}
              <div className="pct-terms-list">

                {terms.map((term, index) => (
                  <article
                    className="pct-term-card"
                    id={`kd-travels-term-${index + 1}`}
                    key={term.title}
                  >

                    <div className="pct-term-top">

                      <span
                        className="pct-term-icon"
                        aria-hidden="true"
                      >
                        ✓
                      </span>

                      <span className="pct-term-label">
                        SERVICE GUIDELINE
                      </span>

                    </div>

                    <h3>{term.title}</h3>

                    <p>{term.content}</p>

                  </article>
                ))}

              </div>

              {/* IMPORTANT NOTICE */}
              <div className="pct-notice">

                <span
                  className="pct-notice-icon"
                  aria-hidden="true"
                >
                  !
                </span>

                <div>

                  <h3>Important Booking Information</h3>

                  <p>
                    Before confirming your travel reservation,
                    please verify the final fare, included
                    kilometres, driver allowances, cancellation
                    conditions, toll charges, parking fees,
                    permits, and other applicable expenses.
                    Nothing in these terms excludes customer
                    rights protected by applicable law.
                  </p>

                </div>

              </div>

            </div>

            {/* SIDEBAR */}
            <aside className="pct-sidebar">

              {/* QUICK NAVIGATION */}
              <div className="pct-navigation">

                <span className="pct-sidebar-eyebrow">
                  QUICK ACCESS
                </span>

                <h3>Explore Our Policies</h3>

                <nav aria-label="Terms and Conditions sections">

                  {terms.map((term, index) => (
                    <a
                      href={`#kd-travels-term-${index + 1}`}
                      key={term.title}
                    >

                      <span
                        className="pct-nav-dot"
                        aria-hidden="true"
                      />

                      {term.title}

                    </a>
                  ))}

                </nav>

              </div>

              {/* CONTACT CARD */}
              <div className="pct-contact-card">

                <span className="pct-sidebar-eyebrow">
                  DK Tours & Travels SUPPORT
                </span>

                <h3>Need Help With a Booking?</h3>

                <p>
                  Contact our Navi Mumbai team for travel
                  reservations, fare enquiries, travel quotations,
                  airport transfers, outstation cab bookings,
                  and booking-related assistance.
                </p>

                {/* MOBILE NUMBER */}
                <div className="pct-contact-item">

                  <span>CALL US</span>

                  <a href={contact.phoneUrl}>
                    {contact.phone}
                  </a>

                </div>

                {/* WHATSAPP NUMBER */}
                <div className="pct-contact-item">

                  <span>WHATSAPP NUMBER</span>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.whatsappNumber}
                  </a>

                </div>

                {/* WEBSITE */}
                <div className="pct-contact-item">

                  <span>OUR WEBSITE</span>

                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.websiteName}
                  </a>

                </div>

                {/* OFFICE ADDRESS */}
                <div className="pct-contact-item">

                  <span>OFFICE ADDRESS</span>

                  <address>

                    <strong>{contact.name}</strong>

                    {contact.address}

                  </address>

                </div>

                {/* WHATSAPP BUTTON */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pct-contact-btn"
                >
                  WhatsApp Enquiry ↗
                </a>

              </div>

            </aside>

          </div>

        </div>
      </main>

      {/* FOOTER CTA */}
      <section className="pct-footer">

        <div className="pct-container pct-footer-inner">

          <div>

            <span>DK Tours & Travels</span>

            <h2>Plan Your Journey With Confidence</h2>

            <p>
              Comfortable rides, transparent booking policies,
              convenient airport transfers, and reliable customer
              assistance for all your local and outstation
              travel requirements from Navi Mumbai.
            </p>

          </div>

          <a href={contact.phoneUrl}>
            Call {contact.phone} ↗
          </a>

        </div>

      </section>

    </div>
  );
}