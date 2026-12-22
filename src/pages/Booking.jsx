import { useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Clock3,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import "./Booking.css";


function Booking() {

  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [appointmentId, setAppointmentId] = useState(null);

  const [formData, setFormData] = useState({

    fullName: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: ""

  });


  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Africa/Nairobi"
  });


  // ==========================================
  // HANDLE FORM INPUTS
  // ==========================================

  function handleChange(e) {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  }


  // ==========================================
  // SUBMIT APPOINTMENT TO BACKEND
  // ==========================================

  async function handleSubmit(e) {

    e.preventDefault();

    if (loading) return;

    setLoading(true);

    setError("");


    try {

      const response = await fetch(
        "http://localhost:5000/api/appointments",
        {

          method: "POST",

          headers: {

            "Content-Type": "application/json"

          },

          body: JSON.stringify(formData)

        }
      );


      const result = await response.json();


      // HANDLE BACKEND ERRORS

      if (!response.ok || !result.success) {

        throw new Error(
          result.message || "Unable to submit appointment request."
        );

      }


      // SAVE APPOINTMENT REFERENCE

      setAppointmentId(result.appointment.id);


      // SHOW SUCCESS SCREEN

      setSubmitted(true);


    } catch (err) {

      console.error("Booking submission error:", err);

      setError(

        err.message === "Failed to fetch"

          ? "Unable to connect to REVIVA HEALTH. Please check your internet connection or try again shortly."

          : err.message || "Something went wrong. Please try again."

      );

    } finally {

      setLoading(false);

    }

  }


  // ==========================================
  // SUCCESS SCREEN
  // ==========================================

  if (submitted) {

    return (

      <div className="booking-success">

        <CheckCircle2 size={60} />

        <h1>Booking Request Received!</h1>

        <p>

          Thank you for choosing REVIVA HEALTH.

          Your appointment request has been successfully
          recorded in our system.

        </p>

        <div className="appointment-reference">

          <strong>Appointment Reference</strong>

          <h2>#{appointmentId}</h2>

          <span>Status: Pending</span>

        </div>

        <Link to="/" className="booking-button">

          Return Home

        </Link>

      </div>

    );

  }


  // ==========================================
  // BOOKING PAGE
  // ==========================================

  return (

    <div className="booking-page">


      {/* HEADER */}

      <header className="booking-header">

        <Link to="/" className="booking-back">

          <ArrowLeft size={18} />

          Back to Home

        </Link>


        <h1>REVIVA HEALTH</h1>

        <p>Restoring Movement. Rebuilding Lives.</p>

      </header>



      {/* MAIN CONTENT */}

      <main className="booking-container">


        {/* PAGE HEADING */}

        <div className="booking-heading">

          <span>APPOINTMENTS</span>

          <h2>Book Your Appointment</h2>

          <p>

            Take the first step towards better movement,
            recovery and a healthier life.

          </p>

        </div>



        {/* BOOKING FORM */}

        <form

          onSubmit={handleSubmit}

          className="booking-form"

        >


          <h3>Personal Information</h3>



          {/* FULL NAME */}

          <div className="booking-field">

            <label>Full Name *</label>

            <input

              type="text"

              name="fullName"

              placeholder="Enter your full name"

              value={formData.fullName}

              onChange={handleChange}

              maxLength="150"

              required

            />

          </div>



          {/* EMAIL AND PHONE */}

          <div className="booking-grid">


            <div className="booking-field">

              <label>Email Address *</label>

              <input

                type="email"

                name="email"

                placeholder="example@email.com"

                value={formData.email}

                onChange={handleChange}

                maxLength="255"

                required

              />

            </div>



            <div className="booking-field">

              <label>Phone Number *</label>

              <input

                type="tel"

                name="phone"

                placeholder="Enter phone number"

                value={formData.phone}

                onChange={handleChange}

                maxLength="30"

                required

              />

            </div>


          </div>



          <hr />



          {/* APPOINTMENT DETAILS */}

          <h3>Appointment Details</h3>



          {/* SERVICE SELECTION */}

          <div className="booking-field">

            <label>Rehabilitation Service *</label>

            <select

              name="service"

              value={formData.service}

              onChange={handleChange}

              required

            >

              <option value="">Select a service</option>

              <option value="Physiotherapy">

                Physiotherapy

              </option>

              <option value="Orthopaedic Rehabilitation">

                Orthopaedic Rehabilitation

              </option>

              <option value="Neurological Rehabilitation">

                Neurological Rehabilitation

              </option>

              <option value="Sports Injury Rehabilitation">

                Sports Injury Rehabilitation

              </option>

              <option value="Post-Surgical Rehabilitation">

                Post-Surgical Rehabilitation

              </option>

              <option value="Home-Based Rehabilitation">

                Home-Based Rehabilitation

              </option>

            </select>

          </div>



          {/* DATE AND TIME */}

          <div className="booking-grid">


            <div className="booking-field">

              <label>

                <CalendarDays size={16} />

                Preferred Date *

              </label>

              <input

                type="date"

                name="date"

                min={today}

                value={formData.date}

                onChange={handleChange}

                required

              />

            </div>



            <div className="booking-field">

              <label>

                <Clock3 size={16} />

                Preferred Time *

              </label>

              <select

                name="time"

                value={formData.time}

                onChange={handleChange}

                required

              >

                <option value="">

                  Select preferred time

                </option>

                <option value="08:00">8:00 AM</option>

                <option value="09:00">9:00 AM</option>

                <option value="10:00">10:00 AM</option>

                <option value="11:00">11:00 AM</option>

                <option value="12:00">12:00 PM</option>

                <option value="14:00">2:00 PM</option>

                <option value="15:00">3:00 PM</option>

                <option value="16:00">4:00 PM</option>

              </select>

            </div>


          </div>



          {/* ADDITIONAL NOTES */}

          <div className="booking-field">

            <label>Additional Notes (Optional)</label>

            <textarea

              name="notes"

              placeholder="Add any general information relevant to your appointment. Please do not include sensitive medical information here."

              value={formData.notes}

              onChange={handleChange}

              maxLength="1000"

              rows="4"

            />

          </div>



          {/* PRIVACY NOTICE */}

          <div className="booking-privacy">

            <ShieldCheck size={22} />

            <p>

              Your privacy matters to us. Personal information
              should only be collected, processed and accessed
              through properly secured systems.

            </p>

          </div>



          {/* ERROR MESSAGE */}

          {error && (

            <div className="booking-error">

              <AlertCircle size={20} />

              <p>{error}</p>

            </div>

          )}



          {/* SUBMIT BUTTON */}

          <button

            type="submit"

            className="booking-button"

            disabled={loading}

          >

            {loading ? (

              <>

                <LoaderCircle className="booking-spinner" size={20} />

                Submitting Request...

              </>

            ) : (

              "Submit Appointment Request"

            )}

          </button>



          {/* DISCLAIMER */}

          <p className="booking-disclaimer">

            Appointment requests are subject to confirmation
            by REVIVA HEALTH.

          </p>


        </form>


      </main>


    </div>

  );

}


export default Booking;