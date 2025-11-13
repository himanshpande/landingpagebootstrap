import React from "react";

function ViewProfile() {
  const profile = {
    name: "Dr. Anjali Sharma",
    role: "Senior Data Science Instructor",
    bio: "With over 10 years of experience in AI & Machine Learning, I have trained more than 5,000 students and helped many secure top industry roles.",
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
    experience: "10+ Years",
    students: "5000+",
    courses: ["Data Science", "Machine Learning", "Deep Learning"]
  };

  return (
    <div className="container mt-5 mb-5">

      {/* Profile Card */}
      <div className="card shadow border-0 p-4">
        <div className="row align-items-center">

          {/* Profile Image */}
          <div className="col-md-4 text-center">
            <img
              src={profile.img}
              alt={profile.name}
              className="rounded-circle border p-2"
              style={{ width: "180px" }}
            />
          </div>

          {/* Profile Info */}
          <div className="col-md-8">
            <h2 className="fw-bold">{profile.name}</h2>
            <h5 className="text-primary">{profile.role}</h5>

            <p className="text-muted mt-3" style={{ lineHeight: "1.7" }}>
              {profile.bio}
            </p>

            <div className="d-flex gap-4 mt-3">
              <div>
                <h6 className="fw-semibold">Experience</h6>
                <p className="text-muted">{profile.experience}</p>
              </div>

              <div>
                <h6 className="fw-semibold">Students Taught</h6>
                <p className="text-muted">{profile.students}</p>
              </div>
            </div>
          </div>
        </div>

        <hr />

        {/* Courses Section */}
        <div>
          <h5 className="fw-bold mb-3">Courses Offered</h5>
          <div className="d-flex flex-wrap gap-3">
            {profile.courses.map((course, index) => (
              <span
                key={index}
                className="badge bg-primary"
                style={{ padding: "10px 15px", fontSize: "14px" }}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewProfile;
