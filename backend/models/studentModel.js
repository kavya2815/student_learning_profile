import db from "../config/db.js";

// GET ALL STUDENTS (WITH PAGINATION SUPPORT)
export const getAllStudents = (page, limit, callback) => {
  const offset = (page - 1) * limit;

  const query = `
    SELECT
      s.id,
      s.student_name,
      s.email,
      s.phone,
      d.department_name,
      s.performance_score,
      s.progress_status,
      s.active_status,
      s.completed_courses,
      GROUP_CONCAT(sk.skill_name SEPARATOR ', ') AS skills
    FROM students s
    LEFT JOIN departments d ON s.department_id = d.id
    LEFT JOIN skills sk ON s.id = sk.student_id
    GROUP BY s.id
    ORDER BY s.id
    LIMIT ? OFFSET ?;
  `;

  db.query(query, [parseInt(limit), parseInt(offset)], callback);
};

// COUNT TOTAL STUDENTS (for pagination metadata)
export const getTotalStudentsCount = (callback) => {
  const query = `SELECT COUNT(*) AS total FROM students`;
  db.query(query, callback);
};

// GET STUDENT BY ID
export const getStudentById = (id, callback) => {
  const query = `
    SELECT
      s.id,
      s.student_name,
      s.email,
      s.phone,
      d.department_name,
      s.performance_score,
      s.progress_status,
      s.active_status,
      s.completed_courses,
      GROUP_CONCAT(sk.skill_name SEPARATOR ', ') AS skills
    FROM students s
    LEFT JOIN departments d ON s.department_id = d.id
    LEFT JOIN skills sk ON s.id = sk.student_id
    WHERE s.id = ?
    GROUP BY s.id;
  `;

  db.query(query, [id], callback);
};

// SEARCH STUDENTS
export const searchStudents = (filters, callback) => {
  let query = `
    SELECT
      s.id,
      s.student_name,
      s.email,
      s.phone,
      d.department_name,
      s.performance_score,
      s.progress_status,
      s.active_status,
      s.completed_courses,
      GROUP_CONCAT(sk.skill_name SEPARATOR ', ') AS skills
    FROM students s
    LEFT JOIN departments d ON s.department_id = d.id
    LEFT JOIN skills sk ON s.id = sk.student_id
    WHERE 1=1
  `;

  const values = [];

  if (filters.id) {
    query += " AND s.id = ?";
    values.push(filters.id);
  }

  if (filters.name) {
    query += " AND s.student_name LIKE ?";
    values.push(`%${filters.name}%`);
  }

  if (filters.department) {
    query += " AND d.department_name = ?";
    values.push(filters.department);
  }

  if (filters.skill) {
    query += " AND sk.skill_name = ?";
    values.push(filters.skill);
  }

  query += " GROUP BY s.id ORDER BY s.id";

  db.query(query, values, callback);
};