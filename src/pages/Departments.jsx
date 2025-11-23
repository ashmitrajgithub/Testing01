import { Link } from "react-router-dom";
import categoriesData from '../data/category.json'

const Departments = () => {
  console.log(categoriesData.categories)
  return (
    <>
      <section className="page-title bg-1">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block text-center">
                <span className="text-white">Our Services</span>
                <h1 className="text-capitalize mb-5 text-lg">
                  What We Offer
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-2">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7 text-center">
              <div className="section-title">
                <h2>Award winning patient care</h2>
                <div className="divider mx-auto my-4"></div>
                <p>
                  Lets know moreel necessitatibus dolor asperiores illum
                  possimus sint voluptates incidunt molestias nostrum
                  laudantium. Maiores porro cumque quaerat.
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            { categoriesData.categories.map((cat)=>
             ( <div className="col-lg-4 col-md-6" key={cat._id}>
              <div className="department-block mb-5">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="img-fluid w-100"
                />
                <div className="content">
                  <h4 className="mt-4 mb-2 title-color">{cat.name}</h4>
                  <p className="mb-4">
                    {cat.summary}
                  </p>
                  <Link to={`/depts/${cat._id}`} className="read-more">
                    Learn More <i className="icofont-simple-right ml-2"></i>
                  </Link>
                </div>
              </div>
            </div>)
            )}

          </div>
        </div>
      </section>
    </>
  );
};

export default Departments;
