import { useEffect } from "react";

const Testimonals = () => {
  useEffect(()=>{
    if(window.$ && window.$.fn.slick){
      $('.testimonial-wrap-2').slick({
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: true,
        dots: true,
        arrows:false,
        autoplay: true,
        autoplaySpeed: 6000,
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow:2,
                slidesToScroll:2,
                infinite: true,
                dots: true
              }
            },
            {
              breakpoint: 900,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            },{
              breakpoint: 600,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            }
          
          ]
      });
    }

    // Cleanup to unslick the carousel on component unmount
		return () => {
		  if (window.$ && window.$.fn.slick) {
			$('.testimonial-wrap-2').slick('unslick');
		  }
		};

  },[])
  return (
    <section className="section testimonial-2 gray-bg">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center">
              <h2>Trusted by 5,000+ patients.</h2>
              <div className="divider mx-auto my-4"></div>
              <p>
              Providing compassionate care to over 5,000 patients, each experience is tailored to meet individual needs with utmost dedication.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12 testimonial-wrap-2">

            <div className="testimonial-block style-2  gray-bg">
              <i className="icofont-quote-right"></i>

              <div className="testimonial-thumb">
                <img
                  src="src\assets\team\test-thumb1.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>

              <div className="client-info">
                <h4>Amazing service!</h4>
                <span>John Partho</span>
                <p>
                The dedication and expertise of the staff were evident. I felt well-supported and confident in my care every step of the way.
                </p>
              </div>
            </div>

            <div className="testimonial-block style-2  gray-bg">
              <div className="testimonial-thumb">
                <img
                  src="src\assets\team\test-thumb2.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>

              <div className="client-info">
                <h4>Expert doctors!</h4>
                <span>Mullar Sarth</span>
                <p>
                  Exceptional care and attention. The staff went above and beyond to ensure my recovery was smooth and comfortable.
                </p>
              </div>

              <i className="icofont-quote-right"></i>
            </div>

            <div className="testimonial-block style-2  gray-bg">
              <div className="testimonial-thumb">
                <img
                  src="src\assets\team\test-thumb3.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>

              <div className="client-info">
                <h4>Good Support!</h4>
                <span>Kolis Mullar</span>
                <p>
                Highly skilled doctors and a compassionate team. They made my treatment experience worry-free and truly cared about my well-being.
                </p>
              </div>

              <i className="icofont-quote-right"></i>
            </div>

            <div className="testimonial-block style-2  gray-bg">
              <div className="testimonial-thumb">
                <img
                  src="src\assets\team\test-thumb4.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>

              <div className="client-info">
                <h4>Nice Environment!</h4>
                <span>Partho Sarothi</span>
                <p className="mt-4">
                From the warm welcome to the excellent care, every aspect of my visit exceeded expectations. Thank you for everything.
                </p>
              </div>
              <i className="icofont-quote-right"></i>
            </div>

            <div className="testimonial-block style-2  gray-bg">
              <div className="testimonial-thumb">
                <img
                  src="src\assets\team\test-thumb1.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>

              <div className="client-info">
                <h4>Modern Service!</h4>
                <span>Kolis Mullar</span>
                <p>
                Professional, attentive, and supportive. The team provided outstanding care and made me feel valued throughout my entire treatment.
                </p>
              </div>
              <i className="icofont-quote-right"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonals;
