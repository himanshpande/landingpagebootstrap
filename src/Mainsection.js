import React from "react";
import { useNavigate } from "react-router-dom";

function MainSection() {
  const navigate = useNavigate(); // ✅ FIXED

  const handleCourses = () => {
    navigate("/courses"); // ✅ FIXED
  };

  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        {/* LEFT SIDE – Text Content */}
        <div className="col-md-6">
          <h1 className="fw-bold display-5">
            Upgrade Your Skills With  
            <span className="text-primary"> Online Learning</span>
          </h1>

          <p className="lead mt-3">
            Explore our expertly curated courses across various domains.  
            Start learning today and unlock new career opportunities.
          </p>

          <button className="btn btn-primary btn-lg mt-3" onClick={handleCourses}>
            Browse Courses
          </button>

          <button className="btn btn-outline-primary btn-lg mt-3 ms-3">
            Join for Free
          </button>
        </div>

        {/* RIGHT SIDE – Educational Illustration */}
        <div className="col-md-6 text-center">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/online-education-3455013-2910500.png"
            alt="Education Illustration"
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

      </div>
    </div>
  );
}

export default MainSection;
