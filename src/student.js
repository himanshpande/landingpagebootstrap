import React from "react";

function StudentAchievementSection() {
  const achievements = [
    {
      title: "Placed at Google",
      student: "Aman Verma",
      description: "Completed our Data Structures & Algorithms course.",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922688.png"
    },
    {
      title: "Top Performer Award",
      student: "Priya Joshi",
      description: "Ranked #1 in Full Stack Web Development Bootcamp.",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
    },
    {
      title: "Intern at Microsoft",
      student: "Rahul Sharma",
      description: "Excelled in our Machine Learning specialization.",
      img: "https://cdn-icons-png.flaticon.com/512/2922/2922506.png"
    }
  ];

  return (
    <div className="container mt-5 mb-5">
        <br></br>
        <hr></hr>
      <h2 className="text-center fw-bold mb-3">Student Achievements</h2>
      <p className="text-center text-muted mb-5">
        Our students are achieving their dreams—see their inspiring success stories.
      </p>

      <div className="row justify-content-center">
        {achievements.map((achievement, index) => (
          <div className="col-md-4 d-flex justify-content-center mb-4" key={index}>
            <div className="card shadow-sm border-0 p-3" style={{ width: "20rem" }}>
              <div className="text-center">
                <img
                  src={achievement.img}
                  alt={achievement.student}
                  className="rounded-circle mb-3"
                  style={{ width: "100px" }}
                />
              </div>

              <h5 className="text-center fw-bold">{achievement.title}</h5>
              <p className="text-center text-muted mb-1">
                <strong>{achievement.student}</strong>
              </p>
              <p className="text-center text-muted">{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentAchievementSection;
