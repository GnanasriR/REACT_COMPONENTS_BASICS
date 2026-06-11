import React from 'react'
import wiproLogo from '../assets/wipro-logo.png';
const employeeData = {
  name: "VISHWA",
  employeeId: "WIPRO7839A2",
  department: "Global IT Infrastructure",
  email: "ktvishwa06.wipro@wipro.com",
  phone: "7418399792",
};

const projects = [
  "Advanced Threat Protection (Wipro Security Operations)",
  "Legacy Mainframe Optimization (Financial Services Client)",
  "AI/ML for Predictive Maintenance (Industrial Client)",
  "Data Privacy Compliance Audit",
];

const notices = [
  { id: 1, type: "warning", text: "Product Strategy Call @ 11:30 AM!" },
];

 function WiproDashboard() {
  return (
    <div className="page">
      <div className="dashboard">

        <h1 className="dashboard-title">
          Good Morning!<br />
          Welcome to your<br />
          Wipro Dashboard.
        </h1>

        <div className="card">
          <h2 className="card-heading">Employee Profile</h2>
          <p className="card-field">Name: {employeeData.name}</p>
          <p className="card-field">Employee ID: {employeeData.employeeId}</p>
          <p className="card-field">Department: {employeeData.department}</p>
        </div>

        <div className="card">
          <h2 className="card-heading">Current Projects</h2>
          <ul className="project-list">
            {projects.map((project, index) => (
              <li key={index}>{project}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2 className="card-heading">Team Notices</h2>
          {notices.map((notice) => (
            <div key={notice.id} className={`notice notice--${notice.type}`}>
              <span className="notice-icon">⚠️</span>
              <span>{notice.text}</span>
            </div>
          ))}
        </div>

        <div className="footer">
  <div className="footer-text">
    <span>Contact: {employeeData.email} | {employeeData.phone}</span>
    <span>WIPRO TECHNOLOGY | Wipro Ltd. Global Operations</span>
  </div>
<img
  src={wiproLogo}
  alt="Wipro Logo"
  className="wipro-logo"
/></div>

      </div>
    </div>
  );
}
export default WiproDashboard