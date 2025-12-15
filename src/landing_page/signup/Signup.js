import React from "react";

function Signup() {
  return (
    <div className="container">
      
      <div className="row mt-5 mb-5 text-center">
        <div className="col-12">
          <h3>Open a free demat and trading account online</h3>
          <p className="text-muted mt-3 fs-4">
            Start investing brokerage free and join a community of 1.6+ crore
            investors and traders
          </p>
        </div>
      </div>

      
      <div className="row mt-5 mb-5">
        
        
        <div className="col-12 col-md-6 p-3 text-center">
          <img
            src="images/account_open.svg" 
            alt="Account Open"
            className="img-fluid" 
            style={{ maxWidth: "80%" }} 
          />
        </div>

       
        <div className="col-12 col-md-6 p-3 p-md-5 d-flex flex-column justify-content-center">
          
          <div className="text-center text-md-start"> 
            <h3 className="fs-2">Signup now</h3>
            <p className="text-muted">Or track your existing application</p>

            
            <div className="input-group mb-3 mt-4">
                <span className="input-group-text bg-white">
                    <img src="images/india-flag.svg" style={{ width: "20px" }} alt="Flag" />
                    &nbsp; +91
                </span>
                <input
                    type="number"
                    className="form-control"
                    placeholder="Enter your mobile number"
                    autoFocus 
                    required
                />
            </div>
            
            <p className="text-muted" style={{ fontSize: "12px" }}>
               You will receive an OTP on your number
            </p>

            <button
              className="btn btn-primary fs-5"
              
              style={{ width: "100%", maxWidth: "200px" }} 
            >
              Get OTP
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;