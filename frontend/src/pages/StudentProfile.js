import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";

const StudentProfile = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  const fetchStudent = useCallback(async () => {
    const res = await axios.get(
      `http://localhost:5000/api/students/${id}`
    );
    setStudent(res.data.student);
  }, [id]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  if (!student) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }

  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        <h1 style={styles.title}>Student Profile</h1>

        <div style={styles.card}>
          <div style={styles.header}>
            <h2>{student.student_name}</h2>

            <span
              style={{
                ...styles.badge,
                background:
                  student.progress_status === "Completed"
                    ? "#16a34a"
                    : "#f59e0b",
              }}
            >
              {student.progress_status}
            </span>
          </div>

          <div style={styles.grid}>
            <p><b>ID:</b> {student.id}</p>
            <p><b>Department:</b> {student.department_name}</p>
            <p><b>Performance:</b> {student.performance_score}</p>
            <p><b>Skills:</b> {student.skills}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#f4f6fb",
    fontFamily: "Segoe UI",
  },

  main: {
    marginLeft: "220px",
    padding: "30px",
    width: "100%",
  },

  title: {
    fontSize: "26px",
    marginBottom: "20px",
    color: "#0f172a",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    maxWidth: "700px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },

  badge: {
    padding: "6px 12px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
  },
};

export default StudentProfile;