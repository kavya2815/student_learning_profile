import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [skillFilter, setSkillFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/students?page=1&limit=100"
    );
    setStudents(res.data.students || []);
  };

  const filtered = students.filter((s) => {
    const idMatch = String(s.id).includes(search);
    const nameMatch = s.student_name.toLowerCase().includes(search.toLowerCase());

    const deptMatch =
      departmentFilter === "All" || s.department_name === departmentFilter;

    const skillMatch =
      skillFilter === "All" ||
      (s.skills || "").toLowerCase().includes(skillFilter.toLowerCase());

    return (idMatch || nameMatch) && deptMatch && skillMatch;
  });

  const start = (currentPage - 1) * recordsPerPage;
  const current = filtered.slice(start, start + recordsPerPage);
  const totalPages = Math.ceil(filtered.length / recordsPerPage);

  const getStatusColor = (status) => {
    if (status === "Completed") return "#16a34a";
    if (status === "In Progress") return "#f59e0b";
    return "#64748b";
  };

  const departments = ["All", ...new Set(students.map(s => s.department_name))];

  const skills = [
    "All",
    ...new Set(
      students.flatMap(s =>
        (s.skills || "").split(",").map(x => x.trim())
      )
    ),
  ];

  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.title}>Students</h1>
          <p style={styles.subtitle}>View and manage student records</p>
        </div>

        {/* SEARCH + FILTERS */}
        <div style={styles.controls}>
          <input
            placeholder="Search by ID or Name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            style={styles.search}
          />

          <select
            style={styles.select}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            {departments.map((d, i) => (
              <option key={i}>{d}</option>
            ))}
          </select>

          <select
            style={styles.select}
            onChange={(e) => setSkillFilter(e.target.value)}
          >
            {skills.map((s, i) => (
              <option key={i}>{s}</option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <div style={styles.tableBox}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Performance</th>
                <th>Status</th>
                <th>Skills</th>
              </tr>
            </thead>

            <tbody>
              {current.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td style={styles.name}>{s.student_name}</td>
                  <td>{s.department_name}</td>
                  <td>{s.performance_score}</td>

                  <td>
                    <span
                      style={{
                        ...styles.badge,
                        background: getStatusColor(s.progress_status),
                      }}
                    >
                      {s.progress_status}
                    </span>
                  </td>

                  <td style={styles.skills}>{s.skills}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div style={styles.pagination}>
          <button
            style={styles.btn}
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          >
            Prev
          </button>

          <span style={styles.pageText}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            style={styles.btn}
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          >
            Next
          </button>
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
    fontFamily: "Segoe UI, sans-serif",
  },

  main: {
    marginLeft: "240px",
    padding: "30px",
    width: "100%",
  },

  header: {
    marginBottom: "20px",
  },

  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#0f172a",
  },

  subtitle: {
    color: "#64748b",
    marginTop: "4px",
  },

  controls: {
    display: "flex",
    gap: "12px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },

  search: {
    padding: "10px 14px",
    width: "260px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none",
    background: "white",
  },

  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    background: "white",
  },

  tableBox: {
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  name: {
    fontWeight: "600",
    color: "#0f172a",
  },

  skills: {
    color: "#475569",
  },

  badge: {
    padding: "5px 10px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
  },

  pagination: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
  },

  btn: {
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  pageText: {
    fontWeight: "500",
    color: "#334155",
  },
};

export default Students;