import React from "react";
import { useNavigate } from "react-router-dom";

function TeacherSection() {
  const navigate = useNavigate();
  const hanleprofile=()=>{
    navigate("/teacherprofile");
  }
  const teachers = [
    {
      name: "Dr. Anjali Sharma",
      subject: "Data Science Expert",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
    },
    {
      name: "Prof. Rohan Mehta",
      subject: "Full Stack Developer",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922518.png"
    },
    {
      name: "Sneha Kulkarni",
      subject: "UI/UX Designer",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922561.png"
    }
  ];

  return (
    <div className="container mt-5 mb-5">
        <br></br>
        <br></br>
        <hr></hr>
      <h2 className="text-center fw-bold mb-4">Our Expert Teachers</h2>
      <p className="text-center text-muted mb-5">
        Learn from the industry's best mentors and become job-ready.
      </p>

      <div className="row justify-content-center">
        {teachers.map((teacher, index) => (
          <div className="col-md-4 d-flex justify-content-center mb-4" key={index}>
            <div className="card shadow border-0" style={{ width: "18rem" }}>
              <img
                src={teacher.img}
                className="card-img-top p-3 rounded-circle"
                alt={teacher.name}
              />
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">{teacher.name}</h5>
                <p className="card-text text-muted">{teacher.subject}</p>
                <button className="btn btn-primary btn-sm" onClick={hanleprofile}>View Profile</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeacherSection;
