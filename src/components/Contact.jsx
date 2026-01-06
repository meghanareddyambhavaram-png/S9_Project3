import React from "react";

const Contact = () => {
  return (
    <>
    <div class="navbar">
  <a href="index.html">Main</a>
  <a href="home.html">Home</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
</div>
      <div className="card">
        <h2>Contact Us</h2>
        <p>Email: contact@example.com</p>

        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea rows="3" placeholder="Message"></textarea>

        <button>Send</button>
      </div>
    </>
  );
};

export default Contact;
