import { Link } from "react-router-dom";

const Section1 = () => {
  return (
    <section className="section about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4 col-sm-6">
            <div className="about-img">
              <img
                src="src\assets\labour-room.jpeg"
                alt="img1"
                className="img-fluid"
              />
              <img
                src="src\assets\ot.jpeg"
                alt="img2"
                className="img-fluid mt-4"
              />
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div className="about-img mt-4 mt-lg-0">
              <img
                src="src\assets\hospital.jpg"
                alt="img3"
                className="img-fluid"
              />
            </div>
          </div>
          <div className="col-lg-4">
            <div className="about-content pl-4 mt-4 mt-lg-0">
              <h2 className="title-color">
                Personal care <br />& healthy living
              </h2>
              <p className="mt-4 mb-5">
              Experience personalized care and holistic approaches to healthy living, tailored to your individual needs for optimal well-being and vitality.
              </p>

              <Link
                to="/services"
                className="btn btn-main-2 btn-round-full btn-icon"
              >
                Services<i className="icofont-simple-right ml-3"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section1;
