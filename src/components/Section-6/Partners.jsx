import { useEffect } from "react";

const Partners = () => {
	useEffect(() => {
		// Ensure that jQuery and Slick are available globally
		if (window.$ && window.$.fn.slick) {
		  $('.clients-logo').slick({
			infinite: true,
			arrows: false,
			autoplay: true,
			slidesToShow: 6,
			slidesToScroll: 6,
			autoplaySpeed: 6000,
			responsive: [
			  {
				breakpoint: 1024,
				settings: {
				  slidesToShow: 6,
				  slidesToScroll: 6,
				  infinite: true,
				  dots: true,
				},
			  },
			  {
				breakpoint: 900,
				settings: {
				  slidesToShow: 4,
				  slidesToScroll: 4,
				},
			  },
			  {
				breakpoint: 600,
				settings: {
				  slidesToShow: 4,
				  slidesToScroll: 4,
				},
			  },
			  {
				breakpoint: 480,
				settings: {
				  slidesToShow: 2,
				  slidesToScroll: 2,
				},
			  },
			],
		  });
		}
	
		// Cleanup to unslick the carousel on component unmount
		return () => {
		  if (window.$ && window.$.fn.slick) {
			$('.clients-logo').slick('unslick');
		  }
		};
	  }, []);
  return (
    <section className="section clients">
	<div className="container">
		<div className="row justify-content-center">
			<div className="col-lg-7">
				<div className="section-title text-center">
					<h2>Partners who support us</h2>
					<div className="divider mx-auto my-4"></div>
					<p>Lets know moreel necessitatibus dolor asperiores illum possimus sint voluptates incidunt molestias nostrum laudantium. Maiores porro cumque quaerat.</p>
				</div>
			</div>
		</div>
	</div>

	<div className="container">
		<div className="row clients-logo">
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\1.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\2.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\3.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\4.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\5.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\6.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\4.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\3.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\1.png" alt="" className="img-fluid"/>
				</div>
			</div>
			<div className="col-lg-2">
				<div className="client-thumb">
					<img src="src\assets\about\2.png" alt="" className="img-fluid"/>
				</div>
			</div>
		</div>
	</div>
</section>
  )
}

export default Partners