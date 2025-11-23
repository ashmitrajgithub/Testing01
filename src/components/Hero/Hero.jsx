import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <section className="banner">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 col-xl-7">
              <div className="block">
                <div className="divider mb-3"></div>
                <span className="text-uppercase text-sm letter-spacing " style={{color:'#222'}}>
                Trusted care for a healthier, happier life.
                </span>
                <h1 className="mb-3 mt-3">Exceptional care, always trusted.</h1>

                <p className="mb-4 pr-5" style={{color:'#222'}}>
                Exceptional care for every stage of life, from advanced diagnostics to personalized treatments, ensuring your health and well-being.
                </p>
                <div className="btn-container ">
                  <Link
                    to="/appointment"
                    // target="_blank"
                    className="btn btn-main-2 btn-icon btn-round-full"
                  >
                    Make appoinment{" "}
                    <i className="icofont-simple-right ml-2  "></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="features">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="feature-block d-lg-flex">
                <div className="feature-item mb-5 mb-lg-0">
                  <div className="feature-icon mb-4">
                    <i className="icofont-surgeon-alt"></i>
                  </div>
                  <span>24 Hours Service</span>
                  <h4 className="mb-3">Online Appoinment</h4>
                  <p className="mb-4">
                  Schedule an appointment for personalized, expert care and timely treatment tailored to your health needs.
                  </p>
                  <Link
                    to="/appointment"
                    className="btn btn-main btn-round-full"
                  >
                    Make a appoinment
                  </Link>
                </div>

                <div className="feature-item mb-5 mb-lg-0">
                  <div className="feature-icon mb-4">
                    <i className="icofont-ui-clock"></i>
                  </div>
                  <span>Timing schedule</span>
                  <h4 className="mb-3">Working Hours</h4>
                  <ul className="w-hours list-unstyled">
                    <li className="d-flex justify-content-between">
                      Sun - Wed : <span>8:00 - 17:00</span>
                    </li>
                    <li className="d-flex justify-content-between">
                      Thu - Fri : <span>9:00 - 17:00</span>
                    </li>
                    <li className="d-flex justify-content-between">
                      Sat - sun : <span>10:00 - 17:00</span>
                    </li>
                  </ul>
                </div>

                <div className="feature-item mb-5 mb-lg-0">
                  <div className="feature-icon mb-4">
                    <i className="icofont-support"></i>
                  </div>
                  <span>Emegency Cases</span>
                  <h4 className="mb-3">+91-7080511125</h4>
                  <p>
                  Available 24/7, our emergency services provide rapid, expert care for urgent medical situations to ensure your safety and well-being.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
