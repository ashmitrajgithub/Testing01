import { useEffect } from "react";
import { Link } from "react-router-dom";

const About = () => {
  useEffect(() => {
    if (window.$ && window.$.fn.slick) {
      $(".testimonial-wrap").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
        arrows: false,
        autoplay: true,
        vertical: true,
        verticalSwiping: true,
        autoplaySpeed: 6000,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              infinite: true,
              dots: true,
            },
          },
          {
            breakpoint: 900,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      });
    }

    // Cleanup to unslick the carousel on component unmount
    return () => {
      if (window.$ && window.$.fn.slick) {
        $(".testimonial-wrap").slick("unslick");
      }
    };
  }, []);
  return (
    <>
      <section className="page-title bg-1">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block text-center">
                <span className="text-white">About Us</span>
                <h1 className="text-capitalize mb-5 text-lg">About Us</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section d-flex flex-wrap">
        <div className="col-lg-6 col-md-12 px-5 mb-5">
          <h6>
            Welcome to MAA AHILYA BAI HOSPITAL, where compassionate care meets
            cutting-edge medical expertise. Founded on the principles of empathy
            and excellence, we are dedicated to providing exceptional healthcare
            to our community.
          </h6>

          <div className="mt-4">
            <h6>Our Mission</h6>
            <p>
              At MAA AHILYA BAI HOSPITAL, our mission is to improve the health
              and well-being of every patient we serve. We strive to deliver
              personalized care through a team of highly skilled professionals
              who are committed to making a positive impact on your life.
            </p>
          </div>

          <div className="mt-4">
            <h6>Our Values</h6>
            <ul>
              <li>
                <b>Compassion:</b> We understand the emotional and physical
                challenges of our patients and their families. Our approach is
                centered on empathy and support.
              </li>
              <li>
                <b>Excellence:</b> We are committed to the highest standards of
                medical practice, utilizing the latest technologies and
                treatments to ensure the best outcomes.
              </li>
              <li>
                <b>Integrity:</b> We uphold transparency and honesty in all our
                interactions, ensuring trust and respect in every aspect of our
                care.
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <h6>Our Facilities</h6>
            <p>
              Equipped with state-of-the-art technology and modern amenities,
              our facilities are designed to offer a comfortable and healing
              environment. From advanced diagnostic tools to innovative
              treatment options, we ensure you receive the highest quality care.
            </p>
          </div>

          <div className="mt-4">
            <h6>Community Focus</h6>
            <p>
              We are deeply committed to the communities we serve. Through
              various outreach programs and partnerships, we aim to enhance
              public health and support local wellness initiatives.
            </p>

            <p>
              <b>
                Thank you for choosing MAA AHILYA BAI HOSPITAL. We look forward
                to partnering with you on your path to better health.
              </b>
            </p>
          </div>
        </div>

        <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center">
          <img
            src="src/assets/hospital.JPG"
            alt="Hospital"
            className="img-fluid"
          />
        </div>
      </section>

      <section className="section team">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="section-title text-center">
                <h2 className="mb-4">Our Team</h2>
                <div className="divider mx-auto my-4"></div>
                <p>
                  Our skilled team of doctors, nurses, and specialists is
                  dedicated to providing personalized care and support
                  throughout your healthcare journey.
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team-block mb-5 mb-lg-0">
                <img
                  src="src\assets\team\1.jpg"
                  alt=""
                  className="img-fluid w-100"
                />

                <div className="content">
                  <h4 className="mt-4 mb-0">
                    <Link to="/doctors/1">John Marshal</Link>
                  </h4>
                  <p>Internist, Emergency Physician</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team-block mb-5 mb-lg-0">
                <img
                  src="src\assets\team\2.jpg"
                  alt=""
                  className="img-fluid w-100"
                />

                <div className="content">
                  <h4 className="mt-4 mb-0">
                    <Link to="/doctors/2">Marshal Root</Link>
                  </h4>
                  <p>Surgeon, Сardiologist</p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team-block mb-5 mb-lg-0">
                <img
                  src="src\assets\team\3.jpg"
                  alt=""
                  className="img-fluid w-100"
                />

                <div className="content">
                  <h4 className="mt-4 mb-0">
                    <Link to="/doctors/3">Siamon john</Link>
                  </h4>
                  <p>Internist, General Practitioner</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="team-block">
                <img
                  src="src\assets\team\4.jpg"
                  alt=""
                  className="img-fluid w-100"
                />

                <div className="content">
                  <h4 className="mt-4 mb-0">
                    <Link to="/doctors/4">Rishat Ahmed</Link>
                  </h4>
                  <p>Orthopedic Surgeon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonial">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 offset-lg-6">
              <div className="section-title">
                <h2 className="mb-4">What they say about us</h2>
                <div className="divider  my-4"></div>
              </div>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6 testimonial-wrap offset-lg-6">
              <div className="testimonial-block">
                <div className="client-info ">
                  <h4>Amazing service!</h4>
                  <span>John Partho</span>
                </div>
                <p>
                The level of care at this hospital is exceptional. Every staff member was attentive and supportive, making my experience comfortable and reassuring throughout.
                </p>
                <i className="icofont-quote-right"></i>
              </div>

              <div className="testimonial-block">
                <div className="client-info">
                  <h4>Expert doctors!</h4>
                  <span>Mullar Sarth</span>
                </div>
                <p>
                I was deeply impressed by the professionalism and kindness of the entire team. They made sure I felt supported and well-informed throughout my entire stay.
                </p>
                <i className="icofont-quote-right"></i>
              </div>

              <div className="testimonial-block">
                <div className="client-info">
                  <h4>Good Support!</h4>
                  <span>Kolis Mullar</span>
                </div>
                <p>
                The quality of care I received was outstanding. From the moment I arrived, I felt valued and well cared for by everyone involved in my treatment.
                </p>
                <i className="icofont-quote-right"></i>
              </div>

              <div className="testimonial-block">
                <div className="client-info">
                  <h4>Nice Environment!</h4>
                  <span>Partho Sarothi</span>
                </div>
                <p>
                My treatment was handled with exceptional care and expertise. The staff went above and beyond to ensure my comfort and recovery was as smooth as possible.
                </p>
                <i className="icofont-quote-right"></i>
              </div>

              <div className="testimonial-block">
                <div className="client-info">
                  <h4>Modern Service!</h4>
                  <span>Kolis Mullar</span>
                </div>
                <p>
                The hospital’s team of professionals provided excellent care with genuine compassion. They were dedicated to addressing all my concerns and making me feel at ease.
                </p>
                <i className="icofont-quote-right"></i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
