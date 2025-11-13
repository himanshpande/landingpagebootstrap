import React from "react";

function BrowseCourses() {
  const courses = [
    {
      title: "Full Stack Web Development",
      level: "Beginner to Advanced",
      img: "https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
    },
    {
      title: "Data Science & Machine Learning",
      level: "Intermediate",
      img: "https://cdn-icons-png.flaticon.com/512/2721/2721291.png"
    },
    {
      title: "UI / UX Design",
      level: "Beginner",
      img: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
    },
    {
      title: "Android App Development",
      level: "Beginner to Advanced",
      img: "https://cdn-icons-png.flaticon.com/512/919/919853.png"
    },
    {
      title: "Cyber Security & Ethical Hacking",
      level: "Advanced",
      img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    },
    {
      title: "Artificial Intelligence",
      level: "Intermediate",
      img: "https://cdn-icons-png.flaticon.com/512/2907/2907253.png"
    },
    {
      title: "Cloud Computing (AWS / Azure)",
      level: "Beginner to Advanced",
      img: "https://cdn-icons-png.flaticon.com/512/4144/4144803.png"
    },
    {
      title: "Digital Marketing",
      level: "Beginner",
      img: "https://cdn-icons-png.flaticon.com/512/4143/4143703.png"
    }
  ];

  return (
    <div className="container mt-5 mb-5">
      <h2 className="fw-bold text-center">Browse Our Courses</h2>
      <p className="text-center text-muted mb-4">
        Choose from professional courses designed to help you grow.
      </p>

      <div className="row justify-content-center">
        {courses.map((course, index) => (
          <div className="col-md-3 col-sm-6 mb-4" key={index}>
            <div className="card shadow-sm border-0 rounded-3 h-100 p-3 text-center">
              
              <img 
                src={course.img} 
                alt={course.title} 
                style={{ width: "80px" }} 
                className="mx-auto mb-3"
              />

              <h5 className="fw-semibold">{course.title}</h5>
              <p className="text-muted">{course.level}</p>

              <button className="btn btn-primary mt-auto">
                View Course
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseCourses;
