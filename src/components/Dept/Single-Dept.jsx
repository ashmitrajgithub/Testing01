import { Link,useParams } from "react-router-dom";
import allCategory from '../../data/categorySingle.json'
import { useEffect, useState } from "react";

const SingleDept = () => {
  const {id} = useParams();
  const [category,setCategory] = useState(null);

  useEffect(()=>{
    const selectedCatObj = allCategory.categories.find((cat)=>cat._id*1===id*1);

    setCategory(selectedCatObj)

  },[id])




  return (
    <>
      <section className="page-title bg-1">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block text-center">
                <span className="text-white">Department Details</span>
                <h1 className="text-capitalize mb-5 text-lg">
                  Single Department
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section department-single">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="department-img">
                <img
                  src="src\assets\service\bg-1.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
          </div>

          {category && <div className="row">
            <div className="col-lg-8">
              <div className="department-content mt-5">
                <h3 className="text-md">{category.name}</h3>
                <div className="divider my-4"></div>
                <p className="lead">
                  {category.summary}
                </p>
                <p>
                {category.para}
                </p>

                <h3 className="mt-5 mb-4">Services features</h3>
                <div className="divider my-4"></div>
                <ul className="list-unstyled department-service">
                 {category.features.map((f,i)=>(
                  <li key={i}>
                    <i className="icofont-check mr-2">{f}</i>
                  </li>
                 )) }

                </ul>

                <Link
                  to="/appointment"
                  className="btn btn-main-2 btn-round-full"
                >
                  Make an Appoinment
                  <i className="icofont-simple-right ml-2  "></i>
                </Link>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="sidebar-widget schedule-widget mt-5">
                <h5 className="mb-4">Time Schedule</h5>

                <ul className="list-unstyled">
                  <li className="d-flex justify-content-between align-items-center">
                    <a href="#">Monday - Friday</a>
                    <span>9:00 - 17:00</span>
                  </li>
                  <li className="d-flex justify-content-between align-items-center">
                    <a href="#">Saturday</a>
                    <span>9:00 - 16:00</span>
                  </li>
                  <li className="d-flex justify-content-between align-items-center">
                    <a href="#">Sunday</a>
                    <span>Closed</span>
                  </li>
                </ul>

                <div className="sidebar-contatct-info mt-4">
                  <p className="mb-0">Need Urgent Help?</p>
                  <h3>+91-7080511125</h3>
                </div>
              </div>
            </div>
          </div>}
        </div>
      </section>
    </>
  );
};

export default SingleDept;
