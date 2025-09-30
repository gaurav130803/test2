import React from "react";

import logo from '../assets/image.jpeg' 

const SecondPage = () => {
  return (
    <div className="secondpage">
      <h2>Precision Care as per Your Susceptibility</h2>
      <p>
        We all have certain pre-dispositions you can know your disposition to
        prevalent conditions and management any susceptibility to prevent onset
        and enhance longevity.
      </p>
      <div className="chart-container">
        <img src={logo} alt="Susceptibility Chart" />
      </div>

      <div className="dna">

        <div className="dna-left">
            <p>Your Likelihood</p>
            <p className="dna-left-blue">For Diabetes: 18%</p>
            <p>typical Likelihood</p>
            <p className="dna-left-blue">For [Select population]: 23%</p>
        </div>
        <div className="dna-right">
            <img src={logo} alt="" />
        </div>
      </div>
    </div>
  );
};

export default SecondPage;
