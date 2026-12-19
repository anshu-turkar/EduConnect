
import React from 'react';

function Contact() {
  return (
    <div className="contact-container">

      <div className="contact-heading">
        <h1>Contact Us</h1>
        <p>Have any questions? We'd love to hear from you.</p>
      </div>

      <div className="contact-content">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>We are here to help you with your student marketplace needs.</p>

          <h3>📧 Email</h3>
          <p>support@studentmarket.com</p>

          <h3>📞 Phone</h3>
          <p>+91 9876543210</p>

          <h3>📍 Address</h3>
          <p>Jabalpur, Madhya Pradesh, India</p>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Your Email" required />

            <input type="text" placeholder="Subject" required />

            <textarea placeholder="Write your message..." rows="5" required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
