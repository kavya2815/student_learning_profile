import {
  getAllStudents,
  getStudentById,
  searchStudents,
  getTotalStudentsCount,
} from "../models/studentModel.js";

// GET ALL STUDENTS (PAGINATION)
export const fetchStudents = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  getAllStudents(page, limit, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error fetching students",
      });
    }

    getTotalStudentsCount((err2, countResult) => {
      if (err2) {
        return res.status(500).json({
          success: false,
        });
      }

      const total = countResult[0].total;

      res.json({
        success: true,
        totalRecords: total,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        students: results,
      });
    });
  });
};

// GET BY ID
export const fetchStudentById = (req, res) => {
  getStudentById(req.params.id, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false });
    }

    if (!results.length) {
      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });
    }

    res.json({
      success: true,
      student: results[0],
    });
  });
};

// SEARCH
export const searchStudentData = (req, res) => {
  searchStudents(req.query, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false });
    }

    res.json({
      success: true,
      count: results.length,
      students: results,
    });
  });
};