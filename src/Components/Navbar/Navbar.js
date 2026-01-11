import React from "react";
import "./Navbar.css";
import logo from "../../Images/logo.png";
import Rectangle from "../../Images/Rectangle.png";
import img1 from "../../Images/img1.png";
import offers from "../../Images/offers.png";
import ring from "../../Images/ring.png";
import earring from "../../Images/earring.png";
import hand from "../../Images/hand.png";
import diamond from "../../Images/diamond.png";
const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid ">
          <a className="navbar-brand" href="#">
            <img src={logo} width="270" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-3 mb-lg-0 list  ">
              <li className="nav-item   ">
                <a className="nav-link active " aria-current="page" href="#">
                  Home
                </a>
              </li>

              <li className="nav-item  ">
                <a className="nav-link justify-content-end" href="#">
                  Jewellery
                </a>
              </li>

              <li className="nav-item  ">
                <a className="nav-link justify-content-end" href="#">
                  FAQ's
                </a>
              </li>

              <li className="nav-item dropdown ">
                <a
                  className="nav-link dropdown-toggle "
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Contact
                </a>
                <ul className="dropdown-menu " aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <img src={Rectangle} width="800" className="img-fluid  rectangle" />
        </div>
      </nav>

      <div className="container-fluid  bg-dark ">
        <div className="row">
          <div className="col-md-5 display-2 font mt-5  mx-auto d-flex align-items-center flex-column ">
            <h2 className=" display-3 text-center welcome">Welcome</h2>
            Find Your Sparkle
            <br />
            Find your style
            <i className="bi bi-chevron-down mt-5   "></i>
          </div>

          <div className="col-md-5">
            <img
              src={img1}
              className="mx-2 img-fluid float-end mb-5 mt-2  "
              width="100%" 
            />
          </div>
        </div>
      </div>

      <div className="container mb-5 mt-5">
        <img src={offers} className=" img-fluid left"  />
        <div className="row justify-content-end">
          <div className="col-md-6 center-border">
            <h2 className="display-2 offers mt-md-4 "> Special Offers</h2>
            <h3 className="display-4 off mt-md-3 ">10% Off</h3>
            <p className="text mt-md-5 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna al
            </p>
          </div>
        </div>
      </div>

      <div className="container-fluid mt-5 mb-5 ">
        <div className="row bg-dark ">


          <div className="col-md-3">
            <div className="card   mt-1 mb-1 card1 ">
              <div className="card-body">
                <div className="card-title">For all the loves on your list</div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card  mt-4  mb-3 w-75 card2 ">
              <div className="card-body p-0">
                <img src={ring} className="img-fluid ring w-100 " />
              </div>
            </div>
          </div>

          <div className="col-md-3 ">
            <div className="card mt-4 mb-3 card3">
              <div className="card-body p-0">
                <img src={earring} className="img-fluid "/>
                
              </div>
            </div>
          </div>

          <div className="col-md-3  ">
            <div className="card mt-4 mb-3 card4 ">
              <div className="card-body p-0 ">
              <img src={hand} className="img-fluid"/>
                
              </div>
            </div>
          </div>

          <div className="col-md-12 d-flex justify-content-end mb-2 ">
            <div className="card  mb-1 card5 bg-dark  ">
              <div className="card-body p-0  ">
              <img src={diamond} className="img-fluid diamond "/>
                
              </div>
            </div>
          </div>

        </div>
      </div>


      <div className="container mt-5">
        <div className="row">
         
        </div>
      </div>

    </div>
  );
};

export default Navbar;
