
import React, { useState } from "react";
import "./OnlinePayment.css";

const MERCHANT_UPI_ID = "";
const MERCHANT_NAME = "DK Tours & Travels";

const WHATSAPP_NUMBER = "919075153184";
const CONTACT_NUMBER = "+91 9075153184";
const CONTACT_EMAIL = "sales@punebricksupplier.com";
const CONTACT_WEBSITE = "https://www.dktourstravels.com/";

const initialForm = {
  fullname: "",
  phone: "",
  bookingId: "",
  amount: "",
  paymentMethod: "upi",
  transactionId: "",
  paymentDate: "",
  message: "",
};

const getTodayLocal = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const OnlinePayment = () => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [copied, setCopied] = useState(false);

  const isUpiConfigured = Boolean(MERCHANT_UPI_ID.trim());

  /* HANDLE INPUT CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
    setVerificationError("");
    setCopied(false);

    if (
      ["fullname", "phone", "bookingId", "amount"].includes(name)
    ) {
      setShowPayment(false);
    }
  };

  /* VALIDATE BOOKING DETAILS */

  const validateBooking = () => {
    if (!form.fullname.trim()) {
      return "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!form.bookingId.trim()) {
      return "Please enter your booking reference.";
    }

    const amount = Number(form.amount);

    if (
      !form.amount ||
      !Number.isFinite(amount) ||
      amount < 0.01 ||
      !/^\d+(\.\d{1,2})?$/.test(form.amount)
    ) {
      return "Please enter a valid payment amount with up to two decimal places.";
    }

    return "";
  };

  /* PROCEED TO PAYMENT */

  const handleProceed = (e) => {
    e.preventDefault();

    const validationError = validateBooking();

    if (validationError) {
      setError(validationError);
      setShowPayment(false);
      return;
    }

    if (!isUpiConfigured) {
      setError(
        "Online UPI payment is not configured yet. Please contact DK Tours & Travels for verified payment details."
      );

      setShowPayment(false);
      return;
    }

    setError("");
    setShowPayment(true);
  };

  /* GENERATE UPI PAYMENT LINK */

  const upiUrl =
    isUpiConfigured && showPayment
      ? `upi://pay?${new URLSearchParams({
          pa: MERCHANT_UPI_ID.trim(),
          pn: MERCHANT_NAME,
          am: Number(form.amount).toFixed(2),
          cu: "INR",
          tn: `Booking ${form.bookingId.trim()}`,
        }).toString()}`
      : "";

  /* COPY UPI ID */

  const copyUpiId = async () => {
    if (!isUpiConfigured) return;

    try {
      await navigator.clipboard.writeText(
        MERCHANT_UPI_ID.trim()
      );

      setCopied(true);
      setError("");
    } catch {
      setError(
        "Unable to copy the UPI ID. Please copy it manually."
      );
    }
  };

  /* SEND PAYMENT VERIFICATION ON WHATSAPP */

  const sendPaymentDetails = () => {
    const validationError = validateBooking();

    if (validationError) {
      setVerificationError(validationError);
      return;
    }

    if (!form.transactionId.trim()) {
      setVerificationError(
        "Please enter the transaction / UTR number."
      );
      return;
    }

    if (!form.paymentDate) {
      setVerificationError(
        "Please select your payment date."
      );
      return;
    }

    if (form.paymentDate > getTodayLocal()) {
      setVerificationError(
        "Payment date cannot be in the future."
      );
      return;
    }

    const formattedDate = new Date(
      `${form.paymentDate}T00:00:00`
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const message = [
      "💳 *PAYMENT VERIFICATION REQUEST*",
      "*DK TOURS & TRAVELS*",
      "",
      "👤 *CUSTOMER DETAILS*",
      `Customer Name: ${form.fullname.trim()}`,
      `Mobile Number: +91 ${form.phone}`,
      `Booking Reference: ${form.bookingId.trim()}`,
      "",
      "💰 *PAYMENT INFORMATION*",
      `Paid Amount: ₹${Number(form.amount).toFixed(2)}`,
      "Payment Method: UPI",
      `Transaction / UTR ID: ${form.transactionId.trim()}`,
      `Payment Date: ${formattedDate}`,
      "",
      "📝 *ADDITIONAL MESSAGE*",
      form.message.trim() || "No additional message",
      "",
      "I have made a payment towards my cab booking with DK Tours & Travels.",
      "Please verify the transaction and confirm receipt of payment.",
      "",
      "Thank you!",
      "",
      "🌐 www.dktourstravels.com",
    ].join("\n");

    setVerificationError("");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* PAYMENT SUPPORT MESSAGE */

  const supportMessage = encodeURIComponent(
    "Hello DK Tours & Travels Team, I need assistance with my cab booking payment. Please share your verified payment details. Thank you!"
  );

  const supportUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${supportMessage}`;

  return (
    <main className="vpay-page">

      {/* HERO SECTION */}

      <section className="vpay-hero">
        <div className="container">

          <div className="vpay-hero-grid">

            <div className="vpay-hero-content">

              <span className="vpay-eyebrow">
                <i className="fas fa-credit-card" />
                DK TOURS & TRAVELS
              </span>

              <h1>
                Online <span>Payment</span>
              </h1>

              <p>
                Make your cab booking payment conveniently
                and share your transaction details with
                DK Tours & Travels for payment verification.
              </p>

              <div className="vpay-breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <strong>Online Payment</strong>
              </div>

            </div>

            <div className="vpay-hero-brand">

              <img
                src="/images/logo.jpg"
                alt="DK Tours & Travels"
              />

              <div className="vpay-brand-divider" />

              <span>ONLINE PAYMENT ASSISTANCE</span>

              <h3>Simple & Convenient Payments</h3>

              <p>
                Cab Booking · UPI Payment · Verification
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* MAIN PAYMENT SECTION */}

      <section className="vpay-section">
        <div className="container">

          <div className="vpay-section-heading">

            <span>ONLINE PAYMENT CENTRE</span>

            <h2>
              Pay for Your <em>Cab Booking</em>
            </h2>

            <p>
              Enter your confirmed booking information
              and payment amount provided by DK Tours &
              Travels to proceed with your payment.
            </p>

          </div>

          <div className="row g-3 align-items-stretch">

            {/* LEFT PAYMENT FORM */}

            <div className="col-12 col-lg-8">

              <div className="vpay-form-card">

                <div className="vpay-card-heading">

                  <div className="vpay-card-heading-icon">
                    <i className="fas fa-receipt" />
                  </div>

                  <div>
                    <span>STEP 01</span>
                    <h3>Booking & Payment Details</h3>
                  </div>

                </div>

                <form onSubmit={handleProceed}>

                  <div className="row g-3">

                    {/* CUSTOMER NAME */}

                    <div className="col-12 col-md-6">

                      <label
                        className="vpay-label"
                        htmlFor="vpay-fullname"
                      >
                        Customer Name *
                      </label>

                      <input
                        id="vpay-fullname"
                        type="text"
                        className="form-control vpay-input"
                        name="fullname"
                        placeholder="Enter your full name"
                        value={form.fullname}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />

                    </div>

                    {/* MOBILE NUMBER */}

                    <div className="col-12 col-md-6">

                      <label
                        className="vpay-label"
                        htmlFor="vpay-phone"
                      >
                        Mobile Number *
                      </label>

                      <input
                        id="vpay-phone"
                        type="tel"
                        className="form-control vpay-input"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        required
                      />

                    </div>

                    {/* BOOKING REFERENCE */}

                    <div className="col-12 col-md-6">

                      <label
                        className="vpay-label"
                        htmlFor="vpay-booking"
                      >
                        Booking Reference *
                      </label>

                      <input
                        id="vpay-booking"
                        type="text"
                        className="form-control vpay-input"
                        name="bookingId"
                        placeholder="Booking ID / Reference"
                        value={form.bookingId}
                        onChange={handleChange}
                        maxLength={80}
                        required
                      />

                    </div>

                    {/* PAYMENT AMOUNT */}

                    <div className="col-12 col-md-6">

                      <label
                        className="vpay-label"
                        htmlFor="vpay-amount"
                      >
                        Payment Amount (₹) *
                      </label>

                      <input
                        id="vpay-amount"
                        type="number"
                        className="form-control vpay-input"
                        name="amount"
                        placeholder="Enter payment amount"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={handleChange}
                        required
                      />

                    </div>

                    {/* PAYMENT METHOD */}

                    <div className="col-12">

                      <div className="vpay-method-title">
                        Payment Method
                      </div>

                      <div className="vpay-method-card">

                        <div className="vpay-method-icon">
                          <i className="fas fa-mobile-alt" />
                        </div>

                        <div>

                          <strong>UPI Payment</strong>

                          <p>
                            Pay using Google Pay, PhonePe,
                            Paytm, BHIM or another supported
                            UPI application.
                          </p>

                        </div>

                        <span className="vpay-method-check">
                          <i className="fas fa-check" />
                        </span>

                      </div>

                    </div>

                    {/* UPI CONFIGURATION NOTICE */}

                    {!isUpiConfigured && (

                      <div className="col-12">

                        <div className="vpay-config-notice">

                          <i className="fas fa-info-circle" />

                          <div>

                            <strong>
                              UPI Payment Setup Pending
                            </strong>

                            <p>
                              Please contact DK Tours &
                              Travels at{" "}
                              <a href="tel:+919075153184">
                                {CONTACT_NUMBER}
                              </a>{" "}
                              for verified payment details.
                            </p>

                          </div>

                        </div>

                      </div>

                    )}

                    {/* ERROR MESSAGE */}

                    {error && (

                      <div className="col-12">

                        <div
                          className="alert alert-danger vpay-error"
                          role="alert"
                        >
                          {error}
                        </div>

                      </div>

                    )}

                    {/* PROCEED BUTTON */}

                    <div className="col-12">

                      {isUpiConfigured ? (

                        <button
                          type="submit"
                          className="vpay-proceed-btn"
                        >

                          <i className="fas fa-arrow-right" />

                          Proceed to UPI Payment

                        </button>

                      ) : (

                        <a
                          href={supportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="vpay-proceed-btn"
                        >

                          <i className="fab fa-whatsapp" />

                          Request Verified Payment Details

                        </a>

                      )}

                    </div>

                  </div>

                </form>

                {/* STEP 02 - UPI PAYMENT */}

                {showPayment && isUpiConfigured && (

                  <div className="vpay-payment-panel">

                    <div className="vpay-payment-panel-heading">

                      <span>STEP 02</span>

                      <h3>Complete Your Payment</h3>

                      <p>
                        Verify the merchant name, UPI ID,
                        and payment amount in your UPI
                        application before approving.
                      </p>

                    </div>

                    <div className="vpay-amount-display">

                      <span>PAYMENT AMOUNT</span>

                      <strong>
                        ₹
                        {Number(form.amount).toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          }
                        )}
                      </strong>

                    </div>

                    <div className="vpay-upi-details">

                      <span>Merchant UPI ID</span>

                      <div>

                        <strong>{MERCHANT_UPI_ID}</strong>

                        <button
                          type="button"
                          onClick={copyUpiId}
                        >

                          <i
                            className={
                              copied
                                ? "fas fa-check"
                                : "fas fa-copy"
                            }
                          />

                          {copied ? "Copied!" : "Copy"}

                        </button>

                      </div>

                    </div>

                    <a
                      className="vpay-upi-btn"
                      href={upiUrl}
                    >

                      <i className="fas fa-mobile-alt" />

                      Open UPI App to Pay

                    </a>

                    <p className="vpay-upi-note">

                      <i className="fas fa-info-circle" />

                      Payment is completed in your UPI app,
                      not on this website. Return here after
                      payment and submit your transaction
                      details for manual verification.

                    </p>

                  </div>

                )}

              </div>

            </div>

            {/* RIGHT PAYMENT ASSISTANCE */}

            <div className="col-12 col-lg-4">

              <aside className="vpay-info-card">

                <div className="vpay-info-icon">
                  <i className="fas fa-headset" />
                </div>

                <h3>Payment Assistance</h3>

                <p>
                  Need help with your cab booking payment?
                  Contact DK Tours & Travels for verified
                  payment information and booking support.
                </p>

                {/* PHONE */}

                <div className="vpay-info-item">

                  <i className="fas fa-phone-alt" />

                  <div>

                    <span>CALL US</span>

                    <a href="tel:+919075153184">
                      {CONTACT_NUMBER}
                    </a>

                  </div>

                </div>

                {/* EMAIL */}

                <div className="vpay-info-item">

                  <i className="fas fa-envelope" />

                  <div>

                    <span>EMAIL US</span>

                    <a href={`mailto:${CONTACT_EMAIL}`}>
                      {CONTACT_EMAIL}
                    </a>

                  </div>

                </div>

                {/* WEBSITE */}

                <div className="vpay-info-item">

                  <i className="fas fa-globe" />

                  <div>

                    <span>OUR WEBSITE</span>

                    <a
                      href={CONTACT_WEBSITE}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      www.dktourstravels.com
                    </a>

                  </div>

                </div>

                <div className="vpay-info-divider" />

                <h4>Before You Pay</h4>

                <ul>

                  <li>
                    Confirm your booking with DK Tours & Travels.
                  </li>

                  <li>
                    Verify your booking reference and payment amount.
                  </li>

                  <li>
                    Check the merchant UPI recipient details.
                  </li>

                  <li>
                    Keep your transaction / UTR reference number.
                  </li>

                  <li>
                    Never share your UPI PIN, password or OTP.
                  </li>

                </ul>

                <a
                  href={supportUrl}
                  className="vpay-help-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <i className="fab fa-whatsapp" />

                  WhatsApp Support

                </a>

                {/* SERVICE AREA */}

                <div className="vpay-office">

                  <i className="fas fa-map-marker-alt" />

                  <div>

                    <strong>DK Tours & Travels</strong>

                    <p>
                      Ganganagar Chs Sector,
20, Sector 15 Rd, Sector 16,
Kopar Khairane, Navi Mumbai,
Maharashtra-400709.
                    </p>

                  </div>

                </div>

              </aside>

            </div>

          </div>

          {/* STEP 03 - PAYMENT VERIFICATION */}

          <div className="vpay-verification">

            <div className="vpay-verification-header">

              <span>STEP 03</span>

              <h3>Already Made a Payment?</h3>

              <p>
                If you have already paid using verified
                DK Tours & Travels payment details,
                complete your booking information above
                and submit your transaction details below
                for manual verification on WhatsApp.
              </p>

            </div>

            <div className="row g-3">

              {/* TRANSACTION NUMBER */}

              <div className="col-12 col-md-4">

                <label
                  className="vpay-label"
                  htmlFor="vpay-utr"
                >
                  Transaction / UTR Number *
                </label>

                <input
                  id="vpay-utr"
                  type="text"
                  className="form-control vpay-input"
                  name="transactionId"
                  placeholder="Enter transaction reference"
                  value={form.transactionId}
                  onChange={handleChange}
                  maxLength={100}
                />

              </div>

              {/* PAYMENT DATE */}

              <div className="col-12 col-md-4">

                <label
                  className="vpay-label"
                  htmlFor="vpay-date"
                >
                  Payment Date *
                </label>

                <input
                  id="vpay-date"
                  type="date"
                  className="form-control vpay-input"
                  name="paymentDate"
                  value={form.paymentDate}
                  onChange={handleChange}
                  max={getTodayLocal()}
                />

              </div>

              {/* ADDITIONAL MESSAGE */}

              <div className="col-12 col-md-4">

                <label
                  className="vpay-label"
                  htmlFor="vpay-message"
                >
                  Additional Message
                </label>

                <input
                  id="vpay-message"
                  type="text"
                  className="form-control vpay-input"
                  name="message"
                  placeholder="Optional payment note"
                  value={form.message}
                  onChange={handleChange}
                  maxLength={300}
                />

              </div>

              {/* VERIFICATION ERROR */}

              {verificationError && (

                <div className="col-12">

                  <p
                    className="vpay-verification-error"
                    role="alert"
                  >
                    {verificationError}
                  </p>

                </div>

              )}

              {/* SEND PAYMENT DETAILS */}

              <div className="col-12 text-center">

                <button
                  type="button"
                  className="vpay-confirm-btn"
                  onClick={sendPaymentDetails}
                >

                  <i className="fab fa-whatsapp" />

                  Send Payment Details on WhatsApp

                </button>

                <p className="vpay-verification-note">

                  <i className="fas fa-info-circle" />

                  Review your message and press Send
                  in WhatsApp. Payment confirmation
                  is subject to transaction verification
                  by our team.

                </p>

              </div>

            </div>

          </div>

          {/* BOTTOM SECURITY NOTICE */}

          <div className="vpay-security-banner">

            <div className="vpay-security-icon">
              <i className="fas fa-shield-alt" />
            </div>

            <div>

              <h4>Your Payment Safety Matters</h4>

              <p>
                DK Tours & Travels does not ask for your
                UPI PIN, banking password or OTP through
                this website or WhatsApp. Always verify
                the recipient before making a payment.
              </p>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
};

export default OnlinePayment;
