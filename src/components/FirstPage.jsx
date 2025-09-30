import React from "react";
import '../../src/App.css'
  // replace with your actual image
import logo from '../assets/image.jpeg'

const FirstPage = () => {
  return (
    <div className="firstpage">
      {/* Left Section */}
      <div className="left-section">
        <div className="side-images">
          <img src={logo} alt="Preview 1" />
          <img src={logo} alt="Preview 2" />
          <img src={logo} alt="Preview 3" />
        </div>
        <div className="main-image">
          <img src={logo} alt="Main" />
        </div>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <h1>FlahyLife</h1>
        <p className="tagline">Limitless Health, Personalized</p>
        <h2>INR 15,200</h2>
        <p className="shipping">Free India Shipping</p>

        <div className="order-controls">
            <div className="order-controls1">
          <button>-</button>
          <span>1</span>
          <button>+</button>
          </div>
          <button className="order-btn">Order Now</button>
        </div>

        <div className="payment-icons">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Mastercard" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Amex" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="GPay" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Apple Pay" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="UPI" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="UPI" />
        </div>

        <ul className="features">
          <li>Know your ancestry & susceptibility to prevalent conditions like diabetes.</li>
          <li>Get your Personal AI to manage your susceptibility for preventing onset and enhancing longevity.</li>
          <li>Get your drug passport with drugs and dosages most likely to work for you.</li>
        </ul>

        <div className="callback">Request a Callback</div>
      </div>
    </div>
  );
};

export default FirstPage;
