import db from "../config/db.js";

export const getDashboardStats = (req, res) => {
  const query = `
    SELECT
      COUNT(*) AS totalStudents,
      SUM(active_status = 1) AS activeStudents,
      SUM(completed_courses) AS completedCourses,
      ROUND(AVG(performance_score),2) AS averagePerformance
    FROM students;
  `;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.status(200).json({
      success: true,
      stats: results[0],
    });
  });
};