import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-12 col-md-6">
          <img src={imageUrl} alt="product" className="img-fluid" />
        </div>
        
        
        <div className="col-12 col-md-6 p-3 p-md-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <div>
            <a href={tryDemo} className="text-decoration-none">
              Try demo
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "50px" }}
              className="text-decoration-none"
            >
              Learn more{" "}
            </a>
          </div>

          <div className="mt-3">
            <a href={googlePlay} className="text-decoration-none">
              <img src="images/googlePlayBadge.svg" alt="google play" />
            </a>
            <a
              href={appStore}
              className="text-decoration-none"
              style={{ marginLeft: "20px" }}
            >
              <img src="images/appstoreBadge.svg" alt="app store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;