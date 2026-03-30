import React, { useState } from "react";
import axios from "axios";
import "./EnquiryForm.css";


function randomCaptchaText(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function EnquiryForm() {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    country: "",
    phone: "",
    message: "",
  });

  const [captcha, setCaptcha] = useState(randomCaptchaText());
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (captchaInput !== captcha) {
      setCaptchaError("Captcha does not match");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/enquiry/add", formData);

      alert("Enquiry Submitted!");

      setFormData({
        company: "",
        name: "",
        email: "",
        country: "",
        phone: "",
        message: "",
      });

      setCaptcha(randomCaptchaText());
      setCaptchaInput("");
      setCaptchaError("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="enquiry-form-container">
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <h2>Enquiry Form</h2>

        <div className="input-group">
          <label htmlFor="company">Company Name</label>
          <input
            type="text"
            id="company"
            name="company"
            placeholder="Enter your company name"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="country">Country</label>
          <input
            type="text"
            id="country"
            name="country"
            placeholder="Enter your country"
            value={formData.country}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        <div className="input-group captcha-group">
          <label>Captcha</label>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <span className="captcha-text">{captcha}</span>
            <button className="captcha-refresh" onClick={(e) => { e.preventDefault(); setCaptcha(randomCaptchaText()); setCaptchaInput(""); setCaptchaError(""); }}>Refresh</button>
          </div>
          <input
            type="text"
            placeholder="Enter the captcha text"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            autoComplete="off"
            required
          />
          {captchaError && <div style={{ color: 'red', marginTop: 4, fontSize: '0.95rem' }}>{captchaError}</div>}
        </div>

        <button type="submit">Submit Enquiry</button>
      </form>
    </div>
  );
}

export default EnquiryForm;