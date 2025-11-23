import { Link } from "react-router-dom";

const Doctors = () => {
  return (
    <>
      <section className="page-title bg-1">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block text-center">
                <span className="text-white">All Doctors</span>
                <h1 className="text-capitalize mb-5 text-lg">
                  Specalized doctors
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* portfolio */}
      <section className="section doctors">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 text-center">
              <div className="section-title">
                <h2>Doctors</h2>
                <div className="divider mx-auto my-4"></div>
                <p>
                Meet our highly skilled doctors who bring expertise and compassionate care across all specialties to ensure your well-being.
                </p>
              </div>
            </div>
          </div>

          <div className="row shuffle-wrapper portfolio-gallery">
            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\1.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/1">Thomas Henry</Link>
                  </h4>
                  <p>Cardiology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\2.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/2">Harrision Samuel</Link>
                  </h4>
                  <p>Radiology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\3.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/3">Alexandar James</Link>
                  </h4>
                  <p>Dental</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4 "
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\4.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/4">Edward john</Link>
                  </h4>
                  <p>Pediatry</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\3.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/5">Thomas Henry</Link>
                  </h4>
                  <p>Neurology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
          
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\3.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/6">Henry samuel</Link>
                  </h4>
                  <p>Palmology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\1.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/7">Thomas alexandar</Link>
                  </h4>
                  <p>Cardiology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\3.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/8">HarissonThomas </Link>
                  </h4>
                  <p>Traumatology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4 illustration"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\4.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/9">Jonas Thomson</Link>
                  </h4>
                  <p>Cardiology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\3.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/10">Henry Forth</Link>
                  </h4>
                  <p>hematology</p>
                </div>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6 col-md-6 mb-4 illustration"
              
            >
              <div className="position-relative doctor-inner-box">
                <div className="doctor-profile">
                  <div className="doctor-img">
                    <img
                      src="src\assets\team\4.jpg"
                      alt="doctor-image"
                      className="img-fluid w-100"
                    />
                  </div>
                </div>
                <div className="content mt-3">
                  <h4 className="mb-0">
                    <Link to="/doctors/11">Thomas Henry</Link>
                  </h4>
                  <p>Dental</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* portfolio */}
      <section className="section cta-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="cta-content">
                <div className="divider mb-4"></div>
                <h2 className="mb-5 text-lg">
                  We are pleased to offer you the{" "}
                  <span className="title-color">
                    chance to have the healthy
                  </span>
                </h2>
                <Link
                  to="/appointment"
                  className="btn btn-main-2 btn-round-full"
                >
                  Get appoinment<i className="icofont-simple-right  ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Doctors;
