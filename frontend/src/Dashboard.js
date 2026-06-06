import React, { useState } from "react";
import axios from "axios";

function Dashboard({ setIsLoggedIn }) {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [studentName, setStudentName] = useState("");
  const [status, setStatus] = useState("Present");
  const [records, setRecords] = useState([]);
  const [report, setReport] = useState("");

  const headers = {
    authorization: token
  };

  const markAttendance = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/attendance/mark",
      {
        studentName,
        date: new Date().toLocaleDateString(),
        status
      },
      { headers }
    );

    alert(res.data.message);
    setStudentName("");
  };

  const viewAttendance = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/attendance/view",
      { headers }
    );

    setRecords(res.data);
  };

  const verifyIntegrity = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/attendance/verify",
      { headers }
    );

    setRecords(res.data);
  };

  const generateReport = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/report/generate",
      { headers }
    );

    setReport(res.data.encryptedReport);
  };

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  return (
    <div className="dashboard">
      <button onClick={logout}>Logout</button>

      <h2>Welcome</h2>
      <p>Role: {role}</p>

      {(role === "Faculty" || role === "Admin") && (
        <div className="box green">
          <h3>1. Record Attendance</h3>

          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Present</option>
            <option>Absent</option>
          </select>

          <button onClick={markAttendance}>Secure & Hash</button>
        </div>
      )}

      <div className="box orange">
        <h3>2. Attendance Records</h3>

        <button onClick={viewAttendance}>View Attendance</button>

        {role === "Admin" && (
          <button onClick={verifyIntegrity}>Verify Database Integrity</button>
        )}

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Date</th>
              <th>Status</th>
              <th>Security Status</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr key={record._id}>
                <td>{record.studentName}</td>
                <td>{record.date}</td>
                <td>{record.status}</td>
                <td>
                  {record.securityStatus ? record.securityStatus : "Stored"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {role === "Admin" && (
        <div className="box purple">
          <h3>3. RSA Confidentiality</h3>

          <button onClick={generateReport}>
            Generate RSA-2048 Encrypted Report
          </button>

          <textarea
            value={report}
            readOnly
            placeholder="Encrypted report will appear here"
          />
        </div>
      )}
    </div>
  );
}

export default Dashboard;