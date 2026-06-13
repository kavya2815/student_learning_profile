import React, { useEffect, useState } from "react";
import API from "../services/api";

const StudentTable = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [skill, setSkill] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStudents();
  }, [page]);

  const fetchStudents = async () => {
    try {
      const res = await API.get(
        `/students?page=${page}&limit=5`
      );

      setStudents(res.data.students);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSearch = async () => {
    const res = await API.get(
      `/students/search?name=${search}`
    );
    setStudents(res.data.students);
  };

  const handleFilter = async () => {
    const res = await API.get(
      `/students/search?department=${department}&skill=${skill}`
    );
    setStudents(res.data.students);
  };

  return (
    <div>
      <h2>Students List</h2>

      {/* SEARCH + FILTER */}
      <div style={styles.filters}>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>

        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          placeholder="Skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <button onClick={handleFilter}>Filter</button>
      </div>

      {/* TABLE */}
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
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.student_name}</td>
              <td>{s.department_name}</td>
              <td>{s.performance_score}</td>
              <td>{s.progress_status}</td>
              <td>{s.skills}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={styles.pagination}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const styles = {
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
};

export default StudentTable;