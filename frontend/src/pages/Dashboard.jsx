import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/students?page=1&limit=100"
    );
    setStudents(res.data.students || []);
  };

  const total = students.length;

  const active = students.filter(
    (s) => s.progress_status !== "Completed"
  ).length;

  const completed = students.filter(
    (s) => s.progress_status === "Completed"
  ).length;

  const avg =
    students.reduce((a, b) => a + Number(b.performance_score || 0), 0) /
    (students.length || 1);

  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1>Dashboard Overview</h1>
          <p>Student Analytics & Performance Monitoring</p>
        </div>

        {/* CARDS */}
        <div style={styles.grid}>
          <div style={{ ...styles.card, borderLeft: "6px solid #2563eb" }}>
            <h4>Total Students</h4>
            <h2>{total}</h2>
          </div>

          <div style={{ ...styles.card, borderLeft: "6px solid #f59e0b" }}>
            <h4>Active Students</h4>
            <h2>{active}</h2>
          </div>

          <div style={{ ...styles.card, borderLeft: "6px solid #10b981" }}>
            <h4>Completed</h4>
            <h2>{completed}</h2>
          </div>

          <div style={{ ...styles.card, borderLeft: "6px solid #8b5cf6" }}>
            <h4>Avg Performance</h4>
            <h2>{avg.toFixed(2)}</h2>
          </div>
        </div>

        {/* SUMMARY BOX */}
        <div style={styles.summary}>
          <h3>Student Analytics Summary</h3>
          <p>
            Total students are distributed across multiple departments with
            real-time progress tracking, performance evaluation, and status
            monitoring enabled in the system.
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f7fb",
    fontFamily: "Segoe UI",
  },

  main: {
    marginLeft: "220px",
    padding: "30px",
    width: "100%",
  },

  header: {
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  },

  summary: {
    marginTop: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  },
};

export default Dashboard;