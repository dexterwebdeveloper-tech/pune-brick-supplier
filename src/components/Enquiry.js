
import React, { useState } from "react";
import "./Enquiry.css";

const WHATSAPP_NUMBER = "919075153184";

const contact = {
  name: "DK Tours & Travelss",
  phone: "+91 9075153184",
  phoneLink: "tel:+919075153184",
  email: "sales@punebricksupplier.com",
  website: "https://www.punetaxiservices.com/",
  address:
    "Anurag Complex, Pune Solapur Road, Gulmohar Park Kamte Vasti, Loni Kalbhor Toll Naka, Haveli, Pune - 412307, Maharashtra, India.",
};

const initialFormData = {
  fullname: "",
  email: "",
  phone: "",
  vehicle: "",
  pickup: "",
  drop: "",
  triptype: "Outstation Trip",
  date: "",
  time: "",
  passengers: "1-4",
  message: "",
};

const vehicleGroups = [
  {
    label: "Sedan Cars",
    vehicles: [
      "Swift Dzire",
      "Hyundai Aura",
      "Maruti Suzuki Ciaz",
    ],
  },
  {
    label: "SUV / MUV Cars",
    vehicles: [
      "Maruti Ertiga",
      "Toyota Rumion",
      "Kia Carens",
      "Toyota Innova",
      "Toyota Innova Crysta",
    ],
  },
  {
    label: "Tempo Traveller",
    vehicles: [
      "9 Seater Tempo Traveller",
      "10 Seater Tempo Traveller",
      "12 Seater Tempo Traveller",
      "13 Seater Tempo Traveller",
      "14 Seater Tempo Traveller",
      "17 Seater Tempo Traveller",
      "20 Seater Tempo Traveller",
      "26 Seater Tempo Traveller",
    ],
  },
  {
    label: "Force Urbania",
    vehicles: [
      "9 Seater Force Urbania",
      "10 Seater Force Urbania",
      "13 Seater Force Urbania",
      "15 Seater Force Urbania",
      "17 Seater Force Urbania",
    ],
  },
  {
    label: "Mini Bus / Bus",
    vehicles: [
      "17 Seater Mini Bus",
      "20 Seater Mini Bus",
      "25 Seater Mini Bus",
      "30 Seater Mini Bus",
      "32 Seater Bus",
      "35 Seater Bus",
      "40 Seater Bus",
      "45 Seater Bus",
      "50 Seater Bus",
    ],
  },
];

const tripTypes = [
  "Outstation Trip",
  "One Way Trip",
  "Round Trip",
  "Pune Local",
  "Pune Airport Transfer",
  "Mumbai Airport Transfer",
  "Corporate Travel",
  "Family Tour",
  "Group Tour",
  "Wedding Travel",
  "School / College Trip",
  "Picnic",
  "Pilgrimage / Darshan",
];

const passengerOptions = [
  "1-4",
  "5-6",
  "7-9",
  "10-13",
  "14-17",
  "18-20",
  "21-25",
  "26-30",
  "31-35",
  "36-40",
  "41-50",
  "50+",
];

/* GET CURRENT DATE */

const getTodayLocal = () => {
  const now = new Date();

  const year = now.getFullYear();

  const month = String(
    now.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    now.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Enquiry() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("");

  /* HANDLE INPUT CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    setStatus("");
  };

  /* HANDLE WHATSAPP ENQUIRY */

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      setStatus("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setStatus("Please enter your email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setStatus(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (!formData.vehicle) {
      setStatus("Please select your preferred vehicle.");
      return;
    }

    if (!formData.pickup.trim()) {
      setStatus("Please enter your pickup location.");
      return;
    }

    if (!formData.drop.trim()) {
      setStatus("Please enter your destination.");
      return;
    }

    if (!formData.date || formData.date < getTodayLocal()) {
      setStatus(
        "Please select today or a future travel date."
      );
      return;
    }

    setStatus("");

    const formattedDate = new Date(
      `${formData.date}T00:00:00`
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const formattedTime = formData.time
      ? new Date(
          `${formData.date}T${formData.time}`
        ).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "Not Specified";

    const whatsappMessage = [
      "🚖 *NEW CAB BOOKING ENQUIRY*",
      "*DK Tours & TravelsS*",
      "",
      "👤 *CUSTOMER INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email: ${formData.email.trim()}`,
      "",
      "🚘 *VEHICLE REQUIREMENTS*",
      `Selected Vehicle: ${formData.vehicle}`,
      `Passengers: ${formData.passengers}`,
      "",
      "📍 *JOURNEY INFORMATION*",
      `Pickup Location: ${formData.pickup.trim()}`,
      `Drop Location: ${formData.drop.trim()}`,
      `Trip Type: ${formData.triptype}`,
      `Travel Date: ${formattedDate}`,
      `Pickup Time: ${formattedTime}`,
      "",
      "📝 *ADDITIONAL REQUIREMENTS*",
      formData.message.trim() || "No additional requirements",
      "",
      "Hello DK Tours & Travelss, I would like to book a cab for my upcoming journey.",
      "",
      "Please confirm vehicle availability and share the best travel quotation, vehicle photos, and applicable booking charges.",
      "",
      "Thank you!",
    ].join("\n");

    window.location.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);
  };

  return (
    <main className="pc-enquiry-page">

      {/* HERO SECTION */}


  <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>ONLINE CAB ENQUIRY</h3>
          </div>
        </div>
      </section>

    
      {/* ENQUIRY SECTION */}
      <section className="pc-enquiry-section">

        <div className="pc-enquiry-container">

          <div className="pc-enquiry-layout">

            {/* LEFT SIDEBAR */}
            <aside className="pc-enquiry-sidebar">

              <span className="pc-enquiry-sidebar-label">
                YOUR TRUSTED TRAVEL PARTNER
              </span>

              <h2>
                Every Journey Starts
                <span> With a Plan.</span>
              </h2>

              <p className="pc-enquiry-sidebar-desc">
                Share your pickup location, destination,
                travel schedule, and preferred vehicle
                with DK Tours & Travelss. Our team can
                review your requirements and provide
                suitable vehicle options and travel
                quotations for your upcoming journey.
              </p>

              {/* TRAVEL BENEFITS */}
              <div className="pc-enquiry-benefits">

                <div className="pc-enquiry-benefit">

                  <span>
                    <i
                      className="fas fa-car-side"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h3>Choose Your Preferred Vehicle</h3>

                    <p>
                      Enquire about comfortable sedans,
                      SUVs, Innova Crysta, Tempo Travellers,
                      Force Urbania, and buses.
                    </p>

                  </div>

                </div>

                <div className="pc-enquiry-benefit">

                  <span>
                    <i
                      className="fas fa-route"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h3>Flexible Travel Requirements</h3>

                    <p>
                      Plan local sightseeing, airport
                      transfers, one-way journeys,
                      round trips, and outstation tours.
                    </p>

                  </div>

                </div>

                <div className="pc-enquiry-benefit">

                  <span>
                    <i
                      className="fab fa-whatsapp"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h3>Direct WhatsApp Enquiry</h3>

                    <p>
                      Share your complete journey details
                      directly with our booking team
                      through WhatsApp.
                    </p>

                  </div>

                </div>

                <div className="pc-enquiry-benefit">

                  <span>
                    <i
                      className="fas fa-headset"
                      aria-hidden="true"
                    />
                  </span>

                  <div>

                    <h3>Travel Booking Assistance</h3>

                    <p>
                      Contact our team for vehicle
                      availability, package details,
                      travel quotations, and booking
                      assistance.
                    </p>

                  </div>

                </div>

              </div>

              {/* CONTACT INFORMATION */}
              <div className="pc-enquiry-contact">

                <span>NEED BOOKING ASSISTANCE?</span>

                <a href={contact.phoneLink}>

                  <i
                    className="fas fa-phone-alt"
                    aria-hidden="true"
                  />

                  {contact.phone}

                </a>

                <a href={`mailto:${contact.email}`}>

                  <i
                    className="fas fa-envelope"
                    aria-hidden="true"
                  />

                  {contact.email}

                </a>

                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <i
                    className="fas fa-globe"
                    aria-hidden="true"
                  />

                  www.punetaxiservices.com

                </a>

              </div>

              {/* OFFICE ADDRESS */}
              <div className="pc-enquiry-address">

                <i
                  className="fas fa-map-marker-alt"
                  aria-hidden="true"
                />

                <p>

                  <strong>{contact.name}</strong>

                  {contact.address}

                </p>

              </div>

            </aside>

            {/* RIGHT ENQUIRY FORM */}
            <div className="pc-enquiry-form-card">

              <div className="pc-enquiry-form-header">

                <span>ONLINE CAB BOOKING ENQUIRY</span>

                <h2>Request Your Travel Quotation</h2>

                <p>
                  Complete the form below and send your
                  travel requirements directly to Pune
                  Taxi Services through WhatsApp.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}
                <div className="pc-enquiry-form-group-title">

                  <span className="pc-enquiry-group-icon">

                    <i
                      className="fas fa-user"
                      aria-hidden="true"
                    />

                  </span>

                  <div>

                    <h3>Personal Information</h3>

                    <p>Enter your contact details</p>

                  </div>

                </div>

                <div className="row g-3">

                  {/* FULL NAME */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-fullname">
                        Full Name <span>*</span>
                      </label>

                      <input
                        id="pe-fullname"
                        type="text"
                        name="fullname"
                        placeholder="Enter your full name"
                        value={formData.fullname}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />

                    </div>

                  </div>

                  {/* EMAIL ADDRESS */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-email">
                        Email Address <span>*</span>
                      </label>

                      <input
                        id="pe-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        maxLength={150}
                        required
                      />

                    </div>

                  </div>

                  {/* MOBILE NUMBER */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-phone">
                        Mobile Number <span>*</span>
                      </label>

                      <input
                        id="pe-phone"
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        title="Enter a valid 10-digit Indian mobile number"
                        required
                      />

                    </div>

                  </div>

                  {/* VEHICLE SELECTION */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-vehicle">
                        Select Vehicle <span>*</span>
                      </label>

                      <select
                        id="pe-vehicle"
                        name="vehicle"
                        value={formData.vehicle}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Choose Vehicle / Seating Capacity
                        </option>

                        {vehicleGroups.map((group) => (

                          <optgroup
                            key={group.label}
                            label={group.label}
                          >

                            {group.vehicles.map((vehicle) => (

                              <option
                                key={vehicle}
                                value={vehicle}
                              >
                                {vehicle}
                              </option>

                            ))}

                          </optgroup>

                        ))}

                      </select>

                    </div>

                  </div>

                </div>

                {/* JOURNEY INFORMATION */}
                <div className="pc-enquiry-form-group-title">

                  <span className="pc-enquiry-group-icon">

                    <i
                      className="fas fa-map-marked-alt"
                      aria-hidden="true"
                    />

                  </span>

                  <div>

                    <h3>Journey Information</h3>

                    <p>
                      Pickup, destination and travel schedule
                    </p>

                  </div>

                </div>

                <div className="row g-3">

                  {/* PICKUP LOCATION */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-pickup">
                        Pickup Location <span>*</span>
                      </label>

                      <input
                        id="pe-pickup"
                        type="text"
                        name="pickup"
                        placeholder="Enter pickup location"
                        value={formData.pickup}
                        onChange={handleChange}
                        maxLength={200}
                        required
                      />

                    </div>

                  </div>

                  {/* DROP LOCATION */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-drop">
                        Drop Location <span>*</span>
                      </label>

                      <input
                        id="pe-drop"
                        type="text"
                        name="drop"
                        placeholder="Enter destination"
                        value={formData.drop}
                        onChange={handleChange}
                        maxLength={200}
                        required
                      />

                    </div>

                  </div>

                  {/* TRIP TYPE */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-triptype">
                        Trip Type
                      </label>

                      <select
                        id="pe-triptype"
                        name="triptype"
                        value={formData.triptype}
                        onChange={handleChange}
                      >

                        {tripTypes.map((type) => (

                          <option
                            key={type}
                            value={type}
                          >
                            {type}
                          </option>

                        ))}

                      </select>

                    </div>

                  </div>

                  {/* PASSENGERS */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-passengers">
                        Number of Passengers
                      </label>

                      <select
                        id="pe-passengers"
                        name="passengers"
                        value={formData.passengers}
                        onChange={handleChange}
                      >

                        {passengerOptions.map((option) => (

                          <option
                            key={option}
                            value={option}
                          >

                            {option === "50+"
                              ? "50+ Passengers"
                              : `${option.replace(
                                  "-",
                                  " - "
                                )} Passengers`}

                          </option>

                        ))}

                      </select>

                    </div>

                  </div>

                  {/* TRAVEL DATE */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-date">
                        Travel Date <span>*</span>
                      </label>

                      <input
                        id="pe-date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={getTodayLocal()}
                        required
                      />

                    </div>

                  </div>

                  {/* PICKUP TIME */}
                  <div className="col-12 col-md-6">

                    <div className="pc-enquiry-field">

                      <label htmlFor="pe-time">
                        Pickup Time
                      </label>

                      <input
                        id="pe-time"
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                      />

                    </div>

                  </div>

                </div>

                {/* ADDITIONAL REQUIREMENTS */}
                <div className="pc-enquiry-form-group-title">

                  <span className="pc-enquiry-group-icon">

                    <i
                      className="fas fa-comment-dots"
                      aria-hidden="true"
                    />

                  </span>

                  <div>

                    <h3>Additional Requirements</h3>

                    <p>Share your travel preferences</p>

                  </div>

                </div>

                <div className="pc-enquiry-field">

                  <label htmlFor="pe-message">
                    Message / Special Requirements
                  </label>

                  <textarea
                    id="pe-message"
                    name="message"
                    rows={5}
                    placeholder="Share your trip duration, return date, sightseeing plans, luggage details, additional stops, or other travel requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={2000}
                  />

                </div>

                {/* ERROR MESSAGE */}
                {status && (

                  <div
                    className="pc-enquiry-error"
                    role="alert"
                  >

                    <i
                      className="fas fa-exclamation-circle"
                      aria-hidden="true"
                    />

                    {status}

                  </div>

                )}

                {/* SUBMIT SECTION */}
                <div className="pc-enquiry-submit-area">

                  <button
                    type="submit"
                    className="pc-enquiry-submit-btn"
                  >

                    <i
                      className="fab fa-whatsapp"
                      aria-hidden="true"
                    />

                    Send Enquiry on WhatsApp

                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    />

                  </button>

                  <p>

                    <i
                      className="fas fa-info-circle"
                      aria-hidden="true"
                    />

                    WhatsApp will open with your booking
                    details. Review the message and press
                    Send to submit your enquiry to Pune
                    Taxi Services. Your reservation is
                    subject to confirmation.

                  </p>

                  <a
                    href={contact.phoneLink}
                    className="pc-enquiry-call-link"
                  >

                    <i
                      className="fas fa-phone-alt"
                      aria-hidden="true"
                    />

                    Or Call: {contact.phone}

                  </a>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
