import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">SpeedX Garage</h2>
        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("services")}>Services</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      <main className="content">
        {page === "home" && <Home />}
        {page === "services" && <Services />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
      </main>
    </div>
  );
}

function Home() {
  return (
    <div>
      <h1>Welcome to SpeedX Garage</h1>
      <p>Where performance meets perfection. We bring your car back to life with expert care and precision.</p>
      <p><i>"Built for Speed. Driven by Passion."</i></p>
    </div>
  );
}

function Services() {
  return (
    <div>
      <h1>Our Services</h1>
      <ul>
        <li>Complete engine diagnostics & repairs</li>
        <li>Custom modifications & tuning</li>
        <li>Bodywork & paint restoration</li>
        <li>Brake, suspension & exhaust upgrades</li>
        <li>Regular servicing & oil changes</li>
      </ul>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>At SpeedX Garage, we are passionate about cars. Our team of experts uses cutting-edge tools and years of experience to make sure your ride is in perfect condition.</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>Email: contact@speedxgarage.com</p>
      <p>Phone: +123 456 789</p>
      <form>
        <input type="text" placeholder="Your Name" /><br />
        <input type="email" placeholder="Your Email" /><br />
        <textarea placeholder="Your Message"></textarea><br />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
