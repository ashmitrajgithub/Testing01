import { useState } from "react";
import {useNavigate} from 'react-router-dom'


const Appointment = () => {
  const navigate = useNavigate();
  const [data,setData] = useState({dept:'',dr:'',date:'',time:'',name:'',phone:'',message:''})

  function onChangeHandler(e){
    const {name,value} = e.target;

    setData((prev)=>({
      ...prev,
      [name]:value

    }))
  }
  function handleFormSubmit(e){
    e.preventDefault();
    console.log(data);
    navigate('/appointment/111/success')
  }
  return (
    <>
      <section className="page-title bg-1">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block text-center">
                <span className="text-white">Book your Seat</span>
                <h1 className="text-capitalize mb-5 text-lg">Appointment</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section appoinment">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 ">
            <div className="appoinment-content">
              <img
                src="src\assets\about\img-3.jpg"
                alt=""
                className="img-fluid"
              />
              <div className="emergency">
                <h2 className="text-lg">
                  <i className="icofont-phone-circle text-lg"></i>+91-7080511125
                </h2>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-10 ">
            <div className="appoinment-wrap mt-5 mt-lg-0">
              <h2 className="mb-2 title-color">Book appoinment</h2>
              <p className="mb-4">
              Schedule your doctor's consultation today. Choose a convenient time and date to meet with a healthcare professional.
              </p>
              <form id="#" className="appoinment-form" onSubmit={handleFormSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="form-group">
                      <select
                        className="form-control"
                        id="exampleFormControlSelect1"
                        name="dept"
                        onChange={onChangeHandler}
                      >
                        <option>Choose Department</option>
                        <option>Software Design</option>
                        <option>Development cycle</option>
                        <option>Software Development</option>
                        <option>Maintenance</option>
                        <option>Process Query</option>
                        <option>Cost and Duration</option>
                        <option>Modal Delivery</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-group">
                      <select
                        className="form-control"
                        id="exampleFormControlSelect2"
                        name="dr"
                        onChange={onChangeHandler}
                      >
                        <option>Select Doctors</option>
                        <option>Software Design</option>
                        <option>Development cycle</option>
                        <option>Software Development</option>
                        <option>Maintenance</option>
                        <option>Process Query</option>
                        <option>Cost and Duration</option>
                        <option>Modal Delivery</option>
                      </select>
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="form-group">
                      <input
                        name="date"
                        id="date"
                        type="date"
                        className="form-control"
                        placeholder="dd/mm/yyyy"
                        onChange={onChangeHandler}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="form-group">
                      <input
                        name="time"
                        id="time"
                        type="text"
                        className="form-control"
                        placeholder="Time"
                        onChange={onChangeHandler}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-group">
                      <input
                        name="name"
                        id="name"
                        type="text"
                        className="form-control"
                        onChange={onChangeHandler}
                        placeholder="Full Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <div className="form-group">
                      <input
                      required
                        name="phone"
                        id="phone"
                        type="Number"
                        onChange={onChangeHandler}
                        className="form-control"
                        placeholder="Phone Number"
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group-2 mb-4">
                  <textarea
                    name="message"
                    onChange={onChangeHandler}
                    id="message"
                    className="form-control"
                    rows="6"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-main btn-round-full" >
                  Make Appoinment{" "}
                  <i className="icofont-simple-right ml-2  "></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Appointment;
