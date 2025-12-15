import React from "react";

function Pricing(){
    return(
        <div className="container mb-5">
            <div className="row">
                <div className="col-12 col-md-4">
                    <h2 className="mb-3 fs-2">Unbeatable pricing</h2>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href=""  style={{textDecoration:"none"}}>See pricing  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className="col-12 col-md-2"></div>
                <div className="col-12 col-md-6">
                    <div className="row">
                        <div className="col border p-3">
                            <h2 style={{color:"Orange"}}>₹0</h2>
                            <p>Free account opening</p>
                        </div>
                        <div className="col border p-3">
                            <h2 style={{color:"Orange"}}>₹0</h2>
                            <p>Free account opening</p>
                        </div>
                        <div className="col border p-3">
                            <h2 style={{color:"Orange"}}>₹20</h2>
                            <p>Free account opening</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pricing;