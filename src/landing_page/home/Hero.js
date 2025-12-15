import React from "react";

function Hero() {
  return (
    <div className="container p-3 p-md-5">
      <div className="row text-center">
        
        <div className="col-12">
            <img
            src="images/homehero.png"
            alt="Hero Image"
            className="mb-5 img-fluid"
            />
        </div>
        
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        
        
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", minWidth: "200px", margin: "0 auto" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Hero;