import { useEffect, useState } from "react";
import "./App.css";

type Course = {
  courseName: string;
  day: string;
  time: string;
};

function App() {
  const [courseName, setCourseName] = useState("");
  const [day, setDay] = useState("Monday");
  const [time, setTime] = useState("");

  const [schedule, setSchedule] = useState<Course[]>([]);
  const [draft, setDraft] = useState<Course[]>([]);

  // Load draft on page load
  useEffect(() => {
    const saved = localStorage.getItem("draftSchedule");
    if (saved) {
      setDraft(JSON.parse(saved));
    }
  }, []);

  const addCourse = () => {
    if (courseName === "" || time === "") {
      alert("Please select a class and time.");
      return;
    }

    const alreadyAdded = schedule.some(
      (course) => course.courseName === courseName
    );

    if (alreadyAdded) {
      alert("Class already added.");
      return;
    }

    const newCourse: Course = {
      courseName,
      day,
      time,
    };

    setSchedule([...schedule, newCourse]);

    setCourseName("");
    setDay("Monday");
    setTime("");
  };

  const deleteCourse = (index: number) => {
    const updatedSchedule = schedule.filter((_, i) => i !== index);
    setSchedule(updatedSchedule);
  };

  const getSchedule = () => {
    if (schedule.length === 0) {
      alert("No classes in your schedule.");
      return;
    }

    alert(`You have ${schedule.length} classes in your schedule.`);
  };

  const saveDraft = () => {
    localStorage.setItem("draftSchedule", JSON.stringify(schedule));
    setDraft(schedule);
    alert("Schedule saved as draft!");
  };

  const clearDraft = () => {
    localStorage.removeItem("draftSchedule");
    setDraft([]);
    alert("Draft cleared!");
  };

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Schedule Builder
      </h1>

      <h2>Create Your Schedule for Fall 2026</h2>

      <div className="row">

        {/* LEFT SIDE - DRAFT (NEW BUT MINIMAL CHANGE) */}
        <div className="col-md-3">
          <div className="card p-3 shadow-sm mb-4">
            <h5>Saved Draft</h5>

            {draft.length === 0 ? (
              <p className="text-muted">No draft saved.</p>
            ) : (
              draft.map((course, index) => (
                <div key={index} className="border p-2 mb-2 rounded">
                  <strong>{course.courseName}</strong>
                  <br />
                  {course.day} - {course.time}
                </div>
              ))
            )}

            <button
              className="btn btn-danger btn-sm mt-2"
              onClick={clearDraft}
            >
              Clear Draft
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - YOUR ORIGINAL APP */}
        <div className="col-md-9">

          <div className="card p-4 shadow-sm mb-4">
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">
                  Select Course
                </label>

                <select
                  className="form-select"
                  value={courseName}
                  onChange={(e) =>
                    setCourseName(e.target.value)
                  }
                >
                  <option value="">
                    Choose a Course
                  </option>

                  <option>Calculus I</option>
                  <option>Calculus II</option>
                  <option>Introduction to HTML</option>
                  <option>Networking Security Fundamentals</option>
                  <option>Database Fundamentals</option>
                  <option>Programming Fundamentals</option>
                  <option>English Literature</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  Day
                </label>

                <select
                  className="form-select"
                  value={day}
                  onChange={(e) =>
                    setDay(e.target.value)
                  }
                >
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">
                  Time
                </label>

                <select
                  className="form-select"
                  value={time}
                  onChange={(e) =>
                    setTime(e.target.value)
                  }
                >
                  <option value="">
                    Choose a Time
                  </option>

                  <option>10:00 AM - 11:40 AM</option>
                  <option>12:00 PM - 1:40 PM</option>
                  <option>3:00 PM - 4:10 PM</option>
                  <option>5:00 PM - 5:50 PM</option>
                </select>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                  className="btn btn-primary w-100"
                  onClick={addCourse}
                >
                  Add Class
                </button>
              </div>

            </div>
          </div>

          {/* BUTTONS (UNCHANGED + KEEP GET SCHEDULE) */}
          <div className="d-flex gap-2 mb-3">

            <button
              className="btn btn-success"
              onClick={getSchedule}
            >
              Get Schedule
            </button>

            <button
              className="btn btn-warning"
              onClick={saveDraft}
            >
              Save Draft
            </button>

          </div>

          <h3 className="mb-3">My Schedule</h3>

          {schedule.length === 0 ? (
            <div className="alert alert-secondary">
              No classes added.
            </div>
          ) : (
            <div className="row">
              {schedule.map((course, index) => (
                <div
                  className="col-md-4 mb-3"
                  key={index}
                >
                  <div className="card shadow-sm">
                    <div className="card-body">

                      <h5 className="card-title">
                        {course.courseName}
                      </h5>

                      <p className="card-text">
                        <strong>Day:</strong>{" "}
                        {course.day}
                      </p>

                      <p className="card-text">
                        <strong>Time:</strong>{" "}
                        {course.time}
                      </p>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteCourse(index)
                        }
                      >
                        Delete
                      </button>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;