
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [students, setStudents] = useState([]);
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Load students and internships from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        const [studentRes, internshipRes] = await Promise.all([
          fetch(`${API}/students`),
          fetch(`${API}/internships`)
        ]);

        if (!studentRes.ok || !internshipRes.ok) {
          throw new Error("Unable to load project data.");
        }

        const studentData = await studentRes.json();
        const internshipData = await internshipRes.json();

        setStudents(studentData);
        setInternships(internshipData);

        if (studentData.length > 0) {
          setStudentId(studentData[0]._id);
        }
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Load applications when a student is selected
  useEffect(() => {
    if (!studentId) {
      setApplications([]);
      return;
    }

    const loadApplications = async () => {
      try {
        const response = await fetch(
          `${API}/applications/student/${studentId}`
        );

        if (!response.ok) {
          throw new Error("Unable to load applications.");
        }

        const data = await response.json();
        setApplications(data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadApplications();
  }, [studentId]);

  // Check eligibility before submitting an application
  const handleApply = async (internshipId) => {
    if (!studentId) {
      setMessage("Please select a student first.");
      return;
    }

    try {
      setMessage("Checking eligibility...");

      const eligibilityRes = await fetch(
        `${API}/internships/eligibility/${studentId}/${internshipId}`
      );

      const eligibilityData = await eligibilityRes.json();

      if (!eligibilityRes.ok) {
        throw new Error("Unable to check eligibility.");
      }

      if (eligibilityData.eligibility !== "Eligible") {
        setMessage("You are not eligible for this internship.");
        return;
      }

      const response = await fetch(`${API}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          student: studentId,
          internship: internshipId,
          notes: "Applied through LaunchPad"
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Application failed.");
      }

      setMessage("Application submitted successfully!");

      const updatedResponse = await fetch(
        `${API}/applications/student/${studentId}`
      );

      if (updatedResponse.ok) {
        setApplications(await updatedResponse.json());
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Update application status
  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const response = await fetch(
        `${API}/applications/${applicationId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status: newStatus })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed.");
      }

      setApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status: newStatus }
            : application
        )
      );

      setMessage("Application status updated successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredInternships = internships.filter((internship) =>
    `${internship.companyName} ${internship.role} ${internship.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const appliedIds = applications.map((app) => app.internship?._id);

  if (loading) {
    return <div className="loading">Loading LaunchPad...</div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Launch<span>Pad</span></h2>
        <p className="sidebar-label">STUDENT PORTAL</p>

        <nav>
          <a className="nav-link active" href="#dashboard">Dashboard</a>
          <a className="nav-link" href="#internships">Internships</a>
          <a className="nav-link" href="#applications">My Applications</a>
        </nav>

        <div className="sidebar-footer">
          <p>Career starts here.</p>
          <small>LaunchPad Student Portal</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">STUDENT WORKSPACE</p>
            <h2>Dashboard</h2>
          </div>

          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="student-select"
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.name}
              </option>
            ))}
          </select>
        </header>

        <section className="welcome-section" id="dashboard">
          <div>
            <p className="eyebrow">YOUR CAREER JOURNEY</p>
            <h1>Welcome to LaunchPad!</h1>
            <p>
              Discover opportunities, check your eligibility and
              keep track of your internship applications.
            </p>
          </div>
          <div className="welcome-icon">LP</div>
        </section>

        {message && (
          <div className="message">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Internships</p>
            <h2>{internships.length}</h2>
            <span>Opportunities listed</span>
          </div>

          <div className="stat-card">
            <p>My Applications</p>
            <h2>{applications.length}</h2>
            <span>Applications submitted</span>
          </div>

          <div className="stat-card">
            <p>In Progress</p>
            <h2>
              {applications.filter(
                (app) => ["Applied", "Test", "Interview"].includes(app.status)
              ).length}
            </h2>
            <span>Active applications</span>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>
              {applications.filter((app) => app.status === "Selected").length}
            </h2>
            <span>Successful applications</span>
          </div>
        </section>

        <section className="content-section" id="internships">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE OPPORTUNITIES</p>
              <h2>Available Internships</h2>
            </div>

            <input
              type="text"
              placeholder="Search company, role or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="internship-grid">
            {filteredInternships.map((internship) => (
              <article className="internship-card" key={internship._id}>
                <div className="company-row">
                  <div className="company-icon">
                    {internship.companyName?.charAt(0)}
                  </div>
                  <span className="work-mode">{internship.workMode}</span>
                </div>

                <h3>{internship.role}</h3>
                <p className="company-name">{internship.companyName}</p>

                <div className="internship-details">
                  <span>📍 {internship.location}</span>
                  <span>₹{internship.stipend || 0} / month</span>
                  <span>Duration: {internship.duration}</span>
                  <span>Minimum CGPA: {internship.minCGPA}</span>
                </div>

                <p className="deadline">
                  Deadline:{" "}
                  {new Date(internship.deadline).toLocaleDateString("en-IN")}
                </p>

                <button
                  className="apply-button"
                  disabled={!studentId || appliedIds.includes(internship._id)}
                  onClick={() => handleApply(internship._id)}
                >
                  {appliedIds.includes(internship._id)
                    ? "Already Applied"
                    : "Check & Apply"}
                </button>
              </article>
            ))}
          </div>

          {filteredInternships.length === 0 && (
            <p className="empty-state">No matching internships found.</p>
          )}
        </section>

        <section className="content-section" id="applications">
          <div className="section-heading">
            <div>
              <p className="eyebrow">APPLICATION TRACKER</p>
              <h2>My Applications</h2>
            </div>
          </div>

          <div className="application-list">
            {applications.map((application) => (
              <div className="application-row" key={application._id}>
                <div>
                  <h3>{application.internship?.role || "Internship"}</h3>
                  <p>{application.internship?.companyName || "Company"}</p>
                </div>
                
<select
  className={`status ${application.status.toLowerCase()}`}
  value={application.status}
  onChange={(e) =>
    handleStatusChange(application._id, e.target.value)
  }
>
  <option value="Applied">Applied</option>
  <option value="Test">Test</option>
  <option value="Interview">Interview</option>
  <option value="Selected">Selected</option>
  <option value="Rejected">Rejected</option>
</select>

              </div>
            ))}

            {applications.length === 0 && (
              <p className="empty-state">
                No applications yet. Explore internships to get started.
              </p>
            )}
          </div>
        </section>

        <footer className="footer">
          LaunchPad © 2026 · Smart Internship & Placement Assistance
        </footer>
      </main>
    </div>
  );
}

export default App;
