import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="header-top-bar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <ul className="top-bar-info list-inline-item pl-0 mb-0">
                <li className="list-inline-item">
                  <a href="mailto:hospitalmaaahilyabai@gmail.com">
                    <i className="icofont-support-faq mr-2"></i>
                    hospitalmaaahilyabai@gmail.com
                  </a>
                </li>
                <li className="list-inline-item">
                  <i className="icofont-location-pin mr-2"></i>Address C- 1/7, Barra World Bank near Bholeshar Temple, Kanpur Nagar.
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="text-lg-right top-right-bar mt-2 mt-lg-0">
                <a href="tel:+91-7080511125">
                  <span>Call Now : </span>
                  <span className="h4">+91-7080511125</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg navigation" id="navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              style={{height:'80px',borderRadius:'25px'}}
              src="src\assets\logo.jfif"
              alt="logo"
              className="img-fluid"
            />
            <span style={{marginLeft:'8px',fontWeight:'600'}}>
              MAA AHILYA BAI HOSPITAL
            </span>
          </Link>

          <button
            className="navbar-toggler collapsed"
            type="button"
            data-toggle="collapse"
            data-target="#navbarmain"
            aria-controls="navbarmain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="icofont-navigation-menu"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarmain">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item active">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
              {/* <li className="nav-item">
                <Link className="nav-link" to="/services">
                  Services
                </Link>
              </li> */}

              <li className="nav-item">
                <Link className="nav-link" to="/depts">
                  Services
                </Link>
              </li>

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  // to="doctor.html"
                  id="dropdown03"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Doctors <i className="icofont-thin-down"></i>
                </Link>
                <ul className="dropdown-menu" aria-labelledby="dropdown03">
                  <li>
                    <Link className="dropdown-item"
                     to="/doctors"
                     >
                      Doctors
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" 
                    to="/appointment"
                    >
                      Appoinment
                    </Link>
                  </li>
                </ul>
              </li>


              

              {/* <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  // to="blog-sidebar.html"
                  id="dropdown05"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Blog <i className="icofont-thin-down"></i>
                </Link>
                <ul className="dropdown-menu" aria-labelledby="dropdown05">
                  <li>
                    <Link className="dropdown-item" href="blog-sidebar.html">
                      Blog with Sidebar
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" href="blog-single.html">
                      Blog Single
                    </Link>
                  </li>
                </ul>
              </li> */}
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
