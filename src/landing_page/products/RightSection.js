import React from "react";

function RightSection({
  imageUrl,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
       
        <div className="col-12 col-md-6 p-3 p-md-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <a href={learnMore} className="text-decoration-none">
            Learn More
          </a>
        </div>

        <div className="col-12 col-md-6">
          <img src={imageUrl} alt="product" className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;