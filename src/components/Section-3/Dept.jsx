import { Link } from 'react-router-dom'
import categoriesData from '../../data/category.json'
const Dept = () => {
  return (
    <section className="section service gray-bg">
	<div className="container">
		<div className="row justify-content-center">
			<div className="col-lg-7 text-center">
				<div className="section-title">
					<h2>Top-Rated Care for Your Health</h2>
					<div className="divider mx-auto my-4"></div>
					<p>Experience top-rated care with our dedicated team, offering exceptional treatment and personalized attention to ensure your optimal health and well-being.</p>
				</div>
			</div>
		</div>

		<div className="row">
			{categoriesData.categories.length>0 && categoriesData.categories.map((cat)=>(
				<Link to={`/depts/${cat._id}`} className="col-lg-4 col-md-6 col-sm-6" key={cat._id}>
				<div className="service-item mb-4">
					<div className="icon d-flex align-items-center">
						<i className={`${cat.icon} text-lg`}></i>
						<h4 className="mt-3 mb-3">{cat.name}</h4>
					</div>

					<div className="content">
						<p className="mb-4">{cat.summary}</p>
					</div>
				</div>
			</Link>
			))}
			

		</div>
	</div>
</section>
  )
}

export default Dept